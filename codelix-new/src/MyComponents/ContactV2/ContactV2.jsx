import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { trackLead, trackEvent } from "../../lib/analytics";
import { getLeadSource } from "../../lib/leadSource";
import FooterV2 from "../Shared/FooterV2";
import {
  Search, ShieldCheck, Wallet, Handshake, Rocket,
  Mail, Phone, MapPin, Check, Clock,
} from "lucide-react";

/* v2 design system + shared data — same source of truth as the other v2 pages */

import "../HomepageV2/HomepageV2.css";

import { FOOTER_SERVICE_KEYWORDS, FOOTER_ALL_SERVICES, FOOTER_INDUSTRY_KEYWORDS } from "../HomepageV2/footerData";
import "../ServicesV2/ServicesV2.css";
import "../ServiceDetailV2/ServiceDetailV2.css";
import "./ContactV2.css";
import ContactHeroVisual from "./ContactHeroVisual";
import NavbarV2 from "../Shared/NavbarV2";
import FaqSection from '../Shared/FaqSection';
import DeepDive from "../Shared/DeepDive";


/* Designation is optional: founders, students and small owners often have
   none, and every required field costs enquiries. The API needs only name
   and email. */
const REQUIRED_FIELDS = ["name", "contact", "email", "company", "service", "aboutProject"];

/* real process, ported from the existing /contact page */
const PROCESS = [
  { n: "01", icon: Search, title: "Define your needs", meta: "First step", body: "Tell us what you need — our tech team analyzes it and suggests the best approach." },
  { n: "02", icon: ShieldCheck, title: "NDA signing", meta: "If needed", body: "We secure your idea with a signed NDA. Your privacy is always the priority." },
  { n: "03", icon: Wallet, title: "Estimated budget", meta: "After evaluation", body: "After in-depth evaluation, we share the estimated budget and project timeline." },
  { n: "04", icon: Handshake, title: "Initiating partnership", meta: "Once approved", body: "Once the scope and budget are approved, we formalize the partnership to get started." },
  { n: "05", icon: Rocket, title: "Timeline & launch", meta: "Ongoing", body: "We respect your deadlines — delivering on time, with full transparency." },
];

const FAQS = [
  { q: "How quickly will I hear back?", a: "We aim to respond within one business day. If your inquiry comes in over a weekend, expect a reply the next business day." },
  { q: "Do you sign an NDA before discussing my project?", a: "Yes, as a matter of course before any detailed scoping conversation — before you share specifics, not after." },
  { q: "What do I need to have ready before reaching out?", a: "Nothing formal. A rough idea of what you're building and any budget or timeline constraints is enough to start a useful conversation." },
  { q: "Is the initial consultation free?", a: "Yes. The discovery call and the written proposal that follows are both free, with no obligation to proceed." },
];

export default function ContactV2() {
  
  
  

  const rootRef = useRef(null);

  /* real form state + submission logic, ported from /contact */
  const [formData, setFormData] = useState({
    name: "", contact: "", email: "", company: "",
    designation: "", service: "Select", aboutProject: "",
    budget: "Select", timeline: "Select", howHeard: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* first time the visitor touches a field: the form was started */
  const started = useRef(false);
  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    trackEvent("form_start", { form: "contact_form" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          name: formData.name,
          email: formData.email,
          contact: formData.contact,
          company: formData.company,
          designation: formData.designation,
          service: formData.service,
          aboutProject: formData.aboutProject,
          budget: formData.budget,
          timeline: formData.timeline,
          referral: formData.howHeard,
          leadSource: getLeadSource(),
          _hp: e.target._hp?.value || "",
        }),
      });
      const data = await response.json();

      if (response.ok) {
        /* fires only on a confirmed success from the form API, so the count
           reflects real enquiries rather than submit-button clicks */
        trackLead("contact_form", { service: formData.service, budget: formData.budget });
        setSubmitted(true);
        e.target.reset();
        setFormData({
          name: "", contact: "", email: "", company: "",
          designation: "", service: "Select", aboutProject: "",
          budget: "Select", timeline: "Select", howHeard: "",
        });
      } else {
        trackEvent("form_error", { form: "contact_form", reason: `http_${response.status}` });
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      trackEvent("form_error", { form: "contact_form", reason: "network" });
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  /* extraordinary section — a live completion ring + running summary card
     that updates as the visitor fills the form, instead of a form sitting
     next to dead static copy */
  const filledCount = useMemo(() => {
    return REQUIRED_FIELDS.filter((k) => {
      const v = formData[k];
      return v && v !== "Select";
    }).length;
  }, [formData]);
  /* the cost calculator links here with ?service=…&note=…, so the visitor
     doesn't retype what they just chose. Read after mount: the prerendered
     form is empty, and filling it during render would not match it. */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    const note = params.get("note");
    if (!service && !note) return;
    setFormData((prev) => ({
      ...prev,
      service: FOOTER_ALL_SERVICES.some((s) => s.label === service) ? service : prev.service,
      aboutProject: note && !prev.aboutProject ? `${note.slice(0, 300)}\n\n` : prev.aboutProject,
    }));
  }, []);

  const completion = Math.round((filledCount / REQUIRED_FIELDS.length) * 100);
  const RING_R = 52;
  const RING_C = 2 * Math.PI * RING_R;
  const ringOffset = RING_C - (RING_C * completion) / 100;

  

  


  /* reveal-on-enter — IntersectionObserver, no stale cached scroll positions */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        
          el.classList.add("is-in");
        
        io.unobserve(el);
      }),
      { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
    );
    const sel = [
      ".contact-form-shell", ".sd2-step", ".v2-faq-item", ".v2-strip",
      ".v2-heading", ".v2-label", ".v2-lede",
    ].join(", ");
    rootRef.current.querySelectorAll(sel).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);



  return (
    <div className="v2" ref={rootRef}>
      <div className="v2-progress" aria-hidden="true"><span /></div>

      {/* ══════════ NAV ══════════ */}
      <NavbarV2 />

      <main>

      

      {/* ══════════ 1 · HERO ══════════ */}
      <header className="sd2-hero">
        <div className="sd2-hero-inner">
          <div className="sd2-hero-main">
            <div>
              <nav className="sd2-crumbs sv2-hero-reveal" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <em>Contact</em>
              </nav>

              <div className="v2-hero-top sv2-hero-reveal">
                <span className="v2-hero-status"><i /> Usually reply within 1 business day</span>
                <h1 className="v2-hero-eyebrow">Contact Codelix IT Solutions, Ahmedabad</h1>
              </div>
              <h2 className="sd2-hero-title">
                <span className="line"><span>Tell us what</span></span>{" "}
                <span className="line"><span className="v2-hero-accent">you're building.</span></span>
              </h2>
              <p className="sd2-hero-sub sv2-hero-reveal">
                Whether you're looking for guidance, support, or a custom
                solution, we're here to help you every step of the way.
              </p>
              {/* the form starts ~1,100px down on a phone; without this the
                  first screen offered no way to start a project */}
              <div className="sd2-hero-cta sv2-hero-reveal">
                <a className="v2-btn v2-btn--filled" href="#contact-form">
                  <span>Fill in the project form</span>
                  <i className="v2-btn-arrow">→</i>
                </a>
              </div>
              <div className="sd2-hero-cta sv2-hero-reveal contact-hero-links">
                <a className="contact-quick-link" href="mailto:sales@codelixitsolutions.com">
                  <Mail size={15} strokeWidth={1.7} />
                  <span>sales@codelixitsolutions.com</span>
                </a>
                <a className="contact-quick-link" href="tel:+919998263282">
                  <Phone size={15} strokeWidth={1.7} />
                  <span>+91 99982 63282</span>
                </a>
                <span className="contact-quick-link">
                  <MapPin size={15} strokeWidth={1.7} />
                  <span>Ahmedabad (HQ) · Jamnagar</span>
                </span>
                {/* the hours the LocalBusiness schema declares, now on the page */}
                <span className="contact-quick-link">
                  <Clock size={15} strokeWidth={1.7} />
                  <span>Mon–Sat, 10:00–19:00 IST</span>
                </span>
              </div>
            </div>
            
            {/* Visual Column */}
            {/* decorative mock-up of a chat: looks interactive, isn't */}
            {/* decorative: inert keeps its two links out of the tab order too */}
            <div className="sd2-hero-visual sv2-hero-reveal" aria-hidden="true" inert>
              <ContactHeroVisual />
            </div>
          </div>
        </div>
      </header>

      {/* ══════════ 2 · FORM + LIVE SUMMARY — the extraordinary section ══════════ */}
      <section className="v2-section v2-section--void" id="contact-form">
        <p className="v2-label">Schedule A Meeting</p>
        <h2 className="v2-heading">Leave us a little info — we'll get in touch.</h2>
        <p className="v2-lede">
          With our design and development team, there's nothing we can't
          achieve — a proven end-to-end process from strategy to launch.
        </p>

        <div className="contact-form-shell">
          <div className="contact-form-panel">
            {submitted ? (
              <div className="contact-success">
                <span className="contact-success-icon"><Check size={26} strokeWidth={2.2} /></span>
                <h3>Thank you!</h3>
                <p>Your message has been received. Our team will get back to you shortly.</p>
                <button className="v2-btn" onClick={() => setSubmitted(false)}>Send another →</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} onFocusCapture={markStarted} className="contact-form">
                {/* honeypot: hidden from people, bots fill it and the server
                    silently discards the submission */}
                <input type="text" name="_hp" tabIndex={-1} autoComplete="off"
                  aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} />
                <input type="checkbox" name="botcheck" style={{ display: "none" }} />

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Your Name*</label>
                    <input type="text" id="contact-name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-email">Email*</label>
                    <input type="email" id="contact-email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange} />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-contact">Contact*</label>
                    <input type="text" id="contact-contact" name="contact" autoComplete="tel" inputMode="tel" required value={formData.contact} onChange={handleChange} />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-company">Company*</label>
                    <input type="text" id="contact-company" name="company" autoComplete="organization" required value={formData.company} onChange={handleChange} />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-designation">Designation</label>
                    <input type="text" id="contact-designation" name="designation" autoComplete="organization-title" value={formData.designation} onChange={handleChange} />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-service">Service*</label>
                    <select id="contact-service" name="service" required value={formData.service} onChange={handleChange}>
                      <option disabled value="Select">Select</option>
                      {FOOTER_ALL_SERVICES.map(s => (
                        <option key={s.label} value={s.label}>{s.label}</option>
                      ))}
                      <option value="Modulerse (custom ERP)">Modulerse (custom ERP)</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-aboutProject">About Project*</label>
                  <textarea rows="4" id="contact-aboutProject" name="aboutProject" required value={formData.aboutProject} onChange={handleChange} />
                </div>

                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-budget">Budget</label>
                    <select id="contact-budget" name="budget" value={formData.budget} onChange={handleChange}>
                      <option disabled value="Select">Select</option>
                      <option>Under $1500</option>
                      <option>$1500 - $5,000</option>
                      <option>$5,000 - $10,000</option>
                      <option>$10,000 - $20,000</option>
                      <option>$20,000 - $50,000</option>
                      <option>Above $50,000</option>
                    </select>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-timeline">Timeline</label>
                    <select id="contact-timeline" name="timeline" value={formData.timeline} onChange={handleChange}>
                      <option disabled value="Select">Select</option>
                      <option>1-3 months</option>
                      <option>3-6 months</option>
                      <option>6-12 months</option>
                      <option>12+ months</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-howHeard">How did you hear about us?</label>
                  <textarea rows="3" id="contact-howHeard" name="howHeard" value={formData.howHeard} onChange={handleChange} />
                </div>

                {error && <p className="contact-error">⚠️ {error}</p>}

                <button type="submit" className="contact-submit" disabled={sending}>
                  <span>{sending ? "Sending…" : "Submit"}</span>
                  {!sending && <i className="contact-submit-arrow">→</i>}
                </button>
              </form>
            )}
          </div>

          {/* live-updating summary — the standout piece: watches the form
              fill in real time instead of sitting next to static copy */}
          <aside className="contact-live">
            <div className="contact-live-ring">
              <svg viewBox="0 0 120 120" className="contact-live-ring-svg" aria-hidden="true">
                <circle className="contact-live-ring-track" cx="60" cy="60" r={RING_R} />
                <circle
                  className="contact-live-ring-fill"
                  cx="60" cy="60" r={RING_R}
                  style={{
                    strokeDasharray: RING_C,
                    strokeDashoffset: ringOffset,
                  }}
                />
              </svg>
              <div className="contact-live-ring-num">
                <span>{completion}</span>
                <em>%</em>
              </div>
            </div>
            <p className="contact-live-label">Inquiry completeness</p>

            <div className="contact-live-card">
              <div className="contact-live-row">
                <span>Name</span>
                <strong>{formData.name || "—"}</strong>
              </div>
              <div className="contact-live-row">
                <span>Company</span>
                <strong>{formData.company || "—"}</strong>
              </div>
              <div className="contact-live-row">
                <span>Service</span>
                <strong>{formData.service !== "Select" ? formData.service : "—"}</strong>
              </div>
              <div className="contact-live-row">
                <span>Budget</span>
                <strong>{formData.budget !== "Select" ? formData.budget : "—"}</strong>
              </div>
              <div className="contact-live-row">
                <span>Timeline</span>
                <strong>{formData.timeline !== "Select" ? formData.timeline : "—"}</strong>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ══════════ 2b · OFFICE, HOURS, PHONE — the full address and a directions
          link, which the page only gave as "Ahmedabad, Gujarat" (deepDives.js) ══════════ */}
      <DeepDive />

      {/* ══════════ 3 · PROCESS — connected timeline ══════════ */}
      <section className="v2-section v2-section--void" id="process">
        <p className="v2-label">What Happens Next</p>
        <h2 className="v2-heading">Five steps from message to launch.</h2>
        <p className="v2-lede">
          No drawn-out sales process — reach out and here's exactly what
          follows.
        </p>
        <div className="sd2-next">
          <span className="sd2-next-line" aria-hidden="true" />
          {PROCESS.map((s) => (
            <article className="sd2-step" key={s.n}>
              <div className="sd2-step-node">
                <span className="sd2-step-num">{s.n}</span>
                <span className="sd2-step-badge"><s.icon size={15} strokeWidth={1.7} /></span>
              </div>
              <div className="sd2-step-inner">
                <span className="sd2-step-meta">{s.meta}</span>
                <h3 className="sd2-step-title">{s.title}</h3>
                <p className="sd2-step-body">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ══════════ 4 · FAQ ══════════ */}
      <FaqSection faqs={FAQS} className="v2-section--void" heading="Questions before you get in touch." />

      {/* ══════════ FOOTER ══════════ */}
      </main>

            <FooterV2 />
    </div>
  );
}
