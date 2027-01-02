/* Search titles for posts whose headline is too long for a results page.
   Google shows about 60 characters, and fitTitle() can only drop the brand
   suffix, not shorten the headline itself, so these lost their endings to an
   ellipsis. The on-page H1 keeps the full headline; only <title> changes.
   Keyed by slug because some of these posts live in Supabase, not in the
   repo. A post with no entry falls back to fitTitle(). */
const BLOG_SEO_TITLES = {
  "website-maintenance-cost-in-india": "Website Maintenance Cost in India (2027): Monthly & Yearly",
  "ai-chatbot-cost-in-india": "AI Chatbot Cost in India (2027): WhatsApp & Custom Prices",
  "flutter-vs-react-native": "Flutter vs React Native (2027): Which Is Better for Your App?",
  "website-development-cost-in-india": "Website Development Cost in India (2027): ₹ Price Guide",
  "app-development-cost-in-india": "App Development Cost in India (2027): ₹ Price Guide",
  "custom-software-development-cost-in-india": "Custom Software Development Cost in India (2027 Prices)",
  "in-house-vs-outsourcing-software-development": "In-House vs Outsourcing Software Development: 2027 Costs",
  "laravel-vs-node-js-for-business-web-apps": "Laravel vs Node.js (and JavaScript): Which to Choose in 2027",
  "custom-software-vs-off-the-shelf-software": "Custom Software vs Off-the-Shelf: Buy or Build? (2027)",
  "whatsapp-payment-reminders-for-invoices": "WhatsApp Payment Reminders: Message Samples, Cost & Setup",
  "building-scalable-web-applications-with-modern-frameworks": "Best Web Frameworks for Scalable Applications (2027)",
  "optimizing-user-experience-through-better-uiux-design": "UI/UX Optimization: Find and Fix What Loses Customers",
  "saas-vs-on-premise-whats-best-for-your-business": "SaaS vs On-Premise: Benefits, 5-Year Cost & How to Choose",
  "when-to-move-from-tally-to-erp": "Tally to ERP: When to Move, Cost and Steps (2027)",
  "why-digital-presence-matters-more-than-ever-in-2025": "Digital Presence for Small Business: What to Fix First",
  "rule-14b-gst-registration-for-ecommerce-sellers": "Rule 14B GST Registration: Who Qualifies & How to Apply",
  /* the <title> repeated the H1 word for word
     (Semrush "H1 and title tags have duplicate content", 8 Dec 2026) */
  "e-commerce-website-development-cost-in-india": "E-commerce Website Cost in India (2027): Build & Running Fees",
  "progressive-web-apps-pwas-as-the-new-standard": "PWA vs Native App: When a Progressive Web App Wins",
  "e-invoicing-for-reverse-charge-january-2027": "Reverse Charge E-Invoicing from 1 Jan 2027: Who Must Comply",
  "erp-software-development-cost-in-india": "ERP Software Cost in India (2027): Per User vs Custom",
  "erp-for-ceramic-industry": "Ceramic ERP Software for Tile Manufacturers: 2027 Guide",
  "erp-for-construction-company": "ERP for Construction Company: Features, Cost & Example",
  "society-management-software-how-to-choose": "Society Management & Billing Software: How to Choose (2027)",
  "payroll-software-for-small-business": "Payroll Software for Small Business: 2027 Prices in India",
  "mastering-wordpress-advanced-cms-techniques": "WordPress for Business: Speed, Security & Cost (2027)",
  "erp-for-textile-industry": "Textile ERP Software in India: Features, Cost, GST",
  "erp-for-manufacturing-company": "Manufacturing ERP Software in India: Cost and Features",
  "how-e-commerce-platforms-boost-retail-transformation": "Best E-Commerce Platform in India for Small Business",
  "the-future-of-mobile-app-development-trends-and-insights": "Mobile App Development Trends 2027: Dates and Costs",
  "how-end-to-end-web-development-delivers-better-results": "End-to-End Web Development: What's Included and Cost",
  "top-5-reasons-to-choose-laravel-for-faster-web-app-development": "Why Choose Laravel? 5 Reasons, Limits and Cost in India",
  "design-system-component-based-uis-efficiency-at-scale": "How to Build a Design System for a B2B Website",
};

const CASE_STUDY_SEO_TITLES = {
  "book-collections-case-study": "E-Commerce Platform for a Book Store: Case Study | Codelix",
  "erp-case-study": "Custom ERP for Industrial & Financial Workflows | Codelix",
  "smart-society-management-case-study": "Society Management App: Case Study | Codelix",
  /* frozen at their pre-Nov-2026 values (except four retitled on 18 Nov 2026
     to name the service and the brand): the visible titles became outcome
     headlines ("…cut reconciliation from 4 days to 1…"), and search titles
     shouldn't move with them */
  "car-marketplace-case-study": "Used-Car Marketplace App Development: Case Study | Codelix",
  "edtech-case-study": "Modern EdTech Website for Online Courses | Codelix",
  "elegant-creative-agency-case-study": "Elegant Creative Agency Website – UI/UX Design | Codelix",
  "freight-shipping-case-study": "Freight & Shipping Web Platform: Case Study | Codelix",
  "hr-portal-case-study": "HR Benefits Portal Development: Case Study | Codelix",
  "makhana-store-case-study": "Makhana E-Commerce Store Development: Case Study | Codelix",
  "modern-creative-agency-case-study": "Modern Website UI/UX Design for a Creative Agency | Codelix",
  "nextgen-case-study": "NextGen – Modern Fashion E-Commerce Website | Codelix",
  "payroll-case-study": "Custom Payroll Management System – Web & Mobile | Codelix",
  "school-management-case-study": "Modern School Management Mobile Application | Codelix",
  "smart-business-case-study": "Smart Business Operations System - Custom Software | Codelix",
};

export const blogSeoTitleFor = (slug) => BLOG_SEO_TITLES[slug];
export const caseStudySeoTitleFor = (slug) => CASE_STUDY_SEO_TITLES[slug];
