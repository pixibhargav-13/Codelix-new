/* node scripts/contact-test.mjs — checks /api/contact booking rules against
   a fake Supabase (no real database, no email). */
import http from "node:http";
import assert from "node:assert/strict";

let taken = [], owner = "", insertError = null, noSourceColumn = false, inserted = [];
const db = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (c) => (raw += c)).on("end", () => {
    res.setHeader("content-type", "application/json");
    if (req.method === "GET" && req.url.includes("email=eq.")) return res.end(JSON.stringify(req.url.includes(encodeURIComponent(owner)) && owner ? [{ id: 1 }] : []));
    if (req.method === "GET") return res.end(JSON.stringify(taken.map((t) => ({ booking_time: t }))));
    if (insertError) { res.statusCode = 409; return res.end(JSON.stringify(insertError)); }
    const row = JSON.parse(raw || "{}");
    if (noSourceColumn && "lead_source" in row) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ code: "PGRST204", message: "Could not find the 'lead_source' column" }));
    }
    inserted.push(row);
    res.statusCode = 201; res.end("[]");
  });
}).listen(5197);

Object.assign(process.env, { SUPABASE_URL: "http://localhost:5197", SUPABASE_SERVICE_ROLE_KEY: "test",
  SMTP_HOST: "127.0.0.1", SMTP_PORT: "1", SMTP_EMAIL: "x@example.test", SALES_RECEIVER: "y@example.test" });
const { default: handler, cleanLeadSource } = await import("../api/contact.js");
const { classify } = await import("../src/lib/leadSource.js");

const call = (method, body, query = {}) => new Promise((done) => handler(
  { method, query, body, headers: { origin: "http://localhost" }, socket: { remoteAddress: Math.random() + "" } },
  { setHeader() {}, status(c) { this.c = c; return this; }, json(j) { done([this.c, j]); } }));

// next weekday in India, a few days out
const day = (n) => new Date(Date.now() + 330 * 60000 + n * 86400000).toISOString().slice(0, 10);
let ok = 3; while (new Date(day(ok)).getUTCDay() === 0) ok++;
const book = (bookingDateIso, bookingTime = "11:00 AM") =>
  call("POST", { formType: "booking", name: "T", email: "t@example.test", bookingDateIso, bookingTime });

taken = ["11:00 AM"];
assert.deepEqual(await call("GET", null, { slots: day(ok) }), [200, { taken: ["11:00 AM"] }]);
assert.equal((await book(day(ok)))[0], 409, "taken slot is refused");
owner = "t@example.test";
assert.equal((await book(day(ok)))[0], 200, "a retry of your own booking is not a clash");
owner = "";
taken = [];
assert.equal((await book(day(-1)))[0], 400, "past date is refused");
assert.equal((await book(day(120)))[0], 400, "date too far ahead is refused");
let sun = ok; while (new Date(day(sun)).getUTCDay() !== 0) sun++;
assert.equal((await book(day(sun)))[0], 400, "Sunday is refused");
assert.equal((await book(day(ok), "09:13 AM"))[0], 400, "unknown time is refused");
insertError = { code: "23505", message: "duplicate key" };
assert.equal((await book(day(ok)))[0], 409, "database duplicate becomes 409");
insertError = null;
const [code, body] = await book(day(ok));
assert.equal(code, 200, "free slot is saved even when email fails");
assert.equal(body.stored, true);

// a missing mail setting must not lose the enquiry
delete process.env.SMTP_HOST; inserted = [];
assert.deepEqual(await call("POST", { formType: "contact", name: "T", email: "t@example.test" }), [200, { message: "received", stored: true, emailed: false }]);
assert.equal(inserted.length, 1, "saved without mail settings");
process.env.SMTP_HOST = "127.0.0.1";

// the limit follows the visitor, not the Cloudflare address they share
const from = (visitor) => new Promise((done) => handler(
  { method: "POST", query: {}, body: { formType: "contact", name: "T", email: "t@example.test" }, headers: { origin: "http://localhost", "x-forwarded-for": "172.64.0.1", "cf-connecting-ip": visitor } },
  { setHeader() {}, status(c) { this.c = c; return this; }, json() { done(this.c); } }));
for (let i = 0; i < 7; i++) assert.equal(await from("203.0.113." + i), 200, "different visitors share no limit");
for (let i = 0; i < 5; i++) await from("198.51.100.1");
assert.equal(await from("198.51.100.1"), 429, "one visitor is still limited");

// where a visit came from
const H = "www.codelixitsolutions.com";
assert.deepEqual(classify("", "", H), { channel: "Direct", site: "" });
assert.equal(classify("https://www.google.co.in/", "", H).channel, "Search");
assert.equal(classify("https://chatgpt.com/", "", H).channel, "AI assistant");
assert.equal(classify("https://www.linkedin.com/feed/", "", H).channel, "Social");
assert.equal(classify("https://clutch.co/profile/x", "", H).channel, "Referral");
assert.equal(classify("https://www.codelixitsolutions.com/services", "", H), null, "own pages are not an arrival");
assert.equal(classify("", "?gclid=abc", H).channel, "Paid search");
assert.deepEqual(classify("https://www.google.com/", "?utm_source=newsletter&utm_medium=email&utm_campaign=dec", H),
  { channel: "Email", site: "newsletter", campaign: "dec" }, "link tags win over the referrer");

// browser input is cleaned before it is emailed or stored
const touch = { channel: "Search", site: "google.co.in", landing: "/hire-developers/laravel", at: "2026-12-01" };
assert.deepEqual(cleanLeadSource({ first: touch, visit: touch, pages: 4, device: "mobile", page: "/contact" }),
  { first: touch, visit: touch, pages: 4, device: "mobile", page: "/contact" });
assert.equal(cleanLeadSource({ first: { channel: "<script>" } }), null, "unknown channel is dropped");
const dirty = cleanLeadSource({ first: { channel: "Referral", site: "<b>x</b>\u0000.com", landing: "javascript:alert(1)", at: "soon" }, pages: 1e9, device: "fridge" });
assert.deepEqual(dirty, { first: { channel: "Referral", site: "bx/b.com" }, visit: { channel: "Referral", site: "bx/b.com" }, pages: 999 });
assert.equal(cleanLeadSource("nope"), null);

// the source is saved with the enquiry, and the enquiry is still saved before the column exists
const contact = (leadSource) => call("POST", { formType: "contact", name: "T", email: "t@example.test", leadSource });
inserted = [];
assert.equal((await contact({ first: touch, visit: touch, pages: 3 }))[1].stored, true);
assert.deepEqual(inserted[0].lead_source.first, touch, "lead_source stored");
noSourceColumn = true; inserted = [];
assert.equal((await contact({ first: touch, visit: touch, pages: 3 }))[1].stored, true, "saved without the missing column");
assert.equal("lead_source" in inserted[0], false);
noSourceColumn = false; inserted = []; process.env.HR_RECEIVER = "h@example.test";
await call("POST", { formType: "careers", name: "T", email: "t@example.test", leadSource: { first: touch } });
assert.equal("lead_source" in inserted[0], false, "job applications carry no lead source");

// the email becomes the Reply-To header, so only one plain address gets through
const mail = (email) => call("POST", { formType: "contact", name: "T", email }).then((r) => r[0]);
for (const good of ["t@example.test", " first.last+tag@mail.example.co.in ", "o'neil@example.test"]) assert.equal(await mail(good), 200, good);
for (const bad of ["nope", "a@b", "a@example.test, b@example.test", "x <a@example.test>", "a@example.test\r\nBcc: b@example.test", "a".repeat(250) + "@example.test", { x: 1 }]) assert.equal(await mail(bad), 400, String(bad).slice(0, 40));

db.close();
console.log("contact-test: all passed");
