/* Where an enquiry came from, sent with the contact form and the booking.

   GA4 counts leads but can't say which enquiry came from where, and misses
   anyone who blocks it. So the browser notes how this visitor first found the
   site (kept 90 days) and how this visit started, plus how many pages they
   read, and the forms send that along with the enquiry. Nothing personal is
   stored: only a channel, a site name, a page path and a count. Every access
   is guarded — storage can be blocked, and this also runs during prerender. */

const FIRST = "cx_src_first";
const VISIT = "cx_src_visit";
const PAGES = "cx_src_pages";
const KEEP_MS = 90 * 86400000;

const AI = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|phind\.com|meta\.ai)$/;
const SEARCH = /(^|\.)(google|bing|duckduckgo|yahoo|yandex|ecosia|baidu|brave)\.[a-z.]+$/;
const SOCIAL = /(^|\.)(linkedin\.com|lnkd\.in|instagram\.com|facebook\.com|fb\.com|t\.co|twitter\.com|x\.com|youtube\.com|whatsapp\.com|pinterest\.com|reddit\.com|threads\.net)$/;
const PAID = /^(cpc|ppc|paid|paid[_-]?social|display|ads?)$/i;

const clip = (v, n = 120) => (v == null ? "" : String(v).slice(0, n));

/* How a visit arrived: tags in the link win (utm_*, gclid), then the referring site. */
export function classify(referrer, search, ownHost) {
  const q = new URLSearchParams(search || "");
  const utmSource = q.get("utm_source");
  if (q.get("gclid")) return { channel: "Paid search", site: "google", campaign: clip(q.get("utm_campaign")) };
  if (utmSource) {
    const medium = (q.get("utm_medium") || "").toLowerCase();
    const channel = PAID.test(medium) ? "Paid" : medium === "email" ? "Email" : /social/.test(medium) ? "Social" : "Campaign";
    return { channel, site: clip(utmSource, 60), campaign: clip(q.get("utm_campaign")) };
  }
  let host = "";
  try { host = new URL(referrer).hostname.replace(/^www\./, ""); } catch { /* no referrer */ }
  if (!host) return { channel: "Direct", site: "" };
  if (host === ownHost.replace(/^www\./, "")) return null; // a page of this site, not an arrival
  if (AI.test(host)) return { channel: "AI assistant", site: host };
  if (SEARCH.test(host)) return { channel: "Search", site: host };
  if (SOCIAL.test(host)) return { channel: "Social", site: host };
  return { channel: "Referral", site: host };
}

const read = (store, key) => { try { return JSON.parse(store.getItem(key)); } catch { return null; } };
const write = (store, key, v) => { try { store.setItem(key, JSON.stringify(v)); } catch { /* storage blocked */ } };

/* Call on every page view (App.jsx does). The first call of a visit records
   how it arrived; every call counts a page. */
export function recordPageView(path) {
  if (typeof window === "undefined") return;
  const { localStorage: ls, sessionStorage: ss, location } = window;
  if (!read(ss, VISIT)) {
    const arrival = classify(document.referrer, location.search, location.hostname) || { channel: "Direct", site: "" };
    const visit = { ...arrival, landing: clip(path || location.pathname, 160), at: new Date().toISOString().slice(0, 10) };
    write(ss, VISIT, visit);
    const first = read(ls, FIRST);
    if (!first || Date.now() - Date.parse(first.at) > KEEP_MS) write(ls, FIRST, visit);
  }
  write(ss, PAGES, (Number(read(ss, PAGES)) || 0) + 1);
}

/* What the forms send. Missing parts are left out rather than guessed. */
export function getLeadSource() {
  if (typeof window === "undefined") return null;
  const visit = read(window.sessionStorage, VISIT);
  const first = read(window.localStorage, FIRST);
  if (!visit && !first) return null;
  const w = window.innerWidth || 0;
  return {
    first: first || visit,
    visit: visit || first,
    pages: Number(read(window.sessionStorage, PAGES)) || 1,
    device: w && w < 768 ? "mobile" : w && w < 1024 ? "tablet" : "desktop",
    page: clip(window.location.pathname, 160),
  };
}
