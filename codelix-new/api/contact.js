import nodemailer from "nodemailer";
import { createClient } from "@supabase/supabase-js";

/* One endpoint for every public form on the site: the contact form, the
   careers application, and the consultation booking.

   Each submission is written to Supabase first and emailed second. That order
   is deliberate — email is a notification, not the record. Before this, the
   only copy of an enquiry was a message in an inbox, so a failed send, a spam
   filter or a deleted mail lost it silently and there was no way to know how
   many enquiries the site had ever produced.

   Every secret here is server-side. Vercel env vars WITHOUT the VITE_ prefix
   never reach the browser, which is what makes an SMTP app password safe to
   use at all — a VITE_ variable is compiled into the bundle and readable by
   anyone who opens devtools. */

const RECEIVERS = {
  contact: () => process.env.SALES_RECEIVER || process.env.CONTACT_RECEIVER,
  booking: () => process.env.SALES_RECEIVER || process.env.CONTACT_RECEIVER,
  careers: () => process.env.HR_RECEIVER || process.env.CONTACT_RECEIVER,
};

const LABELS = {
  contact: "Contact Form",
  booking: "Consultation Booking",
  careers: "Careers Application",
};

/* Interpolating raw form input into an HTML email lets a submitter inject
   markup into whatever you read it in. Escape everything. */
const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/* Per-instance and therefore imperfect — serverless spreads traffic across
   instances, so this is a speed bump rather than a wall. It still stops the
   common case of one bot hammering the endpoint on a single warm instance. */
const hits = new Map();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function rateLimited(ip) {
  const now = Date.now();
  const seen = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  seen.push(now);
  hits.set(ip, seen);
  if (hits.size > 500) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  }
  return seen.length > RATE_LIMIT;
}

const ALLOWED_HOSTS = [
  "codelixitsolutions.com",
  "www.codelixitsolutions.com",
  "localhost",
  "127.0.0.1",
];

function originAllowed(req) {
  const raw = req.headers.origin || req.headers.referer;
  if (!raw) return false;
  try {
    return ALLOWED_HOSTS.includes(new URL(raw).hostname);
  } catch {
    return false;
  }
}

/* Where the enquiry came from (src/lib/leadSource.js). It is browser input,
   so only known keys survive, as short plain strings; anything else is
   dropped. It describes the visit, never the person. */
const CHANNELS = ["Direct", "Search", "AI assistant", "Social", "Referral", "Paid search", "Paid", "Email", "Campaign"];
const cleanText = (v, n) => [...String(v ?? "")].filter((c) => c >= " " && c !== "\u007f" && c !== "<" && c !== ">").join("").trim().slice(0, n);
function cleanTouch(t) {
  if (!t || typeof t !== "object") return null;
  const channel = CHANNELS.includes(t.channel) ? t.channel : null;
  if (!channel) return null;
  const out = { channel };
  const site = cleanText(t.site, 80), landing = cleanText(t.landing, 160), campaign = cleanText(t.campaign, 80);
  if (site) out.site = site;
  if (landing.startsWith("/")) out.landing = landing;
  if (campaign) out.campaign = campaign;
  if (/^\d{4}-\d{2}-\d{2}$/.test(t.at)) out.at = t.at;
  return out;
}
export function cleanLeadSource(s) {
  if (!s || typeof s !== "object") return null;
  const first = cleanTouch(s.first), visit = cleanTouch(s.visit);
  if (!first && !visit) return null;
  const pages = Math.max(1, Math.min(999, Math.floor(Number(s.pages)) || 1));
  const device = ["mobile", "tablet", "desktop"].includes(s.device) ? s.device : null;
  const page = cleanText(s.page, 160);
  return { first: first || visit, visit: visit || first, pages, ...(device ? { device } : {}), ...(page.startsWith("/") ? { page } : {}) };
}
const describeTouch = (t) =>
  t ? [t.channel, t.site && `(${t.site})`, t.campaign && `campaign "${t.campaign}"`, t.at && `on ${t.at}`].filter(Boolean).join(" ") : "";
const sourceRows = (s) =>
  s
    ? [
        row("Found us via", describeTouch(s.first)),
        row("First page they saw", s.first.landing),
        ...(JSON.stringify(s.first) !== JSON.stringify(s.visit) ? [row("This visit came from", `${describeTouch(s.visit)}${s.visit.landing ? ` → ${s.visit.landing}` : ""}`)] : []),
        row("Pages read this visit", String(s.pages)),
        row("Sent from page", s.page),
        row("Device", s.device),
      ]
    : [];

const row = (label, value) => `
  <tr>
    <td style="padding:10px 12px;color:#64748b;font-weight:600;width:150px;vertical-align:top;">${esc(label)}</td>
    <td style="padding:10px 12px;color:#1e293b;white-space:pre-wrap;">${esc(value || "—")}</td>
  </tr>`;

function buildEmail(formType, d) {
  const heading = LABELS[formType];
  const rows =
    formType === "careers"
      ? [
          row("Name", d.name),
          row("Email", d.email),
          row("Phone", d.phone || d.contact),
          row("Discipline", d.discipline),
          row("Portfolio / Links", d.portfolio),
          row("Message", d.message || d.aboutProject),
        ]
      : formType === "booking"
        ? [
            row("Name", d.name),
            row("Email", d.email),
            row("Phone", d.phone),
            row("Company", d.company),
            row("Service", d.service),
            row("Requested date", d.bookingDate),
            row("Requested time", d.bookingTime),
            row("Message", d.message),
            ...sourceRows(d.leadSource),
          ]
        : [
            row("Name", d.name),
            row("Phone / Contact", d.phone || d.contact),
            row("Email", d.email),
            row("Company", d.company),
            row("Designation", d.designation),
            row("Service", d.service),
            row("About project", d.message || d.aboutProject),
            row("Budget", d.budget),
            row("Timeline", d.timeline),
            row("How they heard about us", d.referral),
            ...sourceRows(d.leadSource),
          ];

  return `
  <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;">
    <div style="background:linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);padding:28px;text-align:center;border-radius:8px 8px 0 0;">
      <h1 style="color:#ffffff;margin:0;font-size:22px;">New ${esc(heading)}</h1>
      <p style="color:#a0aec0;margin:8px 0 0;">codelixitsolutions.com</p>
    </div>
    <div style="padding:28px;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 8px 8px;">
      <table style="width:100%;border-collapse:collapse;">${rows.join("")}</table>
      <div style="margin-top:26px;padding:16px;background:#f0f9ff;border-left:4px solid #3b82f6;border-radius:4px;">
        <p style="margin:0;color:#1e40af;font-size:14px;">
          <strong>Reply directly</strong> to this email to reach ${esc(d.name)} at ${esc(d.email)}.
        </p>
      </div>
    </div>
  </div>`;
}

/* Consultation slots. A slot is one date + one start time; once a booking
   holds it, nobody else can take it. Dates travel as YYYY-MM-DD so the check
   never depends on how a browser formats a date. */
const TIME_SLOTS = ["10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM",
  "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"];

function isoDate(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || ""));
  if (!m) return null;
  const dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return dt.getUTCDate() === +m[3] ? dt : null;
}

/* Bookings are stored as "Monday, November 16, 2026". Rows made before the
   year was added read "Monday, November 16", so both spellings count. */
function dateLabels(dt) {
  const opts = { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" };
  const short = dt.toLocaleDateString("en-US", opts);
  return { label: `${short}, ${dt.getUTCFullYear()}`, legacy: short };
}

function supa() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}

/* Returns the taken times for a date, or null when it can't be checked. */
async function takenSlots(dt) {
  const supabase = supa();
  if (!supabase) return null;
  const { label, legacy } = dateLabels(dt);
  const { data, error } = await supabase
    .from("enquiries")
    .select("booking_time")
    .eq("form_type", "booking")
    .in("booking_date", [label, legacy]);
  if (error) {
    console.error("contact: slot lookup failed", error.message);
    return null;
  }
  return [...new Set(data.map((r) => r.booking_time).filter(Boolean))];
}

/* The visitor's own earlier request can have saved this slot before their
   connection dropped; their retry is a success, not a clash. */
async function ownBooking(dt, d) {
  const { label, legacy } = dateLabels(dt);
  const { data } = await supa()
    .from("enquiries")
    .select("id")
    .eq("form_type", "booking")
    .in("booking_date", [label, legacy])
    .eq("booking_time", d.bookingTime)
    .eq("email", d.email)
    .limit(1);
  return !!data?.length;
}

async function persist(formType, d) {
  /* Optional on purpose: without these the endpoint still emails, so a missing
     variable degrades to the old behaviour instead of dropping the enquiry. */
  const supabase = supa();
  if (!supabase) return { stored: false, reason: "supabase env not set" };

  const record = {
    form_type: formType,
    name: d.name,
    email: d.email,
    phone: d.phone || d.contact || null,
    company: d.company || null,
    designation: d.designation || null,
    service: d.service || null,
    budget: d.budget || null,
    timeline: d.timeline || null,
    message: d.message || d.aboutProject || null,
    discipline: d.discipline || null,
    portfolio: d.portfolio || null,
    booking_date: d.bookingDate || null,
    booking_time: d.bookingTime || null,
    referral: d.referral || null,
  };
  let { error } = await supabase.from("enquiries").insert(d.leadSource ? { ...record, lead_source: d.leadSource } : record);
  /* PGRST204: the lead_source column hasn't been added yet (supabase/schema.sql).
     Save the enquiry without it rather than lose it; the email still has the source. */
  if (error?.code === "PGRST204" && d.leadSource) {
    console.error("contact: lead_source column missing, saved without it");
    ({ error } = await supabase.from("enquiries").insert(record));
  }
  return { stored: !error, reason: error?.message, code: error?.code };
}

export default async function handler(req, res) {
  /* GET /api/contact?slots=YYYY-MM-DD → which times are already booked.
     Only times come back, never who booked them. */
  if (req.method === "GET" && req.query?.slots) {
    const dt = isoDate(req.query.slots);
    if (!dt) return res.status(400).json({ error: "Bad date" });
    const taken = await takenSlots(dt);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ taken: taken || [] });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!originAllowed(req)) return res.status(403).json({ error: "Forbidden" });

  /* Behind Cloudflare, x-forwarded-for is Cloudflare's own address, shared by
     many visitors; cf-connecting-ip is the visitor. */
  const ip =
    req.headers["cf-connecting-ip"] ||
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  if (rateLimited(ip)) return res.status(429).json({ error: "Too many submissions. Please try again later." });

  const d = req.body || {};

  /* Hidden field no human fills in. Answer 200 so a bot cannot tell it was
     caught and start probing for the real shape. */
  if (d._hp) return res.status(200).json({ message: "ok" });

  const formType = ["contact", "careers", "booking"].includes(d.formType) ? d.formType : "contact";
  /* job applications are not sales leads */
  d.leadSource = formType === "careers" ? null : cleanLeadSource(d.leadSource);

  if (!d.name || !d.email) {
    return res.status(400).json({ error: "Please provide at least a name and an email address." });
  }
  /* It becomes the notification's Reply-To, so it must be one plain address */
  d.email = String(d.email).trim();
  if (d.email.length > 254 || !/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/.test(d.email)) {
    return res.status(400).json({ error: "Please check your email address and try again." });
  }

  if (formType === "booking") {
    const dt = isoDate(d.bookingDateIso);
    if (!dt || !TIME_SLOTS.includes(d.bookingTime)) {
      return res.status(400).json({ error: "Please pick a date and time for the call." });
    }
    /* the popup already enforces these; a script posting directly does not */
    const todayIst = isoDate(new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10));
    const days = (dt - todayIst) / 86400000;
    if (days < 0 || days > 90 || dt.getUTCDay() === 0) {
      return res.status(400).json({ error: "Please pick a weekday within the next three months." });
    }
    const taken = await takenSlots(dt);
    if (taken && taken.includes(d.bookingTime)) {
      if (await ownBooking(dt, d)) return res.status(200).json({ message: "received", stored: true });
      return res.status(409).json({
        error: "Sorry, that time was just booked by someone else. Please pick another slot.",
        taken,
      });
    }
    d.bookingDate = dateLabels(dt).label;
  }

  /* Store first: if the mail fails, the enquiry still exists. */
  const persisted = await persist(formType, d);
  /* 23505 = the unique slot index refused it: someone else's booking for this
     exact date + time was saved a moment earlier. Nothing was stored. */
  if (formType === "booking" && persisted.code === "23505") {
    const dt = isoDate(d.bookingDateIso);
    if (await ownBooking(dt, d)) return res.status(200).json({ message: "received", stored: true });
    const taken = await takenSlots(dt);
    return res.status(409).json({
      error: "Sorry, that time was just booked by someone else. Please pick another slot.",
      taken: taken || [d.bookingTime],
    });
  }
  if (!persisted.stored && persisted.reason !== "supabase env not set") {
    console.error("contact: supabase insert failed", persisted.reason);
  }

  try {
    const to = RECEIVERS[formType]();
    /* caught below: logged for us, vague for the caller */
    if (!to || !process.env.SMTP_HOST || !process.env.SMTP_EMAIL) throw new Error("mail not configured");
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_EMAIL, pass: process.env.SMTP_PASSWORD },
      /* the enquiry is already saved; don't keep the visitor waiting on a slow mail server */
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 8000,
    });

    const who = String(d.name).slice(0, 60);
    const subject =
      formType === "careers"
        ? `New Application — ${who}${d.discipline ? ` — ${d.discipline}` : ""}`
        : formType === "booking"
          ? `New Consultation Booking — ${who}${d.bookingDate ? ` — ${d.bookingDate} ${d.bookingTime || ""}` : ""}`
          : `New Enquiry — ${who}`;

    await transporter.sendMail({
      from: `"Codelix ${LABELS[formType]}" <${process.env.SMTP_EMAIL}>`,
      to,
      replyTo: d.email,
      subject,
      html: buildEmail(formType, d),
    });

    return res.status(200).json({ message: "sent", stored: persisted.stored });
  } catch (error) {
    /* Never echo error.message to the client: SMTP errors routinely contain
       the host and account name. */
    console.error("contact: send failed", error.message);
    return res.status(persisted.stored ? 200 : 500).json(
      persisted.stored
        ? { message: "received", stored: true, emailed: false }
        : { error: "Unable to send your message right now. Please email us directly." }
    );
  }
}
