/* Thin wrapper around GA4's gtag.

   Everything here is defensive on purpose: gtag is loaded from an external
   script that ad blockers routinely block, and this code also runs during
   prerendering where there is no window at all. A missing analytics tag must
   never be able to break a form submit — so every call is guarded and silent
   if the tag isn't there. */

const isBrowser = () => typeof window !== "undefined";

function send(name, params = {}) {
  if (!isBrowser()) return;
  const gtag = window.gtag;
  if (typeof gtag !== "function") return;
  try {
    gtag("event", name, params);
  } catch {
    /* analytics must never surface an error to the user */
  }
}

/* Route changes in a single-page app don't produce page views on their own.
   The gtag snippet in index.html fires exactly one on first load; without
   this, GA4 records every visit as a single-page session unless Enhanced
   Measurement happens to be enabled on the property. Sending it explicitly
   means the data doesn't depend on a dashboard setting. */
export function trackPageView(path, title) {
  if (!isBrowser()) return;
  send("page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: title || document.title,
  });
}

/* Any other event (funnel steps: form_start, form_error, booking_open). */
export function trackEvent(name, params = {}) {
  send(name, params);
}

/* GA4's recommended event name for a lead, so it shows up in the standard
   reports rather than only as a custom event. */
export function trackLead(source, extra = {}) {
  send("generate_lead", { lead_source: source, ...extra });
}


/* Taps on the phone numbers and sales/info email addresses (footer, contact
   page) are leads too, but nothing counted them. One listener on the
   document covers every such link, including ones rendered later. Sent as
   its own event, not generate_lead, so form leads stay a clean count; the hr@
   address is for job seekers and is skipped. */
export function contactMethod(href) {
  if (/^tel:/i.test(href)) return "phone";
  if (/^mailto:/i.test(href) && !/^mailto:hr@/i.test(href)) return "email";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return "whatsapp";
  return null;
}

export function initContactClickTracking() {
  if (!isBrowser()) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    const method = contactMethod(href);
    if (method) send("contact_click", { method, link_url: href, page_path: window.location.pathname });
    /* the "Book a consultation" / "Start a project" buttons: the first step of the funnel */
    else if (/^\/contact(?:[?#]|$)/.test(href) && window.location.pathname !== "/contact")
      send("cta_click", { cta_text: (a.textContent || "").trim().slice(0, 60), page_path: window.location.pathname });
  }, { capture: true });
}
