/* 16 additional service pages, beyond the core services already on the
   main Services page/nav dropdown. Per the brief: build a dedicated page
   for each, structured identically to the 8 core ServiceDetailV2-style
   pages, but surfaced only from the footer (not the nav dropdown or the
   ServicesV2 grid) — see the "More Services" footer row in footerData.js.
   Title/description are used verbatim as given; "covers" is that same
   description broken into its listed items, not invented detail. */

import { HIRE_HOURLY, HIRE_MONTHLY } from "../../lib/pricingBands.js";
import {
  Cloud, CloudCog, Plug, Workflow, Building2, Bot, Sparkles, Server,
  PenTool, Store, CreditCard, RefreshCw, BarChart3, TrendingUp, Database,
  Gauge, ShieldCheck, Users,
  AlertTriangle, Clock, Puzzle,
} from "lucide-react";

/* six pain→fix pairs per service — grounded in that service's own
   description (not a different, invented claim), same "sound familiar"
   pattern and count already used on the 8 core service pages. Icon
   rotates by position rather than being hand-picked per row — decorative,
   not meaningful per problem. */
import { SERVICE_CONTENT } from "./additionalServicesContent.js";
import { SERVICE_DEPTH } from "./additionalServicesDepth.js";

const PAIN_ICONS = [AlertTriangle, Clock, Puzzle];
const pains = (rows) => rows.map((p, i) => ({ ...p, icon: PAIN_ICONS[i % PAIN_ICONS.length] }));

const splitCovers = (description) =>
  description
    .replace(/\.$/, "")
    .split(",")
    .flatMap((part) => part.split(" and "))
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));

/* maps each additional service to the closest of the 7 real project
   categories (each case study's category in the admin panel) so "Related Work" can show
   real, already-shipped projects instead of inventing fake ones — several
   additional services have no close real-project match, so they simply
   render without that section (see AdditionalServiceDetailV2.jsx). */
const RAW = [
  {
    slug: "saas-product-development",
    seoTitle: "SaaS Product Development Company in India | Codelix",
    seoDescription: "SaaS product development: multi-tenant platforms, subscription billing, self-serve onboarding and usage analytics, built to scale from MVP to many users.",
    keywords: "SaaS product development, SaaS development company India, multi-tenant SaaS development, SaaS application development, SaaS MVP development, subscription software development",
    icon: Cloud,
    title: "SaaS Product Development",
    description: "Build scalable SaaS platforms, multi-tenant applications, subscription systems, and cloud-based products.",
    relatedCategory: "Custom Software Development",
    problems: pains([
      { pain: "Our product can't handle more than a handful of tenants.", fix: "We architect multi-tenant systems designed to scale from your first customer to your thousandth." },
      { pain: "Subscription billing is duct-taped together.", fix: "Proper subscription systems built in from the start, not bolted on later." },
      { pain: "We're not sure our infrastructure will hold up.", fix: "Cloud-based products built for the load you'll actually see, not just the demo." },
      { pain: "Every new customer means manual setup work.", fix: "Self-serve onboarding built into the product, not handled by your team one signup at a time." },
      { pain: "You can't tell which features actually get used.", fix: "Usage tracking built into the product from day one, not bolted on after the fact." },
      { pain: "Your roadmap keeps getting derailed by technical debt.", fix: "Architecture decisions made upfront so scaling doesn't mean rebuilding." },
    ]),
  },
  {
    slug: "cloud-solutions-migration",
    seoTitle: "Cloud Migration Services in India: AWS & Azure",
    seoDescription: "Cloud migration and consulting: move legacy apps to AWS or Azure with a phased plan, rollback points and right-sized infrastructure that cuts your cloud bill.",
    keywords: "cloud migration services, cloud solutions, AWS migration, Azure migration, cloud consulting India, legacy to cloud migration, cloud modernization",
    icon: CloudCog,
    title: "Cloud Solutions & Migration",
    description: "Cloud-native application development, cloud migration, infrastructure modernization, and cloud consulting.",
    relatedCategory: null,
    problems: pains([
      { pain: "We're still running on infrastructure we've outgrown.", fix: "Cloud migration planned around zero unplanned downtime, not a risky weekend cutover." },
      { pain: "Our cloud bill keeps climbing with no clear reason.", fix: "Infrastructure modernization that right-sizes what you're actually using." },
      { pain: "Nobody in-house understands our cloud setup end to end.", fix: "Cloud consulting that leaves your team with real documentation, not a black box." },
      { pain: "You're paying for infrastructure sized for peak load you rarely hit.", fix: "Auto-scaling infrastructure that matches cost to actual demand." },
      { pain: "A single server outage takes the whole product down.", fix: "Redundant, cloud-native architecture designed so one failure doesn't cascade." },
      { pain: "Migrating feels too risky to schedule.", fix: "A phased migration plan with rollback points at every stage." },
    ]),
  },
  {
    slug: "api-development-integration",
    seoTitle: "API Development & Integration Services in India | Codelix",
    seoDescription: "REST and GraphQL API development and third-party integration: payment gateways, CRM and ERP sync, and documented middleware that connects the tools you run.",
    keywords: "API development, API integration services, REST API development, third-party API integration, systems integration, ERP CRM integration, API development company India",
    icon: Plug,
    title: "API Development & Integration",
    description: "RESTful APIs, GraphQL APIs, third-party integrations, payment gateways, CRM/ERP integrations, and middleware development.",
    relatedCategory: "Custom Software Development",
    problems: pains([
      { pain: "Our systems don't talk to each other.", fix: "RESTful and GraphQL APIs built specifically to connect the tools you already run." },
      { pain: "Every new integration takes weeks of guesswork.", fix: "Clean, documented middleware that makes the next integration faster, not harder." },
      { pain: "Payment or CRM data lives in silos.", fix: "Direct integrations with your payment gateway, CRM, or ERP — no manual syncing." },
      { pain: "Your API breaks every time you change something internally.", fix: "Versioned APIs designed so internal changes don't break external consumers." },
      { pain: "Third-party integrations keep timing out or failing silently.", fix: "Middleware with proper retry logic, logging, and failure alerts." },
      { pain: "Nobody has documented what your APIs actually do.", fix: "Clear API documentation so your team — and ours — isn't guessing." },
    ]),
  },
  {
    slug: "workflow-automation",
    seoTitle: "Workflow Automation Services: n8n, Zapier & AI | Codelix",
    seoDescription: "Business workflow automation with n8n, Make, Zapier and custom code: approvals, data entry, reports and alerts that run on their own, with AI where it helps.",
    keywords: "workflow automation, business process automation, AI workflow automation, automation software development, RPA alternative, n8n and Zapier automation, automate manual tasks",
    icon: Workflow,
    title: "Workflow Automation",
    description: "Business process automation, custom workflows, no-code/low-code automation, and system integrations.",
    relatedCategory: null,
    problems: pains([
      { pain: "The same manual process eats hours every week.", fix: "Custom workflow automation that removes the repetitive step entirely." },
      { pain: "You've outgrown spreadsheets but aren't ready for a full platform.", fix: "No-code/low-code automation that fits how your team already works." },
      { pain: "Your tools don't sync with each other.", fix: "System integrations that keep every tool updated automatically." },
      { pain: "New hires take weeks to learn a process that should be automatic.", fix: "Automated workflows that guide the process instead of relying on memory." },
      { pain: "Errors slip through because a manual step gets skipped.", fix: "Automation that enforces the steps instead of hoping someone remembers." },
      { pain: "You've automated the easy parts but the hard parts are still manual.", fix: "Custom automation built for your actual edge cases, not just the happy path." },
    ]),
  },
  {
    slug: "crm-development",
    /* was "ERP & CRM Development"; ERP is now sold as Modulerse, so this page
       is CRM only and the old address redirects here (vercel.json) */
    keywords: "custom CRM development, CRM software development company India, custom CRM software, sales CRM development, CRM development services, CRM integration",
    seoTitle: "Custom CRM Software Development in India | Codelix",
    seoDescription:
      "Custom CRM development in India: leads, follow-ups, quotations and renewals in one system built around how your sales team works. Fixed written quote.",
    icon: Building2,
    title: "CRM Development",
    h1: "Custom CRM Software Development",
    description: "Custom CRM software for leads, follow-ups, quotations, customer records and sales reporting.",
    relatedCategory: "Custom Software Development",
    problems: pains([
      { pain: "Leads arrive by phone, WhatsApp, email and the website, and some are never answered.", fix: "Every enquiry lands in one list with an owner and a next step." },
      { pain: "Follow-ups depend on each salesperson's memory.", fix: "Reminders and overdue lists, so no quotation goes quiet unnoticed." },
      { pain: "Customer history leaves when a salesperson does.", fix: "Calls, quotations and notes stay with the customer record, not a phone." },
      { pain: "Your team pays for a big CRM and uses a small part of it.", fix: "A CRM with the fields, stages and reports your team actually uses." },
      { pain: "Nobody trusts the sales forecast.", fix: "Pipeline reports built from live deals, by person, product and region." },
      { pain: "Sales retypes the same order into the accounts software.", fix: "Won deals pass to your accounts or ERP system without re-entry." },
    ]),
  },
  {
    slug: "ai-agent-development",
    seoTitle: "AI Agent Development Company in India | Codelix",
    seoDescription: "AI agent development: agents that read, decide and act across your tools, built on GPT, Claude and Gemini with approval steps, guardrails and cost monitoring.",
    keywords: "AI agent development, AI agents for business, autonomous AI agents, LLM agent development, AI assistant development, AI agent development company India",
    icon: Bot,
    title: "AI Agent Development",
    /* H1 matches the title and the query it ranks for (Search Console: "ai agent development company india" at 14) */
    h1: "AI Agent Development Company in India",
    description: "Custom AI agents, autonomous workflows, AI copilots, and intelligent assistants for businesses.",
    relatedCategory: "AI Development",
    problems: pains([
      { pain: "You want AI to do real work, not just answer questions.", fix: "Custom AI agents built to execute autonomous workflows, not just chat." },
      { pain: "Your team is buried in repetitive decision-making.", fix: "AI copilots that handle the repeatable judgment calls so your team doesn't have to." },
      { pain: "Off-the-shelf AI tools don't fit your process.", fix: "Intelligent assistants built around your specific business logic." },
      { pain: "You've tried AI tools but they don't fit how your team actually works.", fix: "Agents built around your specific workflows, not a generic template." },
      { pain: "Nobody trusts the AI's output enough to act on it.", fix: "Agents designed with clear guardrails and human checkpoints where it matters." },
      { pain: "You don't know where to even start with AI.", fix: "We help identify the highest-value automation opportunity first, not the flashiest one." },
    ]),
  },
  {
    slug: "generative-ai-solutions",
    seoTitle: "Generative AI Development Services in India | Codelix",
    seoDescription: "Generative AI solutions for business: chatbots on your own data, document processing, content drafting and LLM features integrated into your existing software.",
    keywords: "generative AI solutions, generative AI development, LLM integration, ChatGPT integration, AI chatbot development, RAG development, generative AI company India",
    icon: Sparkles,
    title: "Generative AI Solutions",
    h1: "Generative AI Development Services in India",
    description: "LLM-powered applications, AI chatbots, content generation, RAG systems, and AI-powered search.",
    relatedCategory: "AI Development",
    problems: pains([
      { pain: "You need an AI chatbot that actually knows your business.", fix: "RAG systems that ground responses in your real data, not generic training data." },
      { pain: "Content creation doesn't scale with your team.", fix: "LLM-powered content generation tuned to your voice and use case." },
      { pain: "Search on your platform returns irrelevant results.", fix: "AI-powered search that understands intent, not just keywords." },
      { pain: "Your chatbot gives confidently wrong answers.", fix: "RAG systems grounded in your actual data, reducing hallucinated responses." },
      { pain: "Content generation still needs heavy manual editing.", fix: "Models tuned to your voice and format so output needs less rework." },
      { pain: "You're not sure generative AI is worth the investment yet.", fix: "We start with a scoped pilot so you can validate value before scaling up." },
    ]),
  },
  {
    slug: "cloud-infrastructure-services",
    seoTitle: "Cloud Infrastructure & DevOps Services | Codelix",
    seoDescription: "Cloud infrastructure and DevOps services: AWS setup, Docker, CI/CD pipelines, monitoring, backups and auto-scaling so your application stays fast and online.",
    keywords: "cloud infrastructure services, AWS infrastructure, DevOps services, cloud architecture, Kubernetes and Docker, CI/CD setup, managed cloud services",
    icon: Server,
    title: "Cloud Infrastructure Services",
    description: "AWS, Azure, Google Cloud deployment, DevOps, Docker, Kubernetes, CI/CD, and server management.",
    relatedCategory: null,
    problems: pains([
      { pain: "Deployments are manual and error-prone.", fix: "CI/CD pipelines that make every deployment repeatable and safe." },
      { pain: "Your infrastructure doesn't scale under real traffic.", fix: "Docker and Kubernetes setups built for the load you'll actually see." },
      { pain: "Nobody owns your AWS, Azure, or GCP setup.", fix: "Ongoing server management so infrastructure isn't an afterthought." },
      { pain: "Every deployment is a stressful, manual event.", fix: "CI/CD pipelines that make deployment routine, not risky." },
      { pain: "You don't have visibility into what's actually running.", fix: "Proper monitoring and logging across your infrastructure." },
      { pain: "Scaling for a traffic spike means scrambling.", fix: "Kubernetes and Docker setups built to scale automatically, not manually." },
    ]),
  },
  {
    slug: "ux-research-design-systems",
    seoTitle: "UX Research & Design System Services | Codelix",
    seoDescription: "UX research and design systems: user interviews, usability testing, journey mapping and Figma component libraries that keep your product consistent as it grows.",
    keywords: "UX research, design systems, user research services, usability testing, component library design, UX audit, design system agency",
    icon: PenTool,
    title: "UX Research & Design Systems",
    description: "User research, usability testing, wireframing, prototyping, design systems, and accessibility improvements.",
    relatedCategory: "UI/UX Design",
    problems: pains([
      { pain: "You're designing based on opinions, not evidence.", fix: "Real user research and usability testing before a single screen gets built." },
      { pain: "Every new feature looks like it came from a different team.", fix: "A documented design system that keeps every screen consistent." },
      { pain: "Users with accessibility needs can't use your product.", fix: "Accessibility improvements built in, not retrofitted after complaints." },
      { pain: "Feedback from users never makes it back into design decisions.", fix: "A research process that actually closes the loop back into design." },
      { pain: "Designers and developers argue about what the spec actually says.", fix: "A documented design system that removes the ambiguity." },
      { pain: "You ship features nobody asked for.", fix: "Usability testing before build, not after launch." },
    ]),
  },
  {
    slug: "legacy-system-modernization",
    seoTitle: "Legacy System Modernization Services | Codelix",
    seoDescription: "Legacy software modernization: move old PHP, .NET or desktop systems to modern web and cloud stacks in phases, without losing data or stopping daily operations.",
    keywords: "legacy system modernization, legacy application migration, software modernization, legacy code refactoring, monolith to microservices, application re-engineering",
    icon: RefreshCw,
    title: "Legacy System Modernization",
    description: "Modernize outdated software, migrate legacy applications, improve performance, and adopt modern technologies.",
    relatedCategory: "Custom Software Development",
    problems: pains([
      { pain: "Your core system runs on technology nobody maintains anymore.", fix: "Modernization that migrates you to a stack your team can actually hire for." },
      { pain: "The old system is slow and everyone's used to working around it.", fix: "Performance improvements that fix the bottlenecks, not just add more hardware." },
      { pain: "You're afraid migrating will break something critical.", fix: "Migration planned around your actual usage, tested before the switch, not after." },
      { pain: "Only one person understands how the old system actually works.", fix: "Modernization that documents the logic as it's migrated, not just replicated blindly." },
      { pain: "New features take months because the codebase fights you.", fix: "A modern architecture that makes future features faster to ship, not slower." },
      { pain: "You're stuck on a vendor that no longer supports your version.", fix: "Migration off unsupported platforms onto something your team can maintain." },
    ]),
  },
  {
    slug: "business-intelligence-solutions",
    seoTitle: "Business Intelligence Services & Consulting | Codelix",
    seoDescription: "Business intelligence services and consulting in India: Power BI and custom dashboards from your Tally, ERP, CRM and Excel data. Try a sample dashboard.",
    keywords: "business intelligence solutions, BI dashboard development, Power BI services, data visualization, reporting dashboards, BI consulting India",
    icon: BarChart3,
    title: "Business Intelligence Solutions",
    /* Search Console, Dec 2026: "business intelligence consulting services" at 8, "business intelligence services" at 19 */
    h1: "Business Intelligence Services and Consulting",
    description: "BI dashboards, KPI reporting, Power BI, Tableau, executive dashboards, and decision support systems.",
    relatedCategory: "Data Analytics",
    problems: pains([
      { pain: "Leadership makes decisions without seeing the real numbers.", fix: "Executive dashboards that put the real numbers in front of decision-makers." },
      { pain: "Reporting is a manual, once-a-month scramble.", fix: "KPI reporting that updates automatically instead of a spreadsheet fire drill." },
      { pain: "You have Power BI or Tableau but nobody built it out properly.", fix: "BI dashboards configured around the decisions you actually need to make." },
      { pain: "Every department has its own version of the truth.", fix: "One dashboard layer built on a single source of truth." },
      { pain: "Dashboards exist but nobody actually looks at them.", fix: "BI built around the decisions people actually need to make, not vanity metrics." },
      { pain: "You can see what happened but not why.", fix: "Drill-down reporting that gets from the headline number to the root cause." },
    ]),
  },
  {
    slug: "predictive-analytics",
    seoTitle: "Predictive Analytics & Demand Forecasting | Codelix",
    seoDescription: "Predictive analytics services: demand forecasting, churn prediction and lead scoring with machine learning models built on your own historical business data.",
    keywords: "predictive analytics, predictive analytics services, demand forecasting, machine learning models, sales forecasting, predictive modeling",
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Forecasting, machine learning models, customer insights, and business prediction systems.",
    relatedCategory: "Data Analytics",
    problems: pains([
      { pain: "You're reacting to problems instead of seeing them coming.", fix: "Forecasting models that flag what's likely to happen before it does." },
      { pain: "You don't know which customers are about to churn.", fix: "Customer insight models built to flag risk and opportunity early." },
      { pain: "Your team debates predictions instead of trusting a model.", fix: "Business prediction systems trained on your real data, not generic assumptions." },
      { pain: "You only find out about a problem after it's already hurt the business.", fix: "Models built to flag risk while there's still time to act." },
      { pain: "Your forecasts are last year's numbers with a guess added.", fix: "Forecasting built on real patterns in your own data." },
      { pain: "Nobody on the team trusts a 'black box' prediction.", fix: "Models explained in plain terms, not delivered as an unexplainable number." },
    ]),
  },
  {
    slug: "data-engineering",
    seoTitle: "Data Engineering Services: ETL & Pipelines | Codelix",
    seoDescription: "Data engineering services: ETL pipelines, data warehouses and integrations that move, clean and organise data from every system so reports and AI can trust it.",
    keywords: "data engineering services, data pipeline development, ETL development, data warehouse, data lake, big data engineering, data integration",
    icon: Database,
    title: "Data Engineering",
    description: "ETL pipelines, data warehousing, big data processing, and data integration solutions.",
    relatedCategory: "Data Analytics",
    problems: pains([
      { pain: "Your data lives in five different places and nowhere clean.", fix: "ETL pipelines that consolidate your data into one reliable source." },
      { pain: "Reports take days to run because of how data is structured.", fix: "Data warehousing designed for the queries your team actually runs." },
      { pain: "You're collecting data but can't use any of it.", fix: "Big data processing pipelines that turn raw data into something usable." },
      { pain: "Every analyst builds their own version of the same pipeline.", fix: "Centralized, reusable data pipelines instead of duplicated one-off scripts." },
      { pain: "Your data warehouse slows to a crawl as it grows.", fix: "Warehousing designed to stay fast as your data volume scales." },
      { pain: "Bad data quietly breaks downstream reports.", fix: "Validation built into the pipeline so bad data gets caught early." },
    ]),
  },
  {
    slug: "performance-optimization",
    seoTitle: "Website & App Performance Optimization Services",
    seoDescription: "Website and app performance optimization: Core Web Vitals, page speed, database queries and server tuning that make slow software fast and help SEO rankings.",
    keywords: "website performance optimization, speed optimization, Core Web Vitals optimization, page speed optimization, application performance tuning, web app optimization",
    icon: Gauge,
    title: "Performance Optimization",
    description: "Website speed optimization, database tuning, API optimization, scalability improvements, and performance audits.",
    relatedCategory: null,
    problems: pains([
      { pain: "Your site or app is slow and it's costing you conversions.", fix: "Speed optimization audits that find the actual bottleneck, not guesswork." },
      { pain: "Database queries get slower as your data grows.", fix: "Database tuning that keeps performance steady as you scale." },
      { pain: "You don't know if your system can handle a traffic spike.", fix: "Scalability improvements tested against the load you're planning for." },
      { pain: "You've thrown more servers at a problem instead of fixing it.", fix: "Root-cause performance audits instead of masking the symptom." },
      { pain: "Performance was fine at launch but has degraded since.", fix: "Ongoing performance monitoring, not a one-time fix." },
      { pain: "You don't know which part of the stack is the actual bottleneck.", fix: "Profiling that pinpoints exactly where time is being lost." },
    ]),
  },
  {
    slug: "security-maintenance",
    seoTitle: "Website Security & Maintenance Services in India",
    seoDescription: "Website and application security and maintenance: updates, security patches, vulnerability fixes, backups, uptime monitoring and bug fixes on a monthly plan.",
    keywords: "website security and maintenance, application security, software maintenance services, security audit, website maintenance services, vulnerability fixing",
    icon: ShieldCheck,
    title: "Security & Maintenance",
    monthlyPricing: "A monthly plan, starting at $500–$1,500 a month depending on the system. You get the exact price in writing before work starts.",
    description: "Security updates, vulnerability fixes, monitoring, backups, maintenance, and ongoing technical support.",
    relatedCategory: null,
    problems: pains([
      { pain: "Nobody's kept your dependencies or plugins up to date.", fix: "Ongoing security updates and vulnerability fixes, on a schedule, not an afterthought." },
      { pain: "You'd have no idea if the system went down at 2am.", fix: "Monitoring and backups that catch problems before your customers do." },
      { pain: "Every bug fix waits for someone to have free time.", fix: "Ongoing technical support with real response times, not best-effort." },
      { pain: "You found out about a vulnerability from a customer, not your team.", fix: "Proactive vulnerability scanning instead of waiting for someone to report it." },
      { pain: "Backups exist but nobody's tested restoring from one.", fix: "Backup systems that are actually tested, not just assumed to work." },
      { pain: "Maintenance only happens when something breaks.", fix: "Scheduled maintenance that catches problems before they become outages." },
    ]),
  },
  {
    slug: "dedicated-development-teams",
    seoTitle: "Dedicated Development Team in India | Codelix",
    seoDescription: "Hire a dedicated development team from India: developers, designers and QA working only on your product, in your tools and sprints, managed from Ahmedabad.",
    keywords: "dedicated development team, hire dedicated developers, offshore development team India, hire developers in India, remote development team, staff augmentation",
    icon: Users,
    title: "Dedicated Development Teams",
    monthlyPricing: `Monthly, from ${HIRE_HOURLY} per developer, which is about ${HIRE_MONTHLY} full-time. You get the exact cost in a written proposal before anyone starts.`,
    description: "Hire dedicated developers, UI/UX designers, QA engineers, AI engineers, and full-stack development teams.",
    relatedCategory: null,
    problems: pains([
      { pain: "Hiring in-house is slow and your roadmap can't wait.", fix: "Dedicated developers who plug into your team within weeks, not months." },
      { pain: "You need specialized skills for a few months, not a full-time hire.", fix: "QA engineers, AI engineers, and full-stack developers available on demand." },
      { pain: "Managing multiple freelancers is its own job.", fix: "One dedicated team under one point of contact, not a pile of freelancers to coordinate." },
      { pain: "You're not sure the freelancer you hired can actually deliver.", fix: "Vetted engineers with a track record, not a resume that sounds good." },
      { pain: "Ramping up a new hire takes months you don't have.", fix: "Teams that plug into your existing tools and workflows from week one." },
      { pain: "You need to scale the team up or down and can't do it fast.", fix: "Flexible team sizing that scales with your actual workload." },
    ]),
  },
];

export const ADDITIONAL_SERVICES = RAW.map((s) => ({
  ...s,
  ...SERVICE_CONTENT[s.slug],
  /* each covered item with what it means for this service; the plain list
     from the description is only a fallback */
  covers: splitCovers(s.description),
  ...SERVICE_DEPTH[s.slug],
}));

export const additionalServiceBySlug = (slug) =>
  ADDITIONAL_SERVICES.find((s) => s.slug === slug);
