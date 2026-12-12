import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { UserRound, Users, FileSignature } from "lucide-react";
import NavbarV2 from "../Shared/NavbarV2";
import FooterV2 from "../Shared/FooterV2";
import FaqSection from "../Shared/FaqSection";
import RelatedReading from "../Shared/RelatedReading";
import CtaSection from "../Shared/CtaSection";
import ClientStrip from "../Shared/ClientStrip";
import { HIRE_ROLES, ENGAGEMENT_MODELS, SHARED_HIRE_FAQS } from "./hireDevelopersData";
import { useHirePageMotion } from "./useHirePageMotion";
import { HIRE_HOURLY, HIRE_MONTHLY } from "../../lib/pricingBands.js";

import "../HomepageV2/HomepageV2.css";
import "../ServicesV2/ServicesV2.css";
import "../ServiceDetailV2/ServiceDetailV2.css";
import "./HireDevelopersV2.css";

const MODEL_ICONS = [UserRound, Users, FileSignature];

/* The hub for the per-technology hire pages: it is what links them together
   and ranks for the broad "hire dedicated developers India" query on its own. */
const FAQS = [
  { q: "How much does it cost to hire a developer from Codelix?", a: `From ${HIRE_HOURLY}. A full-time dedicated developer (160 hours a month) starts at about ${HIRE_MONTHLY}. The exact rate depends on the technology, seniority and whether you hire a dedicated developer, a team or a fixed-scope project, and you get it in a written proposal within 48 hours of a short call.` },
  { q: "Can I interview the developer before hiring?", a: "Yes. You talk to the developer directly and can give them a technical task before you approve them." },
  { q: "Do I hire freelancers or Codelix employees?", a: "Codelix developers, working from our office in Ahmedabad, with a project lead you can escalate to." },
  { q: "What is the difference between a dedicated developer, team extension and a fixed-scope project?", a: "A dedicated developer works full-time on your product, in your tools and stand-ups, billed monthly. Team extension adds several developers (plus design or QA if needed) who report to your lead, also monthly. A fixed-scope project is a defined piece of work with a written scope, price and timeline agreed before anything is built." },
  { q: "How quickly can a developer start?", a: "You get a written proposal with the engagement model, cost and developer profiles within 48 hours of the first call. After you interview the developer and give the go-ahead, they get access to your repo and tools and take a first small task in week one." },
  /* the hub is the home for the shared hire questions, so they stay in its
     FAQ markup; on the 21 role pages they show but aren't marked up again */
  ...SHARED_HIRE_FAQS.map((f) => ({ ...f, schema: true })),
];

/* the engagement models side by side, from ENGAGEMENT_MODELS */
const MODEL_ROWS = [
  ["Best for", "Ongoing work and a long backlog", "Adding capacity next to your in-house team", "A defined piece of work"],
  ["Who directs the work", "You, in your tools and stand-ups", "Your lead; the developers report to them", "The written scope agreed before work starts"],
  ["People", "One full-time developer", "Several developers, plus design or QA if needed", "As the written scope sets out"],
  ["Billing", `Monthly, from ${HIRE_MONTHLY}`, `Monthly, from ${HIRE_HOURLY} per developer`, "Fixed price"],
];

export default function HireDevelopersV2() {
  const rootRef = useRef(null);
  useHirePageMotion(rootRef, "hub");

  return (
    <div className="v2" ref={rootRef}>
      {/* title and meta come from seoData via RouteSEO in App.jsx */}
      <div className="v2-progress" aria-hidden="true"><span /></div>

      <NavbarV2 />

      <main>
        <header className="sd2-hero">
          <div className="sd2-hero-inner">
            <div className="sd2-hero-main">
              <div>
                <nav className="sd2-crumbs sv2-hero-reveal" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span>/</span>
                  <em>Hire Developers</em>
                </nav>
                <div className="v2-hero-top sv2-hero-reveal">
                  <span className="v2-hero-status"><i /> Hire Developers</span>
                </div>
                <h1 className="sd2-hero-title">
                  <span className="line"><span>Hire Dedicated Developers in India</span></span>
                </h1>
                <p className="sd2-hero-sub sv2-hero-reveal">
                  Web, mobile, backend, AI, DevOps, QA and design talent from our
                  Ahmedabad team — full-time on your product,
                  as an extension of your team, or on a fixed-scope project.
                </p>
                <div className="sd2-hero-cta sv2-hero-reveal">
                  <Link className="v2-btn v2-btn--filled" to="/contact">
                    <span>Hire developers</span>
                    <i className="v2-btn-arrow">→</i>
                  </Link>
                  <a className="v2-hero-secondary" href="#roles">
                    <span className="v2-hero-secondary-label">Browse by technology</span>
                  </a>
                </div>
              </div>

              <aside className="sd2-facts sv2-hero-reveal">
                {[
                  ["Technologies", `${HIRE_ROLES.length} stacks`],
                  ["Rate", `From ${HIRE_HOURLY}`],
                  ["Proposal", "Within 48 hours"],
                ].map(([k, v]) => (
                  <div className="sd2-fact" key={k}>
                    <span className="sd2-fact-k">{k}</span>
                    <span className="sd2-fact-v">{v}</span>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </header>

        <section className="v2-section" id="roles">
          <p className="v2-label">By Technology</p>
          <h2 className="v2-heading">Which developers do you need?</h2>
          <div className="sd2-other-list">
            {HIRE_ROLES.map((r, i) => (
              <Link className="sd2-other" to={`/hire-developers/${r.slug}`} key={r.slug}>
                <div className="sd2-other-top">
                  <span className="sd2-other-icon"><r.icon size={17} strokeWidth={1.5} /></span>
                  <span className="sd2-other-n">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <span className="sd2-other-title">{r.title}</span>
                <p className="sd2-other-body">{r.tagline}</p>
                <span className="sd2-other-go">→</span>
              </Link>
            ))}
          </div>
        </section>

        <ClientStrip />

        <section className="v2-section v2-section--void" id="models">
          <div className="sd2-case-head">
            <div>
              <p className="v2-label">Engagement Models</p>
              <h2 className="v2-heading">Three ways to work with our developers.</h2>
            </div>
            <p className="v2-lede">Pick the model that fits the work. You can switch as the product grows.</p>
          </div>
          <div className="sd2-case-grid">
            {ENGAGEMENT_MODELS.map((m, i) => {
              const Icon = MODEL_ICONS[i];
              return (
                <article className="sd2-case" key={m.title}>
                  <div className="sd2-case-top">
                    <span className="sd2-case-icon"><Icon size={21} strokeWidth={1.6} /></span>
                    <span className="sd2-case-n">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="sd2-case-title">{m.title}</h3>
                  <p className="sd2-case-body">{m.body}</p>
                  <span className="hd2-model-meta">{m.meta}</span>
                </article>
              );
            })}
          </div>
          <div className="hd2-models-table-wrap">
            <table className="hd2-models-table">
              <caption>Dedicated developer vs team extension vs fixed-scope project</caption>
              <thead>
                <tr>
                  <td />
                  {ENGAGEMENT_MODELS.map((m) => <th scope="col" key={m.title}>{m.title}</th>)}
                </tr>
              </thead>
              <tbody>
                {MODEL_ROWS.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((c, i) => <td key={i}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <FaqSection faqs={FAQS} heading="Questions about hiring developers from Codelix." />

        <RelatedReading />

        <CtaSection className="v2-section--void">
          <p className="v2-label">Start Here</p>
          <h2 className="v2-cta-headline">
            Tell us about the work.<br />We'll propose the right developers.
          </h2>
          <p className="v2-cta-body">
            A 30-minute call, then a written proposal with developer profiles and
            the cost — within 48 hours.
          </p>
          <div className="v2-cta-actions">
            <Link className="v2-btn" to="/contact">Book a consultation →</Link>
          </div>
        </CtaSection>
      </main>

      <FooterV2 />
    </div>
  );
}
