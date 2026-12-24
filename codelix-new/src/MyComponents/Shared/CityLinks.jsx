import { Link, useLocation } from "react-router-dom";
import { MapPin } from "lucide-react";
import { CITY_NAMES, CITY_SERVICES, locationSlug } from "../LocationLandingV2/locationLinks";
import "./CityLinks.css";

/* "This service in your city": the row on a main service page that links to
   its city pages. Renders nothing on a page without any. */
export default function CityLinks() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "");
  const key = Object.keys(CITY_SERVICES).find((k) => CITY_SERVICES[k].path === path);
  if (!key) return null;
  const { label } = CITY_SERVICES[key];

  return (
    <section className="v2-section city-links" id="cities">
      <p className="v2-label is-in">Cities We Serve</p>
      <h2 className="v2-heading is-in">{label} in your city.</h2>
      <ul>
        {Object.entries(CITY_NAMES).map(([city, name]) => (
          <li key={city}>
            <Link to={`/${locationSlug(key, city)}`}><MapPin size={14} strokeWidth={1.8} aria-hidden="true" /> {label} in {name}</Link>
          </li>
        ))}
        <li><Link to="/locations">All cities →</Link></li>
      </ul>
    </section>
  );
}
