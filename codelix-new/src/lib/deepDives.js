/* Question-and-answer sections, keyed by page path, rendered by
   Shared/DeepDive.jsx. Each one answers a question that Search Console
   (Jul–Oct 2026) shows people asking on the way to that page, and gives the
   page something no other page on the site has: the service pages shared one
   template, and the core service pages had no search impressions of their
   own. Plan: codelixitsolutions.com-audit/2026-11-01-search-console/
   PAGE-CONTENT-PLAN.md.

   Only facts that are already published elsewhere on the site (our price
   bands, timelines, case studies) or that carry a source checked on
   1 November 2026. Anything time-sensitive says "as of" and names the
   source, so it can be re-checked. */
import { BASE_ESTIMATES, COST_FAMILIES, HIRE_HOURLY, HIRE_MONTHLY } from "./pricingBands.js";
import { HIRE_ROLES } from "../MyComponents/HireDevelopersV2/hireDevelopersData";
import { HIRE_DEEP_DIVES } from "./hireDeepDives";

const SITE_BLOG = "/blog/";
const CHECKED = "as of 1 November 2026";

const band = (family, i) => BASE_ESTIMATES[family][i].replace(" - ", "–");

const hire = (slug) => {
  const role = HIRE_ROLES.find((r) => r.slug === slug);
  return { label: role.title, href: `/hire-developers/${slug}` };
};

const CWV_STATS = [
  { value: "2.5s", label: "Largest Contentful Paint (LCP)", body: "How fast the main content appears. Good is 2.5 seconds or less." },
  { value: "200ms", label: "Interaction to Next Paint (INP)", body: "How fast the page responds to a tap or click. Good is 200 milliseconds or less." },
  { value: "0.1", label: "Cumulative Layout Shift (CLS)", body: "How much the layout jumps while loading. Good is 0.1 or less." },
];
const CWV_SOURCE = { label: `web.dev, Web Vitals (${CHECKED})`, href: "https://web.dev/articles/vitals" };
const E_INVOICE_SOURCE = { label: "Notification 10/2023-Central Tax, GST Council", href: "https://gstcouncil.gov.in/sites/default/files/2024-05/10ct_eng.pdf" };

/* price cards for one family of the published bands */
const priceCards = (key, labels) => BASE_ESTIMATES[key].map((value, i) => ({ value, ...labels[i] }));

/* every band from the price table, in the order the calculator lists them */
const bandRows = COST_FAMILIES.map((f) => [f.label, ...BASE_ESTIMATES[f.key]]);

export const DEEP_DIVES = {
  /* ───────── core service pages ───────── */
  "/services/web-development": [
    {
      id: "web-examples",
      label: "Real Projects",
      question: "What kind of websites and web apps has Codelix built?",
      answer: "Client portals, HR systems, service websites and online stores. These four show what was wrong, what we built and what changed after launch.",
      points: [
        { title: "A client portal for a brass factory", body: "Ishita Industries' customers now raise orders from their own login and follow every line to dispatch. The portal took 185 orders in its first four months.", links: [{ label: "Read the case study", href: "/case-study/ishita-industries-client-portal-erp" }] },
        { title: "An HR benefits portal for 500 staff", body: "Emailed receipts became online claims with one-click approvals. Reimbursement went from 12 days to under 3.", links: [{ label: "Read the case study", href: "/case-study/hr-portal-case-study" }] },
        { title: "A freight website for 12 countries", body: "Mobile pages went from 8+ seconds to under 2, and a quote form that asks for cargo and route lifted enquiries 45%.", links: [{ label: "Read the case study", href: "/case-study/freight-shipping-case-study" }] },
        { title: "A store for rare books", body: "Search now finds \"Tolkien\" without the full name, and pages load fast. Checkout completion rose 28%.", links: [{ label: "Read the case study", href: "/case-study/book-collections-case-study" }] },
      ],
    },
    {
      id: "web-cost",
      label: "Cost & Stack",
      question: "How much does web development cost, and which stack should you use?",
      cards: priceCards("Web", [
        { label: "Business website", body: "5–15 pages with a CMS, contact forms and basic SEO." },
        { label: "Custom site or web app", body: "Custom design, logins, integrations and an admin panel." },
        { label: "Large portal or platform", body: "Many roles, workflows and third-party systems." },
      ]),
      answer: "A business website of 5–15 pages costs $1,500–$5,000, a custom site or web app with logins and integrations $5,000–$10,000, and a large portal $10,000–$25,000. We build marketing sites in Next.js or WordPress, admin-heavy business apps in Laravel, and real-time apps and APIs in Node.js, and recommend one after hearing what the application spends its time doing.",
      table: {
        highlight: 2,
        cols: ["What you need", "Usually built with", "Typical timeline"],
        rows: [
          ["Business website with a CMS", "Next.js or WordPress", "3–6 weeks"],
          ["Admin-heavy web app (portals, booking, ERP-style)", "Laravel with React or Vue", "6–12 weeks"],
          ["Real-time app or API for web and mobile", "Node.js (NestJS or Express) with React", "6–12 weeks"],
          ["Large platform with many roles and integrations", "Chosen per module", "Phased over several months"],
        ],
      },
      more: [
        { label: "Website development cost in India", href: `${SITE_BLOG}website-development-cost-in-india` },
        { label: "Laravel vs Node.js", href: `${SITE_BLOG}laravel-vs-node-js-for-business-web-apps` },
      ],
    },
    {
      id: "web-speed",
      label: "Speed",
      question: "How fast should a business website be?",
      answer: "Google ranks sites on how they work on a phone, and publishes three Core Web Vitals targets for page experience. We build to those targets from the first sprint, because retrofitting speed into a finished site costs more than designing for it.",
      stats: CWV_STATS,
      source: CWV_SOURCE,
    },
  ],
  "/services/application-development": [
    {
      id: "app-examples",
      label: "Real Projects",
      question: "What kind of mobile apps has Codelix built?",
      answer: "Apps for schools, housing societies, car dealers and construction teams. These four show the job each app does and what changed.",
      points: [
        { title: "A school app parents open", body: "Timetables, homework and one-tap attendance for 1,200 students, in Flutter. 85% of parents were on it within a month.", links: [{ label: "Read the case study", href: "/case-study/school-management-case-study" }] },
        { title: "One app for 15 housing societies", body: "Repair tickets, dues and QR visitor passes for 4,000+ flats. Average repair time fell from 12 days to 3.", links: [{ label: "Read the case study", href: "/case-study/smart-society-management-case-study" }] },
        { title: "A used-car marketplace", body: "Guided listings, chat and test-drive booking with SMS reminders, in React Native. No-shows fell 60%.", links: [{ label: "Read the case study", href: "/case-study/car-marketplace-case-study" }] },
        { title: "Attendance for a construction firm", body: "Site staff at Hi-Tech Construction in Rajkot punch in with a selfie, GPS and face match. It feeds payroll in the same ERP.", links: [{ label: "Read the case study", href: "/case-study/hitech-construction-erp" }] },
      ],
    },
    {
      id: "app-cost",
      label: "Cost & Approach",
      question: "How much does a mobile app cost, and should it be cross-platform?",
      cards: priceCards("App", [
        { label: "MVP app", body: "Android and iOS, sign-up, one core feature and an admin panel." },
        { label: "Full-featured app", body: "Payments, notifications, chat or maps, plus its backend." },
        { label: "Multi-sided platform", body: "Customer, partner and admin apps with real-time features." },
      ]),
      answer: "An MVP for Android and iOS costs $5,000–$15,000, a full app with payments, notifications and its backend $15,000–$35,000, and a multi-sided platform above $35,000. Most business apps are built once in Flutter or React Native and released to both stores; separate native apps make sense only for heavy device or graphics work.",
      table: {
        highlight: 2,
        cols: ["Approach", "Best for", "Cost"],
        rows: [
          ["Flutter", "New apps that want the same polished UI on every phone", "One codebase for both stores"],
          ["React Native", "Teams already using React or JavaScript", "One codebase, shares logic with a React website"],
          ["Native (Kotlin and Swift)", "Heavy device features, AR, complex graphics", "Two codebases, noticeably more"],
        ],
      },
      more: [
        { label: "App development cost in India", href: `${SITE_BLOG}app-development-cost-in-india` },
        { label: "Flutter vs React Native", href: `${SITE_BLOG}flutter-vs-react-native` },
        hire("flutter"),
        hire("react-native"),
      ],
    },
    {
      id: "app-stores",
      label: "App Stores",
      question: "What do Apple and Google charge to publish an app?",
      answer: `${CHECKED[0].toUpperCase()}${CHECKED.slice(1)}, the Apple Developer Program costs $99 a year and Google Play charges a one-time US$25 registration fee. Google also requires new apps and updates to target a recent Android version, which from 31 August 2026 is Android 16 (API level 36), so plan for regular updates even when nothing else changes.`,
      more: [
        { label: "Apple Developer Program", href: "https://developer.apple.com/programs/" },
        { label: "Google Play registration fee", href: "https://support.google.com/googleplay/android-developer/answer/6112435" },
        { label: "Google Play target API requirement", href: "https://support.google.com/googleplay/android-developer/answer/11926878" },
      ],
    },
  ],
  "/services/custom-software-development": [
    {
      id: "custom-what",
      label: "What We Build",
      question: "What custom software do businesses ask us to build?",
      answer: "Mostly systems that replace spreadsheets and disconnected tools: ERP and CRM, HR and payroll, internal operations tools and customer portals. A focused system costs $10,000–$25,000, a multi-module platform $25,000–$60,000, and a company-wide system above $60,000, with a fixed written quote before work starts.",
      points: [
        { title: "ERP and CRM", body: "Inventory, sales, purchase, production and accounts in one system, with Tally sync and GST e-invoicing.", links: [{ label: "ERP case study", href: "/case-study/erp-case-study" }, { label: "Modulerse, our custom ERP", href: "/products/modulerse" }] },
        { title: "HR and payroll", body: "Attendance, leave, payroll runs and employee self-service.", links: [{ label: "HR portal case study", href: "/case-study/hr-portal-case-study" }, { label: "Payroll case study", href: "/case-study/payroll-case-study" }] },
        { title: "Operations tools", body: "Internal dashboards and workflows built around how your team already works.", links: [{ label: "Business operations case study", href: "/case-study/smart-business-case-study" }] },
        { title: "Customer and partner portals", body: "Ordering, tracking and self-service for the people outside your company." },
      ],
      more: [
        { label: "Custom software development cost in India", href: `${SITE_BLOG}custom-software-development-cost-in-india` },
        { label: "Custom vs off-the-shelf software", href: `${SITE_BLOG}custom-software-vs-off-the-shelf-software` },
        { label: "Cost calculator", href: "/software-development-cost-calculator" },
      ],
    },
  ],
  "/services/ai-development": [
    {
      id: "ai-what",
      label: "AI In Practice",
      question: "What can an AI development company build for your business?",
      answer: "The AI work that pays off for most businesses is narrow and measurable: a chatbot that answers from your own documents, automation that reads invoices or emails and enters the data, and AI features inside software you already use. A first chatbot or a few automated workflows costs $5,000–$15,000; AI connected to your CRM, ERP or product $15,000–$40,000.",
      points: [
        { title: "Chatbots on your own data", body: "Answers drawn from your documents, product catalogue or policies, on your website or WhatsApp, with a hand-off to a person.", links: [{ label: "AI chatbot cost in India", href: `${SITE_BLOG}ai-chatbot-cost-in-india` }] },
        { title: "Document and email automation", body: "Reading invoices, orders and forms, extracting the fields, and entering them into your systems for review." },
        { title: "AI agents", body: "Software that takes multi-step actions across your tools with approval steps.", links: [{ label: "AI agent development services", href: "/services/ai-agent-development" }] },
        { title: "AI features in your product", body: "Search, summaries, recommendations or drafting built into an existing app.", links: [{ label: "Generative AI solutions", href: "/services/generative-ai-solutions" }] },
      ],
    },
  ],

  /* ───────── additional service pages ───────── */
  "/services/crm-development": [
    {
      id: "crm-choice",
      label: "Build or Buy",
      question: "Should you buy a CRM or have one built?",
      answer: `Buy one if your sales process is standard and the per-user price suits you. Have one built when your stages, pricing or approvals don't fit a ready-made product, or when sales has to work closely with your other systems. A focused custom system, such as a sales CRM, costs ${BASE_ESTIMATES.Enterprise[0].replace(" - ", "–")}, with a fixed written quote before work starts.`,
      table: {
        highlight: 2,
        cols: ["Question", "Ready-made CRM", "Custom CRM"],
        rows: [
          ["How do you pay?", "Usually per user, every month", "Once to build, then hosting and maintenance"],
          ["Does it fit your process?", "You adapt to its stages and fields", "It follows yours"],
          ["How soon can you start?", "Within days", "After design and build"],
          ["Best for", "Standard sales teams", "Unusual pricing, approvals or integrations"],
        ],
      },
      more: [
        { label: "CRM for small business in India", href: `${SITE_BLOG}crm-for-small-business-in-india` },
        { label: "Custom vs off-the-shelf software", href: `${SITE_BLOG}custom-software-vs-off-the-shelf-software` },
        { label: "Modulerse, our custom ERP", href: "/products/modulerse" },
      ],
    },
  ],
  "/services/ai-agent-development": [
    {
      id: "agent-what",
      label: "AI Agents, Explained",
      question: "What do AI agent development services include?",
      answer: "AI agent development means building software that uses a language model to decide on and carry out a sequence of steps across your tools: reading an email, looking up the order, drafting a reply and updating the CRM. Unlike a chatbot, it acts. Business agents work best on repetitive, rule-heavy tasks, with a person approving anything that spends money or contacts a customer.",
      points: [
        { title: "Sales", body: "Qualifying inbound leads, enriching records and drafting follow-ups for a rep to send." },
        { title: "Support", body: "Answering from your knowledge base, checking order status and escalating with a summary." },
        { title: "Finance", body: "Matching invoices to purchase orders and flagging mismatches for review." },
        { title: "Operations", body: "Turning emails and forms into tasks, updates and reports across your systems." },
      ],
    },
    {
      id: "agent-skills",
      label: "Skills & Guardrails",
      question: "What skills and guardrails does a production AI agent need?",
      answer: "An agent is only as useful as the tools (skills) it can call and as safe as the limits around them. We build each skill as a small, tested function with its own permissions, log every action, and put approval steps and spending limits in front of anything irreversible. For enterprises, that also means role-based access, audit logs and keeping data in the region you choose.",
      table: {
        highlight: 1,
        cols: ["Part", "What we build"],
        rows: [
          ["Skills (tools)", "Functions the agent can call: search the CRM, create a ticket, read a PDF, send a draft"],
          ["Guardrails", "Approval steps, allowed actions per role, spending and rate limits"],
          ["Monitoring", "A log of every step, model costs per task, alerts on failures"],
          ["Evaluation", "A test set of real tasks, re-run before each change goes live"],
        ],
      },
      more: [{ label: "AI chatbot cost in India", href: `${SITE_BLOG}ai-chatbot-cost-in-india` }],
    },
    {
      id: "agent-cost",
      label: "What It Costs",
      question: "How much does an AI agent cost in India?",
      answer: `An agent connected to your CRM, ERP or product usually costs ${band("AI", 1)}. A chatbot or a few automated workflows start at ${band("AI", 0)}. The AI model's usage is a separate monthly cost, which we estimate from your real volumes before building.`,
      cards: priceCards("AI", [
        { label: "Chatbot or simple workflows", body: "A chatbot on your documents, or a few automated tasks." },
        { label: "Connected AI agent", body: "One agent linked to your CRM, ERP or product." },
        { label: "Several AI workflows", body: "Custom data, testing and monitoring included." },
      ]),
    },
    {
      id: "agent-proof",
      label: "Already Built",
      question: "Where has Codelix put AI to work?",
      answer: "In software that people use for daily work, on small and clear jobs.",
      points: [
        { title: "Bills filled in by AI", body: "Hi-Tech Construction in Rajkot uses it across purchases, project quantities and accounts, so nobody types the bills by hand.", links: [{ label: "Read the case study", href: "/case-study/hitech-construction-erp" }] },
        { title: "A spoken task, assigned", body: "In Audytee, our software for CA firms, you say the task. AI creates it, assigns it and sets the deadline.", links: [{ label: "See Audytee", href: "/products/audytee" }] },
        { title: "Tax notices, summarised", body: "Audytee collects GST and income tax notices, sums up each one and suggests a reply for the CA to check.", links: [{ label: "Audytee AI features", href: "/products/audytee" }] },
      ],
    },
    {
      id: "agent-choose",
      label: "Before You Choose",
      question: "How do you choose an AI agent development company in India?",
      answer: "Ask for proof on your own work, not a polished demo. These four questions show whether a company can build an agent you can trust. Ask us the same ones.",
      points: [
        { title: "Will you test it on our past cases?", body: "The agent's answers should be compared with what your team really did." },
        { title: "What needs our approval?", body: "Sending, paying and deleting should always wait for a person." },
        { title: "Can we see every step it took?", body: "You need a record of what it read, decided and did." },
        { title: "What will it cost each month?", body: "Ask for an estimate based on your own volume, and a spending limit." },
      ],
    },
  ],
  "/services/business-intelligence-solutions": [
    {
      id: "bi-results",
      label: "Real Results",
      question: "What changes when reports build themselves?",
      answer: "Your team stops collecting numbers and starts using them. These results come from systems we built for clients, with the reports inside.",
      stats: [
        { value: "15 min", label: "For month-end reports", body: "It took 2 days before, for a company with 200+ employees on payroll." },
        { value: "1 day", label: "To match the monthly accounts", body: "It took a manufacturer 4 days before." },
        { value: "40+", label: "Reports ready to open", body: "At the same manufacturer, three people used to build weekly reports by hand." },
      ],
      more: [
        { label: "Payroll case study", href: "/case-study/payroll-case-study" },
        { label: "Manufacturing ERP case study", href: "/case-study/erp-case-study" },
      ],
    },
    {
      id: "bi-choice",
      label: "Which One To Choose",
      question: "Excel, Power BI or a custom dashboard?",
      answer: "Stay with Excel if one person makes one report. Choose Power BI when several managers need the same numbers. Choose a custom dashboard when your customers will use it too, or when it must sit inside your own software.",
      table: {
        highlight: 2,
        cols: ["Question", "Excel reports", "Power BI", "Custom dashboard"],
        rows: [
          ["Who updates it?", "A person, each time", "It refreshes on a schedule", "It refreshes on a schedule"],
          ["What do you pay to use it?", "Your Office licence", "Pro is ₹1,165 per user a month, paid yearly, plus GST", "Hosting and maintenance"],
          ["Best for", "One person, one report", "Managers inside your company", "Customers, or your own software"],
        ],
      },
      source: { label: "Microsoft, Power BI pricing for India (as of 26 December 2026)", href: "https://www.microsoft.com/en-in/power-platform/products/power-bi/pricing" },
    },
    {
      id: "bi-cost",
      label: "What It Costs",
      question: "How much do business intelligence services cost in India?",
      answer: `A first dashboard from one or two data sources costs ${band("Data", 0)}. The price goes up with the number of sources, departments and reports. You get a fixed written quote before work starts.`,
      cards: priceCards("Data", [
        { label: "One dashboard", body: "Power BI or custom, from one or two data sources." },
        { label: "Several departments", body: "Their data cleaned and combined, with a dashboard for each." },
        { label: "Whole company", body: "A data warehouse, forecasts and company-wide reports." },
      ]),
    },
  ],
  "/services/performance-optimization": [
    {
      id: "perf-targets",
      label: "The Targets",
      question: "What should performance optimization achieve?",
      answer: "For websites, success is measured against Google's Core Web Vitals, judged on real phones rather than a fast office laptop. For enterprise software, it is response times on the slowest, most-used screens and reports, under the load your busiest day brings. Either way, we measure first, fix the biggest causes, and measure again.",
      stats: CWV_STATS,
      source: CWV_SOURCE,
    },
    {
      id: "perf-audit",
      label: "The Audit",
      question: "What does a performance audit cover?",
      answer: "An audit finds where the time goes before anything is changed, so the fixes are the ones that move the numbers.",
      points: [
        { title: "Front end", body: "Render-blocking CSS and scripts, image sizes and formats, fonts, and layout shifts." },
        { title: "Back end", body: "Slow database queries, missing indexes, N+1 queries and caching." },
        { title: "Infrastructure", body: "Server size, CDN, compression and cache headers." },
        { title: "Large applications", body: "Load tests on the busiest workflows and reports, with a before-and-after for each fix." },
      ],
    },
  ],
  "/services/workflow-automation": [
    {
      id: "auto-tools",
      label: "Choosing a Tool",
      question: "n8n, Zapier, Make or custom code: which should you automate with?",
      answer: "Use Zapier or Make when the apps you use already have connectors and the volume is modest. Use n8n when you want to self-host so data stays on your own server, or need code steps. Use custom code when volume is high, the logic is complex, or a system has no connector at all, such as Tally or an older ERP.",
      table: {
        highlight: 1,
        cols: ["Tool", "Best for", "Watch out for"],
        rows: [
          ["Zapier", "Quick automations between popular SaaS apps", "Costs grow with the number of tasks run"],
          ["Make", "Visual multi-step scenarios with branching", "Complex scenarios get hard to maintain"],
          ["n8n", "Self-hosting, data control, code steps", "Someone has to host and update it"],
          ["Custom code", "High volume, complex rules, systems without connectors", "Higher upfront cost"],
        ],
      },
    },
    {
      id: "auto-examples",
      label: "Examples",
      question: "Which business processes are worth automating first?",
      answer: "Start with work that is frequent, rule-based and currently done by copying data between tools.",
      points: [
        { title: "Invoice to payment reminder", body: "Overdue invoices trigger WhatsApp or email reminders on a schedule.", links: [{ label: "WhatsApp payment reminders guide", href: `${SITE_BLOG}whatsapp-payment-reminders-for-invoices` }] },
        { title: "Lead to CRM", body: "Website and ad leads land in the CRM, assigned and followed up automatically." },
        { title: "Order to ERP", body: "Online orders create sales orders and invoices without re-typing." },
        { title: "Monday report", body: "The weekly report builds itself from live data and arrives by email." },
      ],
    },
  ],
  "/services/dedicated-development-teams": [
    {
      id: "team-shapes",
      label: "Team Shapes",
      question: "What does a dedicated development team in India look like?",
      answer: `A dedicated development team works only on your product, in your tools and stand-ups, and is billed monthly, from ${HIRE_HOURLY} per developer (about ${HIRE_MONTHLY} full-time). It can be a single developer joining your team, a small pod, or a full squad that owns a product, and it can grow or shrink as the roadmap changes.`,
      table: {
        highlight: 2,
        cols: ["Shape", "Who is in it", "Best for"],
        rows: [
          ["One developer", "A developer in your stack, reporting to your lead", "Clearing a backlog alongside your own team"],
          ["Pod", "Two or three developers with part-time QA", "A feature stream or a second product"],
          ["Full squad", "Project lead, developers, QA and a designer", "Owning a product end to end"],
        ],
      },
      more: [
        { label: "In-house vs outsourcing", href: `${SITE_BLOG}in-house-vs-outsourcing-software-development` },
        { label: "Hire developers by technology", href: "/hire-developers" },
      ],
    },
  ],
  "/services/generative-ai-solutions": [
    {
      id: "genai-uses",
      label: "Use Cases",
      question: "What can generative AI do for a business?",
      answer: "Generative AI is most useful where people spend time reading, writing or searching: answering questions from your documents, drafting replies and descriptions, and pulling data out of unstructured files. The common pattern is retrieval-augmented generation (RAG): the model answers from your own content, with sources, instead of from memory.",
      points: [
        { title: "Answers from your documents", body: "Search and Q&A over manuals, policies and past tickets, with links to the source." },
        { title: "Drafting", body: "Product descriptions, email replies and reports drafted for a person to review." },
        { title: "Extraction", body: "Fields pulled from invoices, contracts and forms into structured data." },
        { title: "Data privacy", body: "Personal data handled in line with India's DPDP Rules, with clear retention and access controls.", links: [{ label: "DPDP compliance guide", href: `${SITE_BLOG}dpdp-act-compliance-for-small-business` }] },
      ],
    },
  ],
  "/services/legacy-system-modernization": [
    {
      id: "legacy-choice",
      label: "The Decision",
      question: "Should you rewrite, refactor or replatform a legacy system?",
      answer: "Refactor when the system works and the code is sound but dated. Replatform when the code is fine but the hosting, framework version or database is the problem. Rewrite only when the system no longer matches how the business works. Whichever you choose, move in phases so the old system keeps running until the new one is proven.",
      table: {
        highlight: 2,
        cols: ["Approach", "When it fits", "Risk"],
        rows: [
          ["Refactor", "Working system, maintainable code, outdated parts", "Low"],
          ["Replatform", "Unsupported framework, PHP version or server", "Medium"],
          ["Rewrite", "The software no longer fits the business", "Highest; phase it"],
        ],
      },
      more: [{ label: "Laravel support policy: bug fixes 18 months, security fixes 2 years per release", href: "https://laravel.com/docs/master/releases" }],
    },
  ],
  "/services/api-development-integration": [
    {
      id: "api-india",
      label: "Common Integrations",
      question: "Which integrations do Indian businesses ask for most?",
      answer: "Most requests connect the tools that run money and orders: accounting, tax, payments, messaging and shipping. Each integration we build logs every run, retries failures and alerts someone when a third-party service is down.",
      points: [
        { title: "Tally", body: "Vouchers, ledgers and stock synced from your website, ERP or app through Tally's XML/ODBC interface." },
        { title: "GST e-invoicing", body: "B2B invoices registered through a GST Suvidha Provider API, for businesses above the ₹5 crore threshold." },
        { title: "WhatsApp Business", body: "Order updates, reminders and support conversations through the WhatsApp Business Platform." },
        { title: "Payments and shipping", body: "Razorpay, PayU or Stripe for payments; courier and Shiprocket APIs for labels and tracking." },
      ],
    },
  ],
  "/services/security-maintenance": [
    {
      id: "sec-answer",
      label: "Fix & Maintain",
      question: "My website has bugs and security issues. Which company can fix and maintain it?",
      answer: "We take over existing websites and applications, including ones we didn't build. The first step is an audit of the code, plugins, server and backups; then we fix what is urgent and put the site on a monthly maintenance plan, which starts at $500–$1,500 a month.",
      points: [
        { title: "Week one", body: "Access handover, full backup, security scan, and a list of what is broken or out of date." },
        { title: "Urgent fixes", body: "Patching vulnerabilities, removing malware, and fixing the bugs that block customers." },
        { title: "Every month", body: "Updates, uptime and security monitoring, tested backups and small changes." },
        { title: "Personal data", body: "Access controls and breach logging in line with India's DPDP Rules.", links: [{ label: "DPDP compliance guide", href: `${SITE_BLOG}dpdp-act-compliance-for-small-business` }] },
      ],
    },
  ],
  "/services/predictive-analytics": [
    {
      id: "pred-data",
      label: "Getting Started",
      question: "What data do you need for demand forecasting?",
      answer: "Usually less than people expect: two or more years of sales or dispatch history by product and date, plus anything that explains the spikes, such as promotions, seasons or price changes. Most manufacturers and distributors already have this in Tally, an ERP or spreadsheets; the work is cleaning it and joining it up.",
      points: [
        { title: "History", body: "Sales or dispatch by product, location and date; the longer the better." },
        { title: "Drivers", body: "Promotions, price changes, festivals and seasons that move demand." },
        { title: "Constraints", body: "Lead times, minimum order quantities and capacity." },
        { title: "Output", body: "A forecast per product per week or month, with how confident the model is.", links: [{ label: "Data engineering", href: "/services/data-engineering" }] },
      ],
    },
  ],

  /* ───────── industries ───────── */
  "/industries/manufacturing": [
    {
      id: "mfg-what",
      label: "What We Build",
      question: "What manufacturing software do we develop?",
      answer: "Software that connects the shop floor to the office: production planning, inventory and batch tracking, quality checks and dispatch with GST paperwork, in one system instead of spreadsheets. We build it on Modulerse, our own custom ERP, for manufacturing, brass, ceramic and textile units, with APIs to pull data from machines and existing tools.",
      points: [
        { title: "Production planning", body: "Bills of materials, job work, work orders and capacity across lines and shifts.", links: [{ label: "Modulerse ERP", href: "/products/modulerse" }] },
        { title: "Inventory and batches", body: "Raw material, work-in-progress and finished goods by batch and location." },
        { title: "Quality and grading", body: "Inspections, rejections and grades recorded at each stage." },
        { title: "Dispatch and GST", body: "E-invoices and e-way bills generated with each dispatch, for businesses above the ₹5 crore e-invoicing threshold." },
        { title: "Machine and system APIs", body: "Data pulled from machines, weighbridges, Tally and other software through APIs instead of manual entry.", links: [{ label: "API development", href: "/services/api-development-integration" }] },
      ],
      more: [
        { label: "ERP for the ceramic industry", href: `${SITE_BLOG}erp-for-ceramic-industry` },
        { label: "When to move from Tally to ERP", href: `${SITE_BLOG}when-to-move-from-tally-to-erp` },
      ],
    },
  ],
  "/industries/food-beverages": [
    {
      id: "fnb-what",
      label: "What We Build",
      question: "What software do food and beverage businesses need?",
      answer: "Most food and beverage businesses need three things to work together: tracking stock by batch and expiry date, selling direct to consumers online, and taking orders from distributors and retailers. We build these as one connected system, so a sale online or a distributor order updates the same stock.",
      points: [
        { title: "Batch and expiry tracking", body: "Stock by batch, manufacturing and expiry date, with first-expiry-first-out dispatch." },
        { title: "D2C online store", body: "A fast mobile store with UPI and COD.", links: [{ label: "Makhana store case study", href: "/case-study/makhana-store-case-study" }] },
        { title: "Distributor ordering", body: "Price lists per distributor, order apps for field sales, and outstanding tracking." },
      ],
    },
  ],
  "/industries/fintech": [
    {
      id: "fin-what",
      label: "What We Build",
      question: "What does fintech software need from day one?",
      answer: "Fintech software has to be secure and auditable before it is clever: verified onboarding, payment flows that reconcile, a record of who changed what, and personal data handled to India's DPDP Rules. We design those in from the first sprint rather than adding them before an audit.",
      points: [
        { title: "Onboarding and KYC", body: "Document capture and verification steps with a clear status for each customer." },
        { title: "Payments that reconcile", body: "Gateway integration with server-side confirmation and daily settlement matching." },
        { title: "Audit trails", body: "Every change to money or customer data logged with who, what and when." },
        { title: "Practice software", body: "Our own Audytee is practice management software for CA firms.", links: [{ label: "Audytee", href: "/products/audytee" }] },
      ],
    },
  ],

  "/industries/education": [
    {
      id: "edu-what",
      label: "What We Build",
      question: "What software do schools and education businesses need?",
      answer: "Schools usually need one system for the daily admin (admissions, attendance, fees, timetables and report cards) and a mobile app that keeps parents informed. Course businesses need a website that sells and delivers courses. Because most of the data is about children, consent and access control matter from the first screen.",
      points: [
        { title: "School management app", body: "Attendance, homework, fees, notices and results for staff, parents and students in one app.", links: [{ label: "School management case study", href: "/case-study/school-management-case-study" }] },
        { title: "Online course platforms", body: "Course catalogue, enrolment, payments and lesson delivery.", links: [{ label: "EdTech website case study", href: "/case-study/edtech-case-study" }] },
        { title: "Fees and payments", body: "Fee schedules, UPI and card payments, receipts and reminders for overdue fees." },
        { title: "Children's data", body: "India's DPDP Act requires verifiable consent from a parent or guardian before processing a child's personal data, so it is built into sign-up.", links: [{ label: "DPDP compliance guide", href: `${SITE_BLOG}dpdp-act-compliance-for-small-business` }] },
      ],
    },
  ],
  "/industries/e-commerce": [
    {
      id: "ecomind-what",
      label: "What We Build",
      question: "What does an online brand need beyond a storefront?",
      answer: "The store is the part customers see. Behind it, a growing brand needs stock that stays in sync with the warehouse and marketplaces, GST invoices for every order, shipping and returns that don't run on spreadsheets, and pages fast enough on a mid-range phone that people actually buy.",
      points: [
        { title: "Storefront", body: "Shopify, WooCommerce or a custom store, built mobile-first.", links: [{ label: "NextGen fashion store", href: "/case-study/nextgen-case-study" }, { label: "Book collections store", href: "/case-study/book-collections-case-study" }] },
        { title: "Inventory and orders", body: "One source of truth across the store, warehouse and marketplaces, so nothing oversells." },
        { title: "Payments and GST", body: "UPI, cards and COD, with a GST invoice generated for every order." },
        { title: "D2C food and FMCG", body: "Batch-aware stock and a fast checkout for packaged food brands.", links: [{ label: "Makhana store case study", href: "/case-study/makhana-store-case-study" }] },
      ],
      more: [{ label: "E-commerce website development cost in India", href: `${SITE_BLOG}e-commerce-website-development-cost-in-india` }],
    },
  ],
  "/industries/real-estate-construction": [
    {
      id: "rec-what",
      label: "What We Build",
      question: "What software do contractors, builders and housing societies use?",
      answer: "Contractors and builders need to track tenders, projects, purchases and equipment across sites from one place, usually from a phone at the site. Housing societies need a simple app for maintenance bills, complaints and notices. We build both: Modulerse, our custom ERP, for the first, and custom apps for the second.",
      points: [
        { title: "Construction ERP", body: "Tenders, projects, tasks, procurement and equipment in one system, with a mobile app for site teams.", links: [{ label: "Modulerse ERP", href: "/products/modulerse" }] },
        { title: "Site-to-office reporting", body: "Daily progress, material use and labour recorded at the site and visible in the office the same day." },
        { title: "Society management", body: "Maintenance billing, complaints, visitor entry and notices for residential communities.", links: [{ label: "Society management case study", href: "/case-study/smart-society-management-case-study" }] },
        { title: "Approvals and audit", body: "Purchase and payment approvals with a record of who approved what, and when." },
      ],
    },
  ],
  "/industries/healthcare": [
    {
      id: "hc-what",
      label: "What It Needs",
      question: "What does healthcare software need to get right?",
      answer: "Healthcare software holds some of the most sensitive personal data there is, so the order of priorities is fixed: who can see each record, a log of every access, and data stored where it should be, then the features. In India that is the DPDP Act; if you serve patients in the US, HIPAA rules on protected health information also apply.",
      points: [
        { title: "Appointments and records", body: "Booking, reminders and patient records, with each role seeing only what it needs." },
        { title: "Access logs", body: "Every view and change to a patient record logged with who, what and when." },
        { title: "Consent", body: "Clear consent at sign-up and a way for patients to see, correct or delete their data.", links: [{ label: "DPDP compliance guide", href: `${SITE_BLOG}dpdp-act-compliance-for-small-business` }] },
        { title: "Secure hosting", body: "Encrypted storage, backups and data kept in the region you choose.", links: [{ label: "Security & maintenance", href: "/services/security-maintenance" }] },
      ],
    },
  ],
  "/industries/startups": [
    {
      id: "st-what",
      label: "Building an MVP",
      question: "What should a startup build first, and what does it cost?",
      answer: "The first version should do one job well enough that people pay for it, and nothing else. On our published pricing, an MVP mobile app for Android and iOS costs $5,000–$15,000, and a SaaS MVP with sign-up, one core workflow and subscriptions usually takes 8–12 weeks. Everything that isn't needed to prove the idea waits for version two.",
      points: [
        { title: "Scope one workflow", body: "The single thing customers will pay for, with sign-up and payments; the rest goes on a later list." },
        { title: "Charge from day one", body: "Billing live at launch, so you learn whether people pay, not just whether they sign up.", links: [{ label: "SaaS product development", href: "/services/saas-product-development" }] },
        { title: "Plan the next team", body: "Start with a fixed-price MVP, then move to a dedicated team as the backlog grows.", links: [{ label: "Dedicated teams", href: "/services/dedicated-development-teams" }] },
      ],
      more: [
        { label: "App development cost in India", href: `${SITE_BLOG}app-development-cost-in-india` },
        { label: "Cost calculator", href: "/software-development-cost-calculator" },
      ],
    },
  ],
  "/industries/b2b-saas": [
    {
      id: "saas-what",
      label: "What We Build",
      question: "What do B2B SaaS companies ask us to build?",
      answer: "Two kinds of work: the product itself (multi-tenant architecture, roles, subscription billing and the features customers pay for) and the internal systems that run the company as it grows, such as billing reconciliation, onboarding and support escalation, which usually start in spreadsheets.",
      points: [
        { title: "Product features", body: "New modules, integrations and dashboards built by a team that works in your repository.", links: [{ label: "SaaS product development", href: "/services/saas-product-development" }] },
        { title: "Billing and subscriptions", body: "Plans, trials, upgrades and invoices through Razorpay or Stripe." },
        { title: "Internal operations", body: "Billing reconciliation, onboarding and escalation moved out of spreadsheets.", links: [{ label: "Business operations case study", href: "/case-study/smart-business-case-study" }] },
        { title: "AI features", body: "Search, summaries and assistants inside the product.", links: [{ label: "Generative AI solutions", href: "/services/generative-ai-solutions" }] },
      ],
    },
  ],
  "/industries/ai-data": [
    {
      id: "aid-what",
      label: "Where To Start",
      question: "Where should a business start with AI and data?",
      answer: "With the data it already has. Most companies get more from a clean dashboard of today's numbers, or a chatbot that answers from their own documents, than from a complex model. Once the data is reliable, forecasting and AI agents become worth building.",
      points: [
        { title: "Reliable data first", body: "Pipelines that pull from Tally, ERP, CRM and spreadsheets into one place.", links: [{ label: "Data engineering", href: "/services/data-engineering" }] },
        { title: "Dashboards", body: "The numbers each team checks, refreshed automatically.", links: [{ label: "Data analytics & BI", href: "/services/data-analytics" }] },
        { title: "Chatbots on your documents", body: "Answers from your own content, with sources.", links: [{ label: "AI chatbot cost in India", href: `${SITE_BLOG}ai-chatbot-cost-in-india` }] },
        { title: "Forecasting and agents", body: "Demand forecasts and AI agents once the basics are in place.", links: [{ label: "Predictive analytics", href: "/services/predictive-analytics" }, { label: "AI agents", href: "/services/ai-agent-development" }] },
      ],
    },
  ],
  "/industries/travel-hospitality": [
    {
      id: "th-what",
      label: "What It Needs",
      question: "What software do travel and hospitality businesses need?",
      answer: "Mostly a booking system that never double-books: live availability, payments that confirm instantly, and confirmations by email and WhatsApp. Behind it sits the part guests don't see, which covers inventory across channels, cancellations and refunds, and reports that show occupancy and revenue by day.",
      points: [
        { title: "Booking engine", body: "Live availability, pricing rules and instant confirmation on your own website." },
        { title: "Payments and refunds", body: "UPI, cards and international payments, with cancellations and partial refunds handled in the system." },
        { title: "Guest messages", body: "Confirmations, reminders and updates by email and WhatsApp." },
        { title: "Reports", body: "Occupancy, revenue and booking sources by day, without exporting spreadsheets.", links: [{ label: "Data analytics & BI", href: "/services/data-analytics" }] },
      ],
    },
  ],

  /* ───────── contact ───────── */
  "/contact": [
    {
      id: "visit",
      label: "Visit Or Call",
      question: "Where is the Codelix office, and when can you reach us?",
      answer: "Codelix IT Solutions Pvt Ltd has its headquarters at A-1308, PNTC, Times Of India Press Road, Vejalpur, Ahmedabad, Gujarat 380015, and an office at A-9, Bhakti Yog, Mehulnagar Telephone Ex., Jamnagar, Gujarat 361006. We work Monday to Saturday, 10:00 to 19:00 IST. Call or email in those hours, or send the form any time; we reply within one business day and send a written proposal within 48 hours of the first call.",
      points: [
        { title: "Ahmedabad (HQ)", body: "A-1308, PNTC, Times Of India Press Road, Vejalpur, Ahmedabad, Gujarat 380015." },
        { title: "Jamnagar", body: "A-9, Bhakti Yog, Mehulnagar Telephone Ex., Jamnagar, Gujarat 361006." },
        { title: "Hours", body: "Monday to Saturday, 10:00–19:00 IST. That overlaps the UK and European morning and the Gulf working day; US teams get a fixed call slot." },
        { title: "Phone and email", body: "+91 99982 63282 · sales@codelixitsolutions.com", links: [{ label: "Call", href: "tel:+919998263282" }, { label: "Email", href: "mailto:sales@codelixitsolutions.com" }] },
        { title: "What you'll get", body: "A reply within one business day, an NDA before details if you want one, and a free written proposal with scope, price and timeline." },
      ],
    },
  ],

  /* ───────── technologies hub ───────── */
  "/technologies": [
    {
      id: "tech-hire",
      /* each card ends in a row of hire links: shown as chips, three cards a row */
      chips: true,
      label: "By Technology",
      question: "Which technology do we use for what?",
      answer: "We pick the stack per project: what the product needs to do, who will maintain it, and what it has to connect to. Each technology below links to the developers you can hire for it.",
      points: [
        { title: "Web front end", body: "React and Next.js for most web apps and fast marketing sites; Angular and Vue where a team already uses them.", links: [hire("react"), hire("nextjs"), hire("angular"), hire("vuejs")] },
        { title: "Back end and APIs", body: "Laravel for admin-heavy business apps, Node.js for real-time apps and APIs, Python for data and AI, Java for large enterprise systems.", links: [hire("laravel"), hire("nodejs"), hire("python"), hire("java"), hire("php")] },
        { title: "Full stack", body: "One team across front end and back end, in MERN or React with Laravel or Node.", links: [hire("full-stack"), hire("mern")] },
        { title: "Mobile", body: "Flutter or React Native for one codebase on Android and iOS; Kotlin and Swift for native work.", links: [hire("flutter"), hire("react-native"), hire("android"), hire("ios")] },
        { title: "E-commerce and CMS", body: "Shopify for stores that need to launch fast; WordPress for content-led sites.", links: [hire("shopify"), hire("wordpress")] },
        { title: "AI, cloud, QA and design", body: "LLM, agent and chatbot work; AWS and CI/CD; manual and automated testing; UI/UX design.", links: [hire("ai"), hire("devops"), hire("qa"), hire("ui-ux-designers")] },
      ],
      more: [
        { label: "Flutter vs React Native", href: `${SITE_BLOG}flutter-vs-react-native` },
        { label: "Laravel vs Node.js", href: `${SITE_BLOG}laravel-vs-node-js-for-business-web-apps` },
      ],
    },
  ],

  /* ───────── pricing and calculator ───────── */
  "/pricing": [
    {
      id: "price-bands",
      label: "All Price Ranges",
      question: "How much does software development cost in India?",
      answer: "On our published pricing, a business website costs $1,500–$5,000, a mobile app MVP $5,000–$15,000, a focused ERP, CRM or custom system $10,000–$25,000, and a first AI or automation project $5,000–$15,000. Larger versions of each move into the higher bands below. Maintenance starts at $500–$1,500 a month.",
      table: { cols: ["Project type", "Simple", "Standard", "Complex"], rows: bandRows },
      more: [
        { label: "Website cost guide", href: `${SITE_BLOG}website-development-cost-in-india` },
        { label: "App cost guide", href: `${SITE_BLOG}app-development-cost-in-india` },
        { label: "E-commerce cost guide", href: `${SITE_BLOG}e-commerce-website-development-cost-in-india` },
        { label: "ERP cost guide", href: `${SITE_BLOG}erp-software-development-cost-in-india` },
        { label: "Custom software cost guide", href: `${SITE_BLOG}custom-software-development-cost-in-india` },
        { label: "AI chatbot cost guide", href: `${SITE_BLOG}ai-chatbot-cost-in-india` },
      ],
    },
    {
      id: "price-drivers",
      label: "What Changes the Price",
      question: "What decides where your project lands in the range?",
      answer: "Six things: how many screens and workflows there are, how many systems it connects to, how many kinds of users it has, how much old data has to move, how fast it has to be ready, and how much security and reliability it needs. A written scope pins all six down before a fixed quote.",
      more: [{ label: "Dedicated development teams", href: "/services/dedicated-development-teams" }],
    },
  ],
  "/software-development-cost-calculator": [
    {
      id: "calc-how",
      label: "How It Works",
      question: "How does this cost calculator work out a range?",
      answer: "It maps the type and size of your project onto the same price bands we publish on our pricing page and quote from, so the range is what similar projects have actually cost us to deliver. It is a starting point, not a quote: integrations, data migration, deadlines and third-party fees are confirmed on a scoping call.",
      table: {
        highlight: 2,
        cols: ["Example", "Size", "Range"],
        rows: [
          ["A 10-page business website with a CMS", "Simple website", BASE_ESTIMATES.Web[0]],
          ["An MVP app for Android and iOS", "Simple mobile app", BASE_ESTIMATES.App[0]],
          ["Sales, purchase, inventory and accounts in one system", "Standard ERP", BASE_ESTIMATES.Enterprise[1]],
        ],
      },
      points: [
        { title: "Not included", body: "Third-party fees (app store accounts, hosting, payment gateway charges, paid APIs) and content such as photos and copy." },
        { title: "Next step", body: "A free scoping call, then a written quote with scope, price and timeline." },
      ],
    },
  ],
  /* hire pages in striking distance: see hireDeepDives.js */
  ...HIRE_DEEP_DIVES,
};
