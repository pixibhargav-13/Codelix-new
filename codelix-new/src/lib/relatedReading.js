/* The links between a hub page and the pages that support it: the cost
   guides and comparisons that answer a buyer's next question, and the
   service, product or hiring page that turns the answer into a project.
   Without them each service page stood alone — the ERP service didn't link
   to the ERP cost guide or to 4bitx, the mobile app service didn't link to
   the app cost guide, and the hiring hub and the dedicated-team service
   never linked to each other. Keyed by the page's path; RelatedReading
   renders the entry for the current page, if there is one. Every target is
   a live page — check before adding one. */
export const POST = {
  erpCost: { label: "ERP software development cost in India", path: "/blog/erp-software-development-cost-in-india", body: "Setup price ranges, yearly AMC and the hidden costs to plan for." },
  tally: { label: "When to move from Tally to ERP", path: "/blog/when-to-move-from-tally-to-erp", body: "The signs your business has outgrown Tally and spreadsheets." },
  customCost: { label: "Custom software development cost in India", path: "/blog/custom-software-development-cost-in-india", body: "Price ranges by project size, and fixed price vs a dedicated team." },
  customVsOts: { label: "Custom vs off-the-shelf software", path: "/blog/custom-software-vs-off-the-shelf-software", body: "When to buy a product and when building your own pays off." },
  inHouse: { label: "In-house vs outsourcing software development", path: "/blog/in-house-vs-outsourcing-software-development", body: "Cost, control and risk of each, and how to outsource well." },
  appCost: { label: "App development cost in India", path: "/blog/app-development-cost-in-india", body: "What an MVP, a full app and a complex platform cost to build." },
  flutterRn: { label: "Flutter vs React Native", path: "/blog/flutter-vs-react-native", body: "Which cross-platform framework fits your app and your team." },
  webCost: { label: "Website development cost in India", path: "/blog/website-development-cost-in-india", body: "Price ranges for business sites, custom web apps and portals." },
  laravelNode: { label: "Laravel vs Node.js for business web apps", path: "/blog/laravel-vs-node-js-for-business-web-apps", body: "Which backend suits an admin-heavy app and which a real-time one." },
  ecomCost: { label: "E-commerce website development cost in India", path: "/blog/e-commerce-website-development-cost-in-india", body: "Shopify vs WooCommerce vs custom, and the running costs." },
  chatbotCost: { label: "AI chatbot cost in India", path: "/blog/ai-chatbot-cost-in-india", body: "WhatsApp AI add-ons vs a custom build, and the model and message charges." },
  dpdp: { label: "DPDP Act compliance for small business", path: "/blog/dpdp-act-compliance-for-small-business", body: "What the Rules require, what it costs and what to fix first." },
  ceramicErp: { label: "ERP for the ceramic industry", path: "/blog/erp-for-ceramic-industry", body: "Features, options, prices and timelines for tile and sanitaryware makers." },
  /* posts that had 2–5 links in from other pages (audit, 18 Nov 2026) */
  constructionErp: { label: "ERP for construction companies", path: "/blog/erp-for-construction-company", body: "What it must track, GST and RERA rules, options and costs." },
  textileErp: { label: "ERP for the textile industry", path: "/blog/erp-for-textile-industry", body: "Lot and job-work tracking, GST job-work rules, options and costs." },
  caPms: { label: "Practice management software for CA firms", path: "/blog/practice-management-software-for-ca-firms", body: "ICAI's free PMS, Turia, Audytee or custom, with prices and checks." },
  societySoftware: { label: "How to choose society management software", path: "/blog/society-management-software-how-to-choose", body: "Ready-made app vs custom, costs and GST on maintenance." },
  eInvoiceRcm: { label: "E-invoicing for reverse charge purchases", path: "/blog/e-invoicing-for-reverse-charge-january-2027", body: "What changes in January 2027, who it hits and what to set up." },
  rule14b: { label: "Rule 14B GST registration for online sellers", path: "/blog/rule-14b-gst-registration-for-ecommerce-sellers", body: "Registering in a new state through a marketplace warehouse." },
  chooseAhmedabad: { label: "How to choose a software company in Ahmedabad", path: "/blog/choose-a-software-development-company-in-ahmedabad", body: "Cost, timelines, what to ask and the contract terms that protect you." },
  timeline: { label: "How long custom software takes", path: "/blog/custom-software-development-timeline", body: "What each stage of a custom software project takes." },
  waReminders: { label: "WhatsApp payment reminders for invoices", path: "/blog/whatsapp-payment-reminders-for-invoices", body: "Costs, rules and how to automate them from Tally, Zoho or an ERP." },
  saasOnPrem: { label: "SaaS vs on-premise software", path: "/blog/saas-vs-on-premise-whats-best-for-your-business", body: "Cost, control, data and growth compared." },
  pwa: { label: "Progressive web apps vs native apps", path: "/blog/progressive-web-apps-pwas-as-the-new-standard", body: "What a PWA can and can't do, and when it beats a native app." },
  appTrends: { label: "Mobile app development trends", path: "/blog/the-future-of-mobile-app-development-trends-and-insights", body: "The trends that change how business apps get built, and the ones to ignore." },
  uxConversions: { label: "How better UI/UX design improves conversions", path: "/blog/optimizing-user-experience-through-better-uiux-design", body: "The design fixes that most often lift enquiries and sign-ups." },
  designSystems: { label: "Design systems and component-based UIs", path: "/blog/design-system-component-based-uis-efficiency-at-scale", body: "When a design system is worth building, and what goes in it." },
  aiForBusiness: { label: "AI for business: where it pays off", path: "/blog/ai-powered-solutions-transforming-modern-businesses", body: "Where AI is already useful for small and mid-size companies." },
  ecomPlatforms: { label: "Choosing an e-commerce platform in India", path: "/blog/how-e-commerce-platforms-boost-retail-transformation", body: "Shopify, WooCommerce or a custom store, and the mistakes that cost sales." },
  endToEnd: { label: "End-to-end web development", path: "/blog/how-end-to-end-web-development-delivers-better-results", body: "Why one accountable team usually beats several vendors." },
  digitalPresence: { label: "Why digital presence matters", path: "/blog/why-digital-presence-matters-more-than-ever-in-2025", body: "What a useful online presence includes and what it costs to keep up." },
  wordpressAdvanced: { label: "Advanced WordPress", path: "/blog/mastering-wordpress-advanced-cms-techniques", body: "Custom post types, speed and security, and when to go headless." },
  /* near-orphans in the 5 Dec 2026 audit (3 or fewer pages linked in) */
  bsuid: { label: "WhatsApp usernames for business (BSUID)", path: "/blog/whatsapp-usernames-for-business-bsuid", body: "The new customer ID and what to change in your CRM, ERP or chatbot." },
  /* ERP, GST and CRM spokes the hubs didn't link (audit, 10 Dec 2026) */
  manufacturingErp: { label: "ERP for a manufacturing company", path: "/blog/erp-for-manufacturing-company", body: "How to choose an ERP for a manufacturing company." },
  brassErp: { label: "ERP for the brass industry", path: "/blog/erp-for-brass-industry", body: "A guide for brass parts makers in Jamnagar." },
  gstChecklist: { label: "GST-compliant ERP checklist", path: "/blog/gst-compliant-erp-checklist", body: "Eight things to check in your ERP before the 2027 GST changes." },
  crmSmb: { label: "CRM for small business in India", path: "/blog/crm-for-small-business-in-india", body: "How a small business in India chooses a CRM." },
  b2bPortal: { label: "B2B ordering portal for manufacturers", path: "/blog/b2b-ordering-portal-for-manufacturers", body: "Buy, add on or build an ordering portal for your customers." },
  inventorySmb: { label: "Inventory software for small business", path: "/blog/inventory-management-software-for-small-business", body: "Choosing inventory software for a small business." },
  webMaintenance: { label: "Website maintenance cost in India", path: "/blog/website-maintenance-cost-in-india", body: "What website maintenance costs, and what it covers." },
  laravelReasons: { label: "5 reasons to choose Laravel", path: "/blog/top-5-reasons-to-choose-laravel-for-faster-web-app-development", body: "Why Laravel speeds up PHP web apps, and when another framework fits better." },
};
const PAGE = {
  erp: { label: "ERP & CRM development", path: "/services/erp-crm-development", body: "Custom ERP and CRM built around how your business runs." },
  /* the page that ranks for "ERP company in Ahmedabad" searches */
  erpAhmedabad: { label: "ERP development company in Ahmedabad", path: "/best-erp-development-company-in-ahmedabad", body: "Our ERP work for businesses in Ahmedabad and Gujarat." },
  customSoftware: { label: "Custom software development", path: "/services/custom-software-development", body: "Internal tools, workflows and platforms built for your process." },
  /* Codelix ERP is the ERP product; /products/4bitx redirects to its
     overview page */
  codelixErp: { label: "Codelix Custom ERP", path: "/products/codelix-erp", body: "Our own ERP, with editions for construction, manufacturing, brass, ceramic and textile." },
  erpBrass: { label: "Codelix ERP for brass", path: "/products/codelix-erp/brass", body: "Our ERP edition for brass forging, casting, plating and export units." },
  erpConstruction: { label: "Codelix ERP for construction", path: "/products/codelix-erp/construction", body: "Our ERP edition for tender contractors and builders." },
  csParmeshwari: { label: "Case study: brass manufacturing ERP", path: "/case-study/parmeshwari-brass-erp", body: "The ERP that runs both factory floors of a Jamnagar brass fittings maker." },
  csHitech: { label: "Case study: construction ERP", path: "/case-study/hitech-construction-erp", body: "Tenders, sites, payroll and accounts for a Rajkot contractor, in one system." },
  erpManufacturing: { label: "Codelix Custom ERP for manufacturing", path: "/products/codelix-erp/manufacturing", body: "Our own manufacturing ERP, with GST e-invoice and e-way bills." },
  manufacturing: { label: "Software for manufacturing", path: "/industries/manufacturing", body: "Production, inventory and dispatch systems for factories." },
  hireHub: { label: "Hire dedicated developers", path: "/hire-developers", body: "Developers by technology, full-time on your product." },
  dedicatedTeams: { label: "Dedicated development teams", path: "/services/dedicated-development-teams", body: "A managed team of developers, design and QA for a long roadmap." },
  hireFlutter: { label: "Hire Flutter developers", path: "/hire-developers/flutter", body: "One codebase for Android and iOS, with store releases." },
  hireReactNative: { label: "Hire React Native developers", path: "/hire-developers/react-native", body: "Cross-platform apps for teams already using React." },
  hireShopify: { label: "Hire Shopify developers", path: "/hire-developers/shopify", body: "Store builds, custom themes, integrations and speed fixes." },
  calculator: { label: "Software development cost calculator", path: "/software-development-cost-calculator", body: "Our published price range for your type and size of project." },
  aiDev: { label: "AI development", path: "/services/ai-development", body: "AI chatbots, LLM features and automation built into your product." },
  aiAgent: { label: "AI agent development", path: "/services/ai-agent-development", body: "Agents that read, decide and act across your tools, with approval steps." },
  ecomIndustry: { label: "Software for e-commerce brands", path: "/industries/e-commerce", body: "Stores, marketplaces and the systems behind them." },
};

/* Guides a hire page points to, by the role's slug: the comparison or cost
   question a buyer of that skill asks next. Roles not listed get the
   outsourcing and custom-software guides. */
export const HIRE_GUIDES = {
  "react-native": [POST.flutterRn, POST.appCost],
  flutter: [POST.flutterRn, POST.appCost],
  android: [POST.appCost, POST.flutterRn],
  ios: [POST.appCost, POST.flutterRn],
  nodejs: [POST.laravelNode, POST.customCost],
  laravel: [POST.laravelNode, POST.laravelReasons, POST.webCost],
  php: [POST.laravelNode, POST.webCost],
  wordpress: [POST.wordpressAdvanced, POST.webCost, POST.inHouse],
  shopify: [POST.ecomCost, POST.inHouse],
  python: [POST.chatbotCost, POST.customCost],
  ai: [POST.chatbotCost, POST.customCost],
  "ui-ux-designers": [POST.uxConversions, POST.designSystems],
};

export const RELATED_READING = {
  "/services/custom-software-development": [POST.customCost, POST.timeline, POST.customVsOts, POST.chooseAhmedabad, POST.saasOnPrem, PAGE.erp, PAGE.calculator],
  "/industries/manufacturing": [PAGE.erpManufacturing, PAGE.erp, POST.tally],
  "/products/codelix-erp": [POST.erpCost, POST.tally, POST.manufacturingErp, POST.constructionErp, POST.brassErp, POST.ceramicErp, POST.textileErp, POST.gstChecklist, PAGE.erp],
  "/products/codelix-erp/construction": [PAGE.csHitech, POST.constructionErp, POST.erpCost, POST.customVsOts, PAGE.erp],
  "/products/codelix-erp/manufacturing": [POST.manufacturingErp, POST.b2bPortal, POST.tally, POST.erpCost, PAGE.manufacturing],
  "/products/codelix-erp/brass": [PAGE.csParmeshwari, POST.brassErp, POST.tally, POST.erpCost, PAGE.manufacturing],
  "/products/codelix-erp/ceramic": [POST.ceramicErp, POST.tally, POST.erpCost, PAGE.manufacturing],
  "/products/codelix-erp/textile": [POST.textileErp, POST.tally, POST.erpCost, PAGE.manufacturing],
  "/services/application-development": [POST.appCost, POST.flutterRn, POST.pwa, POST.appTrends, PAGE.hireFlutter, PAGE.hireReactNative],
  "/hire-developers": [PAGE.dedicatedTeams, POST.inHouse, PAGE.calculator],
  "/services/dedicated-development-teams": [PAGE.hireHub, POST.inHouse, PAGE.calculator],
  "/pricing": [POST.webCost, POST.appCost, POST.ecomCost, POST.erpCost, POST.customCost, POST.chatbotCost],
  "/software-development-cost-calculator": [POST.webCost, POST.appCost, POST.ecomCost, POST.erpCost, POST.customCost],
  "/services/web-development": [POST.webCost, POST.laravelNode, POST.endToEnd, POST.digitalPresence, POST.wordpressAdvanced, POST.pwa, POST.webMaintenance, PAGE.calculator],
  "/services/e-commerce-solutions": [POST.ecomCost, POST.ecomPlatforms, POST.rule14b, POST.wordpressAdvanced, PAGE.hireShopify, PAGE.calculator],
  /* the AI pages had no Related Reading, so the AI chatbot cost guide had no
     link from any money page. Search Console (Oct 2026) showed the AI service
     page and the AI agent page splitting "ai agent development services", so
     agent searches are handed to the agent page from both of the others. */
  "/services/ai-development": [PAGE.aiAgent, POST.chatbotCost, POST.aiForBusiness, PAGE.calculator],
  "/services/generative-ai-solutions": [POST.chatbotCost, PAGE.aiAgent, PAGE.aiDev, PAGE.calculator],
  "/services/ai-agent-development": [POST.chatbotCost, POST.bsuid, PAGE.aiDev, PAGE.calculator],
  "/services/security-maintenance": [POST.dpdp, PAGE.customSoftware],
  /* the e-commerce cost guide ranks 13-20 and had one link in from a money
     page; the ERP service page fell from 25 to 58 with three pages splitting
     its queries, so the industry pages point at the one ERP page */
  "/industries/e-commerce": [POST.ecomCost, POST.ecomPlatforms, POST.rule14b, PAGE.hireShopify],
  "/industries/food-beverages": [POST.ecomCost, PAGE.erp],
  "/industries/fintech": [PAGE.customSoftware, POST.dpdp],
  "/industries/real-estate-construction": [POST.constructionErp, PAGE.erp, PAGE.codelixErp],
  "/services/ui-ux-design": [POST.uxConversions, POST.designSystems, POST.pwa],
  "/services/erp-crm-development": [POST.erpCost, POST.tally, POST.manufacturingErp, POST.brassErp, POST.ceramicErp, POST.constructionErp, POST.textileErp, POST.b2bPortal, POST.crmSmb, POST.inventorySmb, PAGE.codelixErp],
  /* the two ERP case studies link back to their editions */
  "/case-study/parmeshwari-brass-erp": [PAGE.erpBrass, POST.brassErp, PAGE.erp],
  "/case-study/hitech-construction-erp": [PAGE.erpConstruction, POST.constructionErp, PAGE.erp],
  "/services/workflow-automation": [POST.waReminders, POST.bsuid, POST.aiForBusiness],
  "/services/saas-product-development": [POST.saasOnPrem, POST.customCost],
  "/services/cloud-solutions-migration": [POST.saasOnPrem],
  "/products/audytee": [POST.caPms],
  "/products/aanganone": [POST.societySoftware],
  "/products/modulerse": [POST.erpCost, POST.tally, POST.manufacturingErp, POST.constructionErp],
};

/* Hire pages for the technologies a service is built with, taken from each
   role's own `services` list, so every service page links to the matching
   "hire X developers" pages without a hand-kept second list. The roles that
   Search Console shows close to page one come first. */
export const HIRE_PRIORITY = ["react-native", "angular", "nodejs", "python", "full-stack"];
