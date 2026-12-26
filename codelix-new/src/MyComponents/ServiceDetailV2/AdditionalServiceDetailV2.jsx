import React, { useEffect, useMemo, useRef, useState } from "react";
import { SEO } from "../../components/SEO";
import { StructuredData } from "../../components/StructuredData";
import { serviceInfo } from "../../lib/serviceSchema";
import FooterV2 from "../Shared/FooterV2";
import { useParams, Link } from "react-router-dom";
import {
  Check, FileCode2,
  Building2, Rocket, Store, GraduationCap, HeartPulse, Landmark,
  GitBranch, BookOpen, KeyRound, Server,
} from "lucide-react";

/* v2 design system + shared data — same source of truth as the other v2 pages */
import "../HomepageV2/HomepageV2.css";

import { TECH_STACK } from "../HomepageV2/techStack";
import { FOOTER_SERVICE_KEYWORDS, FOOTER_ALL_SERVICES, FOOTER_INDUSTRY_KEYWORDS } from "../HomepageV2/footerData";
import "../ServicesV2/ServicesV2.css";
import "../ServiceDetailV2/ServiceDetailV2.css";

import { caseStudyCard } from "../../lib/caseStudyRow";
import { useCaseStudies } from "../CaseStudyDetailV2/useCaseStudies";
import { ADDITIONAL_SERVICES, additionalServiceBySlug } from "./additionalServicesData";
import { pickRelated } from "../../lib/pickRelated";
import NavbarV2 from "../Shared/NavbarV2";
import { inlineName } from "../../lib/text";
import FaqSection from "../Shared/FaqSection";
import DeepDive from "../Shared/DeepDive";
import { SampleAgent, SampleDashboard } from "./ServiceSample";
import RelatedReading from "../Shared/RelatedReading";
import CtaSection from "../Shared/CtaSection";
import ClientStrip from "../Shared/ClientStrip";


/* ─── shared/generic content, reused across all 18 pages — the same true,
   general claims already used on the 8 core service pages (fixed
   pricing, same delivery process), not invented
   per-service specifics. ─── */
const SAMPLES = { "business-intelligence-solutions": SampleDashboard, "ai-agent-development": SampleAgent };

const USE_CASES = [
  { icon: Building2, title: "Corporate & B2B", body: "Built for teams whose buyers research before they ever make contact — credibility and clarity first." },
  { icon: Rocket, title: "Startups & SaaS", body: "Fast to ship, built to evolve — designed for a product that's still finding its shape." },
  { icon: Store, title: "Retail & D2C", body: "Engineered around speed and trust, from first interaction through to conversion." },
  { icon: GraduationCap, title: "Education", body: "Built to hold up under real usage, not just a polished demo." },
  { icon: HeartPulse, title: "Healthcare", body: "Privacy and accessibility treated as requirements from day one, not a retrofit." },
  { icon: Landmark, title: "Finance & Legal", body: "Compliance-conscious builds where trust signals and data handling actually matter." },
];

/* icons for the per-service deliverables, by position (decorative) */
const HAND_ICONS = [GitBranch, Server, BookOpen, KeyRound];

/* fallback only: every service now has its own steps */
const PROCESS = [
  { n: "01", title: "Discovery", time: "2–3 days", body: "We work out what actually has to be solved — the constraints, the users, and what can be cut from scope." },
  { n: "02", title: "Scoping", time: "3–5 days", body: "A concrete plan agreed before anything is built, so nothing gets rebuilt later because of a missed assumption." },
  { n: "03", title: "Design & Architecture", time: "1–2 weeks", body: "The technical approach and any interface work, reviewed with you until the direction is signed off." },
  { n: "04", title: "Build", time: "2–8 weeks", body: "Built in short cycles with visible progress — you see it working early and often, not just at the end." },
  { n: "05", title: "QA & Launch", time: "1–2 weeks", body: "Tested against real conditions before it goes live, then deployed with a rollback plan in place." },
  { n: "06", title: "Support", time: "Ongoing", body: "Post-launch fixes, monitoring, and improvements." },
];

/* interpolated with the actual service name/title so each of the 18 pages
   reads as answering questions about THAT service, not a copy-pasted
   generic block — the answers stay universally true (same pricing model,
   same terms on every engagement) since we don't have real
   per-service specifics to report, but the questions themselves and one
   dedicated "does this cover..." item are now service-specific. */
const getFaqs = (svc) => {
  const name = inlineName(svc.title);
  const firstCover = svc.covers?.[0]?.title || svc.covers?.[0];
  /* monthlyPricing: services billed monthly, where a fixed price and a build estimate don't apply */
  const pricing = { q: `How do you price ${name}?`, a: svc.monthlyPricing || "Fixed scope, fixed price — you get a written quote before any work starts, based on what you actually need, not an hourly guess." };
  /* questions written for this service (additionalServicesContent.js), then
     the two that hold for every engagement — pricing and after launch */
  if (svc.faqs?.length) {
    return [
      ...svc.faqs,
      pricing,
      { schema: false, q: "What happens after launch?", a: "Every project includes a post-launch support window for fixes. After that, you can keep us on a monthly retainer for updates, fixes, and support." },
    ];
  }
  return [
    pricing,
    { q: `How long does a typical ${name} engagement take?`, a: "It depends on scope, but most engagements run 2–12 weeks. Use the estimator above for a rough range, then we'll firm it up on a call." },
    firstCover
      ? { q: `Does ${name} include ${firstCover}?`, a: `Yes — ${firstCover} is one of the things covered under this service. See "What's Included" above for the full list of what's in scope.` }
      : { q: `What exactly is included in ${name}?`, a: "See \"What's Included\" above for the full list of what's covered under this service." },
    { q: `Do you work with our existing team on ${name}?`, a: "Yes — plenty of engagements plug into an existing in-house team rather than replacing it. We scope around whatever setup you already have." },
    { schema: false, q: "What happens after launch?", a: "Every project includes a post-launch support window for fixes. After that, you can keep us on a monthly retainer for updates, fixes, and support." },
  ];
};

/* generic scope estimator — same interaction/maths as the core pages'
   estimator, but with universal size tiers instead of web-specific
   deliverable types, so the same component works for any service line */
const EST_TYPES = [
  { id: "focused", label: "Focused project", weeks: 2, base: "A single, well-defined piece of work." },
  { id: "standard", label: "Standard build", weeks: 4, base: "A complete, production-ready deliverable." },
  { id: "complex", label: "Complex system", weeks: 8, base: "Multiple moving parts, real integrations." },
  { id: "enterprise", label: "Enterprise scale", weeks: 14, base: "Built to run across a large organisation." },
];
const EST_SCALE = [
  { id: "s", label: "Small scope", mult: 1 },
  { id: "m", label: "Medium scope", mult: 1.3 },
  { id: "l", label: "Large scope", mult: 1.6 },
  { id: "xl", label: "Very large scope", mult: 2 },
];
const EST_ADDONS = [
  { id: "integrations", label: "Third-party integrations", weeks: 1 },
  { id: "roles", label: "Multi-user roles & permissions", weeks: 0.5 },
  { id: "migration", label: "Data migration", weeks: 1 },
  { id: "dashboard", label: "Custom reporting / dashboard", weeks: 1 },
  { id: "support", label: "Ongoing support retainer", weeks: 0 },
  { id: "priority", label: "Priority timeline", weeks: 0 },
];

import { useReplayHeroIntro } from "../../lib/heroIntro.js";

export default function AdditionalServiceDetailV2() {

  const { slug } = useParams();
  const svc = additionalServiceBySlug(slug);
  const Sample = SAMPLES[slug];
  const { studies: caseStudies } = useCaseStudies();




  const [incActive, setIncActive] = useState(0);
  const [incIndicator, setIncIndicator] = useState({ top: 0, height: 0 });

  const [estType, setEstType] = useState("standard");
  const [estScale, setEstScale] = useState("m");
  const [estAddons, setEstAddons] = useState(() => new Set(["support"]));

  const rootRef = useRef(null);
  const incNavRef = useRef(null);
  const incItemRefs = useRef([]);

  const estimate = useMemo(() => {
    const type = EST_TYPES.find((t) => t.id === estType);
    const scale = EST_SCALE.find((s) => s.id === estScale);
    const addonWeeks = EST_ADDONS
      .filter((a) => estAddons.has(a.id))
      .reduce((sum, a) => sum + a.weeks, 0);
    const core = type.weeks * scale.mult + addonWeeks;
    return { low: Math.max(2, Math.round(core * 0.85)), high: Math.round(core * 1.25), base: type.base };
  }, [estType, estScale, estAddons]);

  const toggleAddon = (id) =>
    setEstAddons((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  /* the sliding highlight bar in "What's Included" is positioned by real
     measurement, not a fixed percentage — the shared CSS assumes exactly
     6 equal-height rows (true for the core pages' fixed 6-item lists),
     but here each service's cover list has a different item count and
     some titles wrap to two lines, so a %-based position would drift off
     the actual row it's supposed to highlight. */
  useEffect(() => {
    const measure = () => {
      const nav = incNavRef.current;
      const item = incItemRefs.current[incActive];
      if (!nav || !item) return;
      const navRect = nav.getBoundingClientRect();
      const itemRect = item.getBoundingClientRect();
      setIncIndicator({ top: itemRect.top - navRect.top, height: itemRect.height });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [incActive, svc]);





  /* sticky heading bands only show their rule once actually stuck */
  useEffect(() => {
    const shells = rootRef.current?.querySelectorAll(".v2-method-shell");
    if (!shells || !shells.length) return;
    const pairs = Array.from(shells)
      .map((shell) => ({ shell, head: shell.querySelector(".v2-method-head") }))
      .filter((p) => p.head);
    /* Read every rect first, then write every class. Interleaved, each
       toggle invalidated layout for the next getBoundingClientRect, so a page
       with N sticky bands forced N layout flushes on every scroll event. */
    const onScroll = () => {
      const stuck = pairs.map(({ shell }) => {
        const r = shell.getBoundingClientRect();
        return r.top <= 0 && r.bottom > 0;
      });
      pairs.forEach(({ head }, i) => head.classList.toggle("is-stuck", stuck[i]));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [svc]);

  useReplayHeroIntro(rootRef, svc);

  useEffect(() => {
    if (!svc) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;

          el.classList.add("is-in");

          io.unobserve(el);
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
    );
    const sel = [
      ".sd2-inc-showcase", ".sd2-est", ".sd2-work-card", ".v2-method-row",
      ".sd2-problem", ".sd2-case", ".sd2-bench", ".sd2-hand", ".sd2-quote",
      ".sd2-cmp-row", ".sd2-step", ".sd2-other",
      ".sd2-tenet", ".v2-faq-item", ".v2-cta", ".v2-strip",
      ".v2-heading", ".v2-label", ".v2-lede",
    ].join(", ");
    rootRef.current?.querySelectorAll(sel).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [svc, caseStudies.length]);

  /* damped scroll-progress bar */
  useEffect(() => {
    const bar = rootRef.current?.querySelector(".v2-progress span");
    if (!bar) return;
    let raf = 0, cur = 0, tgt = 0, running = false;
    const read = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    };
    const tick = () => {
      const d = tgt - cur;
      if (Math.abs(d) < 0.0005) { cur = tgt; running = false; raf = 0; }
      else { cur += d * 0.15; raf = requestAnimationFrame(tick); }
      bar.style.transform = `scaleX(${cur})`;
    };
    const kick = () => { tgt = read(); if (!running) { running = true; raf = requestAnimationFrame(tick); } };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    kick();
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [svc]);

  if (!svc) {
    return (
      <div className="v2" style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
        <h1 style={{ color: "#fff", fontSize: 28 }}>Service not found.</h1>
        <Link className="v2-btn" to="/services">Back to Services →</Link>
      </div>
    );
  }

  /* the six services that follow this one in the list, wrapping round —
     taking the first six left every page linking the same set */
  const related = pickRelated(ADDITIONAL_SERVICES, ADDITIONAL_SERVICES.findIndex((s) => s.slug === svc.slug), 6).map((s, i) => ({
    ...s, n: String(i + 1).padStart(2, "0"), path: `/services/${s.slug}`,
  }));

  /* case studies in this service's category, newest first (the order
     useCaseStudies gives them) */
  const relatedWork = svc.relatedCategory
    ? caseStudies
      .map(caseStudyCard)
      .filter((p) => p.image && p.category === svc.relatedCategory)
      .slice(0, 3)
      .map((p) => ({ href: `/case-study${p.href}`, image: p.image, category: p.category, title: p.title }))
    : [];

  const faqs = getFaqs(svc);
  /* the service's own use cases and tools when it has them; the old shared
     set is only a fallback. Icons rotate from the shared set — decorative. */
  const useCases = svc.useCases
    ? svc.useCases.map((c, i) => ({ ...c, icon: USE_CASES[i % USE_CASES.length].icon }))
    : USE_CASES;
  const stack = (svc.stack || []).map((name) => TECH_STACK.find((t) => t.name === name) || { name });
  /* this service's own items, steps and deliverables (additionalServicesDepth.js) */
  const covers = svc.covers.map((c) => (typeof c === "string" ? { title: c, body: `${c} is scoped to your project in the written quote.` } : c));
  const process = (svc.process || PROCESS).map((m, i) => ({ ...m, n: String(i + 1).padStart(2, "0") }));
  const deliverables = svc.deliverables || [];

  return (
    <div className="v2 sd2" ref={rootRef}>
      <SEO title={svc.seoTitle || `${svc.title} | Codelix IT Solutions`} description={svc.seoDescription || svc.description} keywords={svc.keywords} />
      <StructuredData type="Service" data={serviceInfo(`/services/${svc.slug}`, svc.seoDescription || svc.description)} />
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
                <Link to="/services">Services</Link>
                <span>/</span>
                <em>{svc.title}</em>
              </nav>

              <div className="v2-hero-top sv2-hero-reveal">
                <span className="v2-hero-status"><i /> Service</span>
              </div>
              <h1 key={slug} className="sd2-hero-title">
                <span className="line"><span>{svc.h1 || svc.title}</span></span>
              </h1>
              <p className="sd2-hero-sub sv2-hero-reveal">{svc.description}</p>
              <div className="sd2-hero-cta sv2-hero-reveal">
                <Link className="v2-btn v2-btn--filled" to="/contact">
                  <span>Schedule a call</span>
                  <i className="v2-btn-arrow">→</i>
                </Link>
                {svc.monthlyPricing ? (
                  <Link className="v2-hero-secondary" to="/pricing">
                    <span className="v2-hero-secondary-label">See pricing</span>
                  </Link>
                ) : (
                  <a className="v2-hero-secondary" href="#estimate">
                    <span className="v2-hero-secondary-label">Estimate my project</span>
                  </a>
                )}
              </div>
            </div>

            <aside className="sd2-facts sv2-hero-reveal">
              {[
                ["Typical timeline", svc.timeline || "2–12 weeks"],
                ["Built with", (svc.stack || []).slice(0, 3).join(", ") || "Chosen per project"],
                ["Post-launch", "Support included"],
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

      {/* ══════════ 2 · PROBLEMS WE SOLVE ══════════ */}
      <section className="v2-section v2-section--void" id="problems">
        <p className="v2-label">Sound Familiar?</p>
        <h2 className="v2-heading">The problems we get called in to fix.</h2>
        <p className="v2-lede">If you recognise two or three of these, it's worth a conversation.</p>
        <div className="sd2-problem-grid">
          {svc.problems.map((p) => (
            <article className="sd2-problem" key={p.pain}>
              <span className="sd2-problem-icon"><p.icon size={17} strokeWidth={1.6} /></span>
              <div>
                <h3 className="sd2-problem-pain">{p.pain}</h3>
                <p className="sd2-problem-fix">{p.fix}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ══════════ 2a · OVERVIEW — written for this service alone ══════════ */}
      {svc.overview && (
        <section className="v2-section" id="overview">
          <p className="v2-label">In Short</p>
          <h2 className="v2-heading">What {inlineName(svc.title)} involves.</h2>
          <p className="sd2-overview-text">{svc.overview}</p>
        </section>
      )}

      {Sample && <Sample />}

      {/* ══════════ 2a+ · QUESTIONS ONLY THIS SERVICE ANSWERS ══════════ */}
      <DeepDive />

      {/* ══════════ 2b · CLIENT STRIP ══════════ */}
      <ClientStrip />

      {/* ══════════ 3 · WHAT'S INCLUDED ══════════ */}
      <section className="v2-section" id="included">
        <p className="v2-label">What's Included</p>
        <h2 className="v2-heading">What {inlineName(svc.title)} covers.</h2>
        <p className="v2-lede">Each part, and what it means in practice. Your written quote lists the parts your project needs.</p>
        <div className="sd2-inc-showcase">
          <div className="sd2-inc-nav" role="tablist" aria-label="What's included" ref={incNavRef}>
            <span
              className="sd2-inc-nav-indicator"
              style={{ transform: `translateY(${incIndicator.top}px)`, height: `${incIndicator.height}px` }}
              aria-hidden="true"
            />
            {covers.map((c, i) => (
              <div className="sd2-inc-navitem" key={c.title} ref={(el) => (incItemRefs.current[i] = el)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={incActive === i}
                  className={`sd2-inc-tab ${incActive === i ? "is-active" : ""}`}
                  onMouseEnter={() => setIncActive(i)}
                  onFocus={() => setIncActive(i)}
                  onClick={() => setIncActive(i)}
                >
                  <span className="sd2-inc-tab-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sd2-inc-tab-title">{c.title}</span>
                  <span className="sd2-inc-tab-icon"><Check size={16} strokeWidth={1.8} /></span>
                </button>
                <div className={`sd2-inc-mobile-body ${incActive === i ? "is-open" : ""}`}>
                  <div className="sd2-inc-mobile-body-inner">
                    <p className="sd2-inc-mobile-body-text">{c.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="sd2-inc-stage">
            {covers.map((c, i) => (
              <div
                className={`sd2-inc-panel ${incActive === i ? "is-active" : ""}`}
                aria-hidden={incActive !== i}
                key={c.title}
              >
                <span className="sd2-inc-panel-glow" aria-hidden="true" />
                <span className="sd2-inc-panel-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="sd2-inc-panel-icon"><Check size={40} strokeWidth={1.2} /></span>
                <h3 className="sd2-inc-panel-title">{c.title}</h3>
                <p className="sd2-inc-panel-body">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 4 · WHO IT'S FOR ══════════ */}
      <section className="v2-section v2-section--void" id="for">
        <div className="sd2-case-head">
          <div>
            <p className="v2-label">Who It's For</p>
            <h2 className="v2-heading">Who asks us for {inlineName(svc.title)}.</h2>
          </div>
          <p className="v2-lede">The situations people are usually in when they ask us for this.</p>
        </div>
        <div className={`sd2-case-grid${useCases.length === 4 ? " sd2-case-grid--four" : ""}`}>
          {useCases.map((c, i) => (
            <article className="sd2-case" key={c.title}>
              <div className="sd2-case-top">
                <span className="sd2-case-icon"><c.icon size={21} strokeWidth={1.6} /></span>
                <span className="sd2-case-n">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="sd2-case-title">{c.title}</h3>
              <p className="sd2-case-body">{c.body}</p>
              <span className="sd2-case-rule" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      {/* ══════════ 9 · RELATED WORK — real projects only, and only when
          there's a genuinely close category match. No fabricated case
          studies for a service line we have no real project for. ══════════ */}
      {relatedWork.length > 0 && (
        <section className="v2-section v2-section--void" id="work">
          <p className="v2-label">Related Work</p>
          <h2 className="v2-heading">Real projects in this space.</h2>
          <div className="sd2-work-grid">
            {relatedWork.map((w) => (
              <Link className="sd2-work-card" to={w.href} key={w.href}>
                <span className="sd2-work-media">
                  <img src={w.image} alt={w.title} loading="lazy" />
                </span>
                <span className="sd2-work-tag">{w.category}</span>
                <span className="sd2-work-title">{w.title}</span>
                <span className="sd2-work-go">Read case study →</span>
              </Link>
            ))}
          </div>
        </section>
      )}


      {/* ══════════ 6 · PROCESS ══════════ */}
      <section className="v2-method-shell" id="process">
        <div className="v2-method-head">
          {/* was "How A {title} Engagement Runs." — "How A AI…", "How A ERP…" */}
          <h2 className="v2-method-heading">{svc.title}, Stage by Stage.</h2>
          <p className="v2-method-lede">
            {process.length} stages, in the order they happen — nothing advances until the
            stage before it is signed off.
          </p>
        </div>
        <div className="v2-method-rows">
          {process.map((m) => (
            <div className="v2-method-row" key={m.n}>
              <div className="v2-method-index">{m.n}</div>
              <div>
                <div className="v2-method-title">{m.title}</div>
                <span className="v2-method-timeframe">{m.time}</span>
              </div>
              <div className="v2-method-body">{m.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 5 · INTERACTIVE ESTIMATOR ══════════ */}
      {!svc.monthlyPricing && (
      <section className="v2-section v2-section--void sd2-est-section" id="estimate">
        <div className="sd2-est">
          <div className="sd2-est-head">
            <div>
              <p className="v2-label">Scope Estimator</p>
              <h2 className="v2-heading">Rough out your timeline in ten seconds.</h2>
            </div>
            <p className="v2-lede">
              Pick what you're building and we'll show an honest range. It's an
              estimate, not a quote — but it's the same maths we start from.
            </p>
          </div>

          <div className="sd2-est-body">
            <div className="sd2-est-controls">
              <div className="sd2-est-group">
                <span className="sd2-est-label">01 — What are you building?</span>
                <div className="sd2-est-opts">
                  {EST_TYPES.map((t) => (
                    <button
                      key={t.id}
                      className={`sd2-opt ${estType === t.id ? "on" : ""}`}
                      onClick={() => setEstType(t.id)}
                      aria-pressed={estType === t.id}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sd2-est-group">
                <span className="sd2-est-label">02 — How big is it?</span>
                <div className="sd2-est-opts">
                  {EST_SCALE.map((s) => (
                    <button
                      key={s.id}
                      className={`sd2-opt ${estScale === s.id ? "on" : ""}`}
                      onClick={() => setEstScale(s.id)}
                      aria-pressed={estScale === s.id}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sd2-est-group">
                <span className="sd2-est-label">03 — Anything else? (optional)</span>
                <div className="sd2-est-opts">
                  {EST_ADDONS.map((a) => (
                    <button
                      key={a.id}
                      className={`sd2-opt sd2-opt--check ${estAddons.has(a.id) ? "on" : ""}`}
                      onClick={() => toggleAddon(a.id)}
                      aria-pressed={estAddons.has(a.id)}
                    >
                      <i><Check size={12} strokeWidth={3} /></i>
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="sd2-est-out" aria-live="polite">
              <span className="sd2-est-out-k">Estimated build time</span>
              <div className="sd2-est-out-v">
                <span key={estimate.low} className="sd2-est-num">{estimate.low}</span>
                <span className="sd2-est-dash">–</span>
                <span key={estimate.high + "h"} className="sd2-est-num">{estimate.high}</span>
                <span className="sd2-est-unit">weeks</span>
              </div>
              <p className="sd2-est-note">{estimate.base}</p>
              <div className="sd2-est-bar" aria-hidden="true">
                <span style={{ width: `${Math.min(100, (estimate.high / 30) * 100)}%` }} />
              </div>
              <ul className="sd2-est-list">
                <li><Check size={13} strokeWidth={2.4} /> Scoping + build + QA included</li>
                <li><Check size={13} strokeWidth={2.4} /> Fixed price once scoped</li>
              </ul>
              <Link className="v2-btn" to="/contact">Get an exact quote →</Link>
            </aside>
          </div>
        </div>
      </section>
      )}

      {/* ══════════ 8 · TECH ══════════ */}
      <section className="v2-section v2-tech" id="stack">
        <div className="v2-tech-head">
          <div>
            <p className="v2-label">{stack.length ? "Tools We Use" : "Our Broader Stack"}</p>
            <h2 className="v2-heading">{stack.length ? `What we use for ${inlineName(svc.title)}.` : "What we build with."}</h2>
          </div>
          <p className="v2-lede">
            Chosen per project, not by habit — the right tool for your scale,
            your team, and what you'll need to maintain.
          </p>
        </div>
        <div className="v2-tech-grid">
          {(stack.length ? stack : TECH_STACK).map((t) => (
            <div className="v2-tech-item" key={t.name}>
              {t.src
                ? <img src={t.src} alt={t.name} width="26" height="26" loading="lazy" />
                : <i className="sd2-tech-mono" aria-hidden="true">{t.name.slice(0, 2)}</i>}
              <span>{t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ 12 · HANDOVER ══════════ */}
      {deliverables.length > 0 && (
      <section className="v2-section" id="handover">
        <div className="sd2-case-head">
          <div>
            <p className="v2-label">What You Receive</p>
            <h2 className="v2-heading">What you receive.</h2>
          </div>
          <p className="v2-lede">
            What lands in your accounts when the project closes.
          </p>
        </div>
        <div className="sd2-manifest">
          <div className="sd2-manifest-bar">
            <span className="sd2-manifest-title">
              <FileCode2 size={14} strokeWidth={1.8} />
              Handover manifest
            </span>
            <span className="sd2-manifest-meta">
              {deliverables.length} items
              <i />
              Transferred on completion
            </span>
          </div>

          <div className="sd2-manifest-grid">
            {deliverables.map((h, i) => {
              const Icon = HAND_ICONS[i % HAND_ICONS.length];
              return (
              <article className="sd2-hand" key={h.title}>
                <div className="sd2-hand-top">
                  <span className="sd2-hand-icon"><Icon size={16} strokeWidth={1.6} /></span>
                  <span className="sd2-hand-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sd2-hand-tick"><Check size={12} strokeWidth={3} /></span>
                </div>
                <h3 className="sd2-hand-title">{h.title}</h3>
                <p className="sd2-hand-body">{h.body}</p>
              </article>
              );
            })}
          </div>

          <div className="sd2-manifest-foot">
            <span className="sd2-manifest-seal"><Check size={13} strokeWidth={3} /></span>
            <span>
              Everything above transfers to your accounts when the project closes.
            </span>
          </div>
        </div>
      </section>
      )}

      {/* ══════════ 14 · FAQ ══════════ */}
      <FaqSection faqs={faqs} className="v2-section--void" heading={`Questions about ${inlineName(svc.title)}.`} />

      <RelatedReading />

      {/* ══════════ 16 · OTHER SERVICES ══════════ */}
      <section className="v2-section" id="other">
        <p className="v2-label">Explore More</p>
        <h2 className="v2-heading">The rest of what we do.</h2>
        <div className="sd2-other-list">
          {related.map((s) => (
            <Link className="sd2-other" to={s.path} key={s.slug}>
              <div className="sd2-other-top">
                <span className="sd2-other-icon"><s.icon size={17} strokeWidth={1.5} /></span>
                <span className="sd2-other-n">{s.n}</span>
              </div>
              <span className="sd2-other-title">{s.title}</span>
              <p className="sd2-other-body">{s.description}</p>
              <span className="sd2-other-go">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════ 17 · CTA ══════════ */}
      <CtaSection className="v2-section--void">

        <p className="v2-label">Start Here</p>
        <h2 className="v2-cta-headline">
          Tell us what you're building.<br />We'll tell you how we'd build it.
        </h2>
        <p className="v2-cta-body">
          A structured conversation about {inlineName(svc.title)} — your users, your goals,
          your constraints. We scope what should be built first, what can wait,
          and what it takes to ship it.
        </p>
        <div className="v2-cta-actions">
          <Link className="v2-btn" to="/contact">Book a consultation →</Link></div>
      </CtaSection>

      </main>

      {/* ══════════ FOOTER ══════════ */}
      <FooterV2 />
    </div>
  );
}
