import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import "../HomepageV2/HomepageV2.css";
import "../ServicesV2/ServicesV2.css";
import "../ServiceDetailV2/ServiceDetailV2.css";
import "./LocationsV2.css";
import NavbarV2 from "../Shared/NavbarV2";
import FooterV2 from "../Shared/FooterV2";
import FaqSection from "../Shared/FaqSection";
import CtaSection from "../Shared/CtaSection";
import { LOCATION_CITIES } from "../LocationLandingV2/locationPagesData";
import { CITY_SERVICES, locationSlug } from "../LocationLandingV2/locationLinks";

const OFFICES = { ahmedabad: "Main office", jamnagar: "Office" };

const FAQS = [
  { q: "Where are Codelix's offices?", a: "Codelix has two offices in Gujarat: the main office in Vejalpur, Ahmedabad, and one at Mehulnagar in Jamnagar." },
  { q: "Do you visit clients in other cities?", a: "Yes. For Surat, Rajkot, Morbi and Vadodara we travel for the first process study and for go-live, and work over video calls in between. Gandhinagar is close enough to meet in person." },
  { q: "Do you work with clients outside Gujarat?", a: "Yes. Codelix works with clients across India and abroad. Calls, demos and handover are done online, with a working demo every two weeks." },
];

/* /locations: one card per city, linking to its four service pages. */
export default function LocationsV2() {
  return (
    <div className="v2">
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
                  <em>Cities We Serve</em>
                </nav>
                <div className="v2-hero-top sv2-hero-reveal">
                  <span className="v2-hero-status"><i /> Offices in Ahmedabad and Jamnagar</span>
                </div>
                <h1 className="sd2-hero-title">
                  <span className="line"><span>Software development</span></span>{" "}
                  <span className="line"><span className="v2-hero-accent">across Gujarat.</span></span>
                </h1>
                <p className="sd2-hero-sub sv2-hero-reveal">
                  Codelix is a software development company in Ahmedabad working with businesses in seven cities of Gujarat. Pick yours to see what we build for the industries there.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="v2-section" id="cities">
          <p className="v2-label is-in">Cities We Serve</p>
          <h2 className="v2-heading is-in">Find your city.</h2>
          <div className="loc-grid">
            {Object.values(LOCATION_CITIES).map((city) => (
              <article className="loc-card" key={city.key}>
                <div className="loc-top">
                  <h3><MapPin size={18} strokeWidth={1.7} aria-hidden="true" /> {city.name}</h3>
                  {OFFICES[city.key] && <span className="loc-office">{OFFICES[city.key]}</span>}
                </div>
                <p>{city.industries.map((i) => i.name.replace(/ \(.*\)$/, "")).join(" · ")}</p>
                <ul>
                  {Object.entries(CITY_SERVICES).map(([key, s]) => (
                    <li key={key}>
                      <Link to={`/${locationSlug(key, city.key)}`}>
                        {s.label}<span className="loc-sr"> in {city.name}</span> <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <article className="loc-card loc-card--else">
              <h3>Somewhere else?</h3>
              <p>We work with clients across India and abroad over video calls, with a working demo every two weeks.</p>
              <Link className="v2-btn v2-btn--filled" to="/contact"><span>Talk to us</span><i className="v2-btn-arrow">→</i></Link>
            </article>
          </div>
        </section>

        <FaqSection faqs={FAQS} className="v2-section--void" heading="Working with us from your city." />

        <CtaSection>
          <p className="v2-label">Start Here</p>
          <h2 className="v2-cta-headline">Tell us what you need built.</h2>
          <p className="v2-cta-body">A 30-minute call, then a written scope and a fixed price, usually within 48 hours.</p>
          <div className="v2-cta-actions">
            <Link className="v2-btn" to="/contact">Book a consultation →</Link>
          </div>
        </CtaSection>
      </main>

      <FooterV2 />
    </div>
  );
}
