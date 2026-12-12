/* node scripts/text-test.mjs — names inside sentences (src/lib/text.js) */
import assert from "node:assert/strict";
import { inlineName, withArticle, capitalize } from "../src/lib/text.js";

const cases = {
  "ERP & CRM Development": "ERP & CRM development",
  "AI Agent Development": "AI agent development",
  "Generative AI Solutions": "generative AI solutions",
  "B2B SaaS": "B2B SaaS",
  "SaaS Product Development": "SaaS product development",
  "API Development & Integration": "API development & integration",
  "UX Research & Design Systems": "UX research & design systems",
  "E-Commerce": "e-commerce",
  "AI & Data": "AI & data",
  "FinTech": "FinTech",
  "Travel & Hospitality": "travel & hospitality",
  "Workflow Automation": "workflow automation",
};
for (const [from, to] of Object.entries(cases)) assert.equal(inlineName(from), to, from);

const articles = {
  AI: "an", ERP: "an", "ERP & CRM development": "an", API: "an", iOS: "an", Android: "an", Angular: "an",
  "e-commerce": "an", MERN: "a", SaaS: "a", "UI/UX": "a", QA: "a", PHP: "a", React: "a", "React Native": "a",
  Laravel: "a", "Node.js": "a", DevOps: "a", "Full-Stack": "a", Flutter: "a", Java: "a", Python: "a",
  "B2B SaaS": "a", "workflow automation": "a", "UX research": "a",
};
for (const [word, art] of Object.entries(articles)) assert.equal(withArticle(word), `${art} ${word}`, word);
assert.equal(capitalize(withArticle("AI")), "An AI");
console.log("text-test: all passed");
