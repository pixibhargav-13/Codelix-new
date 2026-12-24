/* The published price bands — the same figures as the budget options of the
   original contact form. Kept in one place so /pricing and the cost
   calculator can never show different numbers for the same project. Index
   0/1/2 matches COMPLEXITY. */
export const BASE_ESTIMATES = {
  Web: ["$1,500 - $5,000", "$5,000 - $10,000", "$10,000 - $25,000"],
  App: ["$5,000 - $15,000", "$15,000 - $35,000", "Above $35,000"],
  UI: ["$2,000 - $5,000", "$5,000 - $12,000", "$12,000 - $25,000"],
  Enterprise: ["$10,000 - $25,000", "$25,000 - $60,000", "Above $60,000"],
  AI: ["$5,000 - $15,000", "$15,000 - $40,000", "Above $40,000"],
  Data: ["$4,000 - $10,000", "$10,000 - $25,000", "Above $25,000"],
  Support: ["$500 - $1,500 / mo", "$1,500 - $4,000 / mo", "Custom Retainer"],
};

/* Rupees for Indian buyers, shown under a dollar band: "$1,500 - $5,000" ->
   "About ₹1.4 lakh - ₹4.6 lakh". Anything that isn't a price band gives "".
   shortcut: a fixed rate (22 Dec 2026: 92.39), update it when the rupee has
   moved more than about 5%. */
export const INR_PER_USD = 92;
const rupees = (usdAmount) => {
  const n = usdAmount * INR_PER_USD;
  if (n < 100000) return `₹${(Math.round(n / 1000) * 1000).toLocaleString("en-IN")}`;
  return `₹${Number((n / 100000).toFixed(n < 1000000 ? 1 : 0))} lakh`;
};
export const inrBand = (band) =>
  /^(Above )?\$[\d,]+( - \$[\d,]+)?( \/ mo)?$/.test(band)
    ? (band.startsWith("Above") ? band : `About ${band}`).replace(/\$([\d,]+)/g, (_, n) => rupees(Number(n.replace(/,/g, ""))))
    : "";

/* Dedicated developers: the published starting rate (owner, 12 Dec 2026,
   "from $20 per hour", the way Bacancy shows it). Every hire page, the hire
   hub, the dedicated-teams estimate, /pricing and the schema read it from
   here, so changing the number here changes it everywhere. */
export const HIRE_RATE = { hourly: 20, hoursPerMonth: 160, currency: "USD" };
const usd = (n) => `$${n.toLocaleString("en-US")}`;
export const HIRE_HOURLY = `${usd(HIRE_RATE.hourly)}/hour`; // "$20/hour"
export const HIRE_MONTHLY = `${usd(HIRE_RATE.hourly * HIRE_RATE.hoursPerMonth)}/month`; // "$3,200/month"
/* schema.org price for a Service node: from $20 per hour */
export const HIRE_OFFER = {
  "@type": "Offer",
  priceCurrency: HIRE_RATE.currency,
  priceSpecification: { "@type": "UnitPriceSpecification", price: HIRE_RATE.hourly, priceCurrency: HIRE_RATE.currency, unitText: "HOUR", description: "Starting rate for a dedicated developer" },
};

export const COMPLEXITY = [
  "Simple (MVP / Foundation)",
  "Standard (Core product / Redesign)",
  "Complex (Scale / Enterprise)",
];

/* The calculator's project types: each band with a plain-language name,
   what a project at each size usually looks like, and the service page and
   contact-form service it belongs to. */
export const COST_FAMILIES = [
  {
    key: "Web", label: "Website or web app", service: "Web Development", path: "/services/web-development",
    sizes: [
      "A business website of 5–15 pages with a contact form, CMS and basic SEO.",
      "A custom-designed site or web app with logins, integrations and an admin panel.",
      "A large portal or web platform with many roles, workflows and third-party systems.",
    ],
  },
  {
    key: "App", label: "Mobile app", service: "Application Development", path: "/services/application-development",
    sizes: [
      "An MVP app for Android and iOS with sign-up, a core feature and an admin panel.",
      "A full app with payments, notifications, chat or maps, plus its backend.",
      "A multi-sided app (customers, partners, admins) with real-time features at scale.",
    ],
  },
  {
    key: "Enterprise", label: "CRM or custom software", service: "Custom Software Development", path: "/services/custom-software-development",
    sizes: [
      "One or two modules, such as inventory or a sales CRM, replacing spreadsheets.",
      "A multi-module system — sales, purchase, inventory, accounts — with roles and reports.",
      "A company-wide system with production, multiple branches, integrations and GST e-invoicing.",
    ],
  },
  {
    key: "AI", label: "AI or automation", service: "AI & Automation Solutions", path: "/services/ai-development",
    sizes: [
      "A chatbot on your documents or a few automated workflows.",
      "An AI agent or AI feature connected to your CRM, ERP or product.",
      "Several AI workflows with custom data pipelines, evaluation and monitoring.",
    ],
  },
  {
    key: "Data", label: "Dashboards & analytics", service: "Data Analytics & Business Intelligence", path: "/services/data-analytics",
    sizes: [
      "A Power BI or custom dashboard from one or two data sources.",
      "Dashboards for several departments with a cleaned, combined data model.",
      "A data warehouse with pipelines, forecasting and company-wide reporting.",
    ],
  },
  {
    key: "UI", label: "UI/UX design only", service: "UI/UX & Product Design", path: "/services/ui-ux-design",
    sizes: [
      "Design for a website or a small app — key screens and a style guide.",
      "Full product design with user research, prototypes and a component library.",
      "A complete design system and redesign across a large product.",
    ],
  },
  {
    key: "Support", label: "Maintenance & support", service: "Support & Managed Services", path: "/services/support-managed-services",
    sizes: [
      "Updates, monitoring, backups and small fixes for one website or app.",
      "Regular feature work and support for a business-critical application.",
      "A dedicated team or retainer covering several systems.",
    ],
  },
];
