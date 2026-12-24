import { BASE_ESTIMATES, HIRE_HOURLY, HIRE_MONTHLY } from "../lib/pricingBands.js";

const [web, app, enterprise, support] = ["Web", "App", "Enterprise", "Support"]
  .map((k) => BASE_ESTIMATES[k][0].replace(" - ", "–"));

/* What buyers ask first, on the home page (first five) and /faq (all).
   Each answer names Codelix and stands alone, so an AI search tool can quote
   it without the question. Facts only: prices come from pricingBands.js,
   timelines from the service pages. */
export const BUYER_FAQS = [
  { category: "General", q: "What does Codelix IT Solutions do?", a: "Codelix IT Solutions is a software company in Ahmedabad, India. It builds custom software, mobile apps, websites and AI automation, and has served 75+ clients." },
  { category: "Pricing & Billing", q: "How much does it cost to build software with Codelix?", a: `At Codelix, a business website costs ${web}, a first mobile app ${app}, and focused custom software ${enterprise}. You get the exact price in a free written proposal.` },
  { category: "Our Process", q: "How long does a software project take?", a: "At Codelix, a business website usually takes 3–6 weeks, a mobile app 4–12 weeks, and custom software 4–14 weeks." },
  { category: "General", q: "Do you work with clients outside Ahmedabad?", a: "Yes. Codelix has offices in Ahmedabad and Jamnagar, and works with clients across India and abroad." },
  { category: "General", q: "Do you support the software after launch?", a: `Yes. Every Codelix project includes a support window after launch. Monthly maintenance plans start at ${support.replace(" / mo", " a month")}.` },
  { category: "General", q: "Do you build ERP software?", a: "Yes. Codelix builds ERP through its own product, Modulerse. It is set up around your business, works with Tally and typically goes live in 4 to 12 weeks." },
  { category: "Pricing & Billing", q: "How much does it cost to hire a dedicated developer?", a: `Dedicated developers from Codelix start from ${HIRE_HOURLY}, about ${HIRE_MONTHLY} full-time. You interview the developer before you decide.` },
];
