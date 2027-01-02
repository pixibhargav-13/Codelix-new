import { Link } from "react-router-dom";
import { productBySlug } from "../ProductsV2/productsData";

/* Modulerse is the only product shown, so its card fills the row: the product
   on the left, an example order passing through its modules on the right. */
const ORDER = [
  { module: "Sales", text: "250 pieces ordered", state: "Done" },
  { module: "Inventory", text: "180 in stock, 70 to make", state: "Done" },
  { module: "Production", text: "70 pieces being made", state: "Now" },
  { module: "Quality Control", text: "Checked before they leave", state: "Next" },
  { module: "Finance & Accounts", text: "GST invoice made from the order", state: "Next" },
];

export default function ModulerseCard() {
  const p = productBySlug("modulerse");
  return (
    <Link to={`/products/${p.slug}`} className="v2-product-card" style={{ "--accent": p.accent }}>
      <div className="v2-product-card-main">
        <span className="v2-product-card-logo"><img src={p.logo} alt="" /></span>
        <span className="v2-product-card-badge">{p.badge}</span>
        <h3 className="v2-product-card-name">{p.name}</h3>
        <p className="v2-product-card-tagline">{p.tagline}</p>
        <div className="v2-product-card-stats">
          {p.stats.map((s) => (
            <span key={s.label}><b>{s.value}</b>{s.label}</span>
          ))}
        </div>
        <span className="v2-product-card-cta">Explore {p.name} <i>→</i></span>
      </div>
      <div className="v2-product-flow">
        <p className="v2-product-flow-title">One order, entered once <span>Example</span></p>
        <ol>
          {ORDER.map(({ module, text, state }) => {
            const { icon: Icon } = p.modules.find((m) => m.title === module);
            return (
              <li key={module} className={`is-${state.toLowerCase()}`}>
                <span className="v2-product-flow-icon"><Icon size={18} strokeWidth={1.75} aria-hidden="true" /></span>
                <span className="v2-product-flow-text"><b>{module}</b>{text}</span>
                <span className="v2-product-flow-state">{state}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </Link>
  );
}
