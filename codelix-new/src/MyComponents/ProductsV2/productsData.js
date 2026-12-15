/* real product content, transcribed from the product briefs supplied
   (products-detailed.md) — Codelix's own in-house SaaS products, not
   client work. Every module, price, stat and FAQ answer below is real,
   not invented for this page. */
import {
  Landmark, Factory, Building2,
  Users, Wallet, ShieldCheck, Bot, Receipt, UserCog, FolderLock,
  BellRing, UserCheck, MessageCircle, KeyRound as KeyRoundIcon, ClipboardList,
  Contact, CalendarCheck, BarChart3, BookOpen, Workflow, GraduationCap,
  TrendingUp, Sparkles, Zap, Radio, LineChart, MessageSquare,
  Calculator, FileText, Package, Cog, ScanLine, Handshake,
  UsersRound, FolderCog, HardHat, Brain,
  QrCode, ShieldAlert, CreditCard, Megaphone, MessagesSquare,
  Wrench, ParkingSquare, BookUser,
  ShoppingCart, Boxes, ClipboardCheck, ChartPie, Waypoints, FolderKanban, FilePen, Stamp,
  Anvil, Shirt, Grid2x2, Pill, Recycle, TestTubeDiagonal, Wheat, Sofa, Car,
  Warehouse, Store, Truck, School, HeartPulse, Hotel, Layers,
} from "lucide-react";

import audyteeLogo from "../Images/Audity.svg";
import fourBitxLogo from "../Images/4bitX.svg";
import aanganOneLogo from "../Images/Aanganone.webp";
import modulerseLogo from "../Images/modulerse-mark.png";

const MODULERSE_URL = "https://www.modulerse.com";

export const PRODUCTS = [
  {
    slug: "audytee",
    seoTitle: "Audytee: Practice Management Software for CA Firms",
    keywords: "Audytee, CA practice management software, CA firm software, practice management software for chartered accountants, CA office management software, audit firm software, client and task management for CA, GST compliance tracking software, CA software India",
    seoDescription:
      "Practice management software for CA firms — client records, compliance deadlines, document collection and billing in one place instead of ten spreadsheets.",
    name: "Audytee",
    logo: audyteeLogo,
    badge: "Practice Management Software",
    tagline: "Your CA firm. Smarter. Faster. Done.",
    status: "Live",
    website: "https://audytee.com",
    email: "info@audytee.com",
    accent: "#8b6cf0",
    headline: "One platform to run your entire CA practice.",
    sub: "Clients, tasks, compliance, billing and AI — all in one place. Because Excel was never the answer.",
    stats: [
      { value: "20", label: "Modules" },
      { value: "6", label: "AI features" },
      { value: "90,000+", label: "CA firms in India" },
    ],
    problem: {
      label: "The Problem",
      heading: "Indian CA firms are drowning in chaos.",
      body: "Most firms juggle Excel, WhatsApp, scattered emails and manual reminders every single day — and still lose clients, miss deadlines, and undercharge.",
      points: [
        { icon: FileText, title: "Excel overload", body: "Client data, tasks and deadlines spread across 10 different sheets with no single source of truth." },
        { icon: MessageCircle, title: "WhatsApp chaos", body: "Document collection on personal WhatsApp means no audit trail, no archive, no accountability." },
        { icon: BellRing, title: "Missed deadlines", body: "No automated compliance tracking means penalties hit clients and damage the firm's reputation." },
        { icon: Receipt, title: "Billing delays", body: "Manual invoicing with zero follow-up automation means cash flow suffers every month." },
      ],
    },
    modules: [
      { n: "01", title: "Client Management", icon: Contact, body: "Full profiles — PAN, GST, TAN, complete history" },
      { n: "02", title: "Task Tracking", icon: ClipboardList, body: "Kanban board with recurring tasks and deadlines" },
      { n: "03", title: "Compliance Calendar", icon: CalendarCheck, body: "GST, ITR, TDS, ROC — all automated" },
      { n: "04", title: "AI Automation", icon: Bot, body: "Voice tasks, document reader, WhatsApp bot" },
      { n: "05", title: "Smart Billing", icon: Wallet, body: "GST invoices with auto payment reminders" },
      { n: "06", title: "Team Management", icon: UserCog, body: "AI workload balancer and geo attendance" },
      { n: "07", title: "Document Vault", icon: FolderLock, body: "Secure cloud document management system" },
      { n: "08", title: "Notice Management", icon: ShieldCheck, body: "Auto-fetch GST, IT and TDS notices" },
      { n: "09", title: "Client Portal", icon: UserCheck, body: "Secure client self-service portal" },
      { n: "10", title: "WhatsApp Bot", icon: MessageCircle, body: "Automated document collection" },
      { n: "11", title: "DSC Register", icon: KeyRoundIcon, body: "Expiry alerts and tracking" },
      { n: "12", title: "Password Manager", icon: KeyRoundIcon, body: "Secure client credential storage" },
      { n: "13", title: "Audit Management", icon: ClipboardList, body: "Planning and working papers" },
      { n: "14", title: "Leads CRM", icon: Users, body: "Track and convert new leads" },
      { n: "15", title: "Attendance & Leave", icon: UserCheck, body: "HR management with geo-tagging" },
      { n: "16", title: "Reports & Analytics", icon: BarChart3, body: "Revenue and productivity insights" },
      { n: "17", title: "Knowledge Base", icon: BookOpen, body: "SOPs, guides and templates" },
      { n: "18", title: "Workflow Automation", icon: Workflow, body: "Triggers, rules and actions" },
      { n: "19", title: "Articleship Module", icon: GraduationCap, body: "Article tracking and ICAI forms" },
      { n: "20", title: "Profitability Engine", icon: TrendingUp, body: "₹/hr per client and forecasts" },
    ],
    ai: {
      label: "AI Features — Never Existed Anywhere Else",
      heading: "Six unique AI capabilities, built for real CA problems.",
      body: "Not available on any other practice management platform in India.",
      items: [
        { icon: Sparkles, title: "Client Health Score", body: "AI scores every client on payment history, document speed and compliance record. Know instantly who is truly valuable to your firm." },
        { icon: Zap, title: "Ripple Effect Alerts", body: "Miss GSTR-1? AI calculates the full chain reaction — which filings are affected and the total penalty impact in rupees." },
        { icon: Radio, title: "Voice to Task", body: "Say \"GST for Mehta by 20th, assign Ravi\" on mobile. AI creates the task, assigns it and sets the deadline — hands-free." },
        { icon: MessageSquare, title: "WhatsApp Doc Bot", body: "Client sends a document on WhatsApp. AI automatically saves it to their folder. Zero human effort required." },
        { icon: LineChart, title: "Profitability Dashboard", body: "Revenue ÷ hours = ₹/hr per client. See exactly which clients make you money and which ones cost you." },
        { icon: Bot, title: "AI Notice Reader", body: "Auto-fetches GST, IT and TDS notices daily. Summarizes each notice and suggests the best reply action." },
      ],
    },
    howItWorks: [
      { title: "Sign up and set up your firm", body: "Create your firm profile, add team members and set departments in minutes." },
      { title: "Import your clients", body: "Add PAN, GST, TAN details. The AI onboarding wizard does the heavy lifting." },
      { title: "Compliance auto-populates", body: "All filing tasks are created automatically for every client based on their profile." },
      { title: "Team gets to work", body: "Assign, track and remind — all from one unified dashboard." },
      { title: "Bill, collect and grow", body: "Auto-generate invoices, follow up on payments and get AI profitability insights." },
    ],
    pricing: {
      note: "Simple, transparent pricing. No hidden charges. Cancel anytime. Annual billing gets you 2 months free.",
      tiers: [
        { name: "Starter", price: "₹499", period: "/month + GST", desc: "For solo CAs just starting out", features: ["Up to 30 clients", "Task management", "Compliance calendar", "Invoice and billing", "Email support · 5 GB storage"] },
        { name: "Professional", price: "₹1,999", period: "/month + GST", desc: "Best for growing CA practices", popular: true, features: ["Up to 150 clients", "Everything in Starter", "All AI features", "WhatsApp automation", "Team management", "Priority support"] },
        { name: "Business", price: "₹4,999", period: "/month + GST", desc: "For large CA and audit firms", features: ["Unlimited clients", "Everything in Professional", "Multi-branch support", "White label portal", "Tally integration", "Dedicated manager"] },
      ],
      enterprise: "Custom pricing available for large firms and multi-branch networks.",
    },
    compare: {
      heading: "Why Audytee Wins",
      body: "Comparison against Turia, one of India's most popular CA software platforms.",
      cols: ["Audytee", "Turia"],
      rows: [
        { label: "Client management", vals: ["yes", "yes"] },
        { label: "Task tracking and recurring tasks", vals: ["yes", "yes"] },
        { label: "Compliance calendar (GST, ITR, TDS, ROC)", vals: ["yes", "yes"] },
        { label: "Invoice and billing", vals: ["yes", "yes"] },
        { label: "WhatsApp automation", vals: ["yes", "yes"] },
        { label: "Team management and workload balancer", vals: ["yes", "yes"] },
        { label: "Notice auto-fetch (GST, IT, TDS)", vals: ["yes", "partial"] },
        { label: "AI client health score", vals: ["yes", "no"] },
        { label: "AI ripple effect deadline alerts", vals: ["yes", "no"] },
        { label: "Voice to task (AI)", vals: ["yes", "no"] },
        { label: "AI profitability per client", vals: ["yes", "no"] },
        { label: "Articleship management module", vals: ["yes", "no"] },
        { label: "White label client portal", vals: ["yes", "no"] },
        { label: "Tally two-way sync", vals: ["yes", "no"] },
        { label: "Multi-branch enterprise support", vals: ["yes", "partial"] },
        { label: "Mobile app (iOS and Android)", vals: ["yes", "yes"] },
      ],
    },
    market: [
      { value: "90,000+", label: "Registered CA firms in India" },
      { value: "5,00,000+", label: "Practicing Chartered Accountants" },
      { value: "₹2,400 Cr", label: "Estimated addressable market" },
      { value: "0", label: "Modern AI-powered CA platforms before Audytee" },
    ],
    faq: [
      { q: "Who is Audytee for?", a: "Chartered accountant firms in India that run clients, tasks, compliance deadlines and billing across Excel sheets and WhatsApp today." },
      { q: "What does it cover?", a: "Twenty modules, including client management, task tracking, a compliance calendar for GST, ITR, TDS and ROC, billing with GST invoices, a document vault, notice management and a client portal." },
      { q: "Does it track compliance deadlines automatically?", a: "Yes. The compliance calendar tracks GST, ITR, TDS and ROC deadlines, and notices from GST, Income Tax and TDS portals can be fetched automatically." },
      { q: "Can clients send documents through it?", a: "Yes, through a secure client portal or an automated WhatsApp bot, so documents land in the firm's vault with a record of what arrived and when." },
    ],
    traction: {
      points: [
        "20 modules built and fully live",
        "4 beta CA firms onboarded in Ahmedabad",
        "AI document analyzer and voice task features active",
        "GST and IT notice auto-fetch working in production",
      ],
      roadmap: [
        { period: "Q3 2026", body: "100 firms — Ahmedabad launch with CA association partnerships" },
        { period: "Q4 2026", body: "500 firms — Pan-India launch with referral program" },
        { period: "Q1 2027", body: "2,000 firms — Mobile app v2, Tally sync, articleship module" },
        { period: "Q2 2027", body: "5,000 firms — Enterprise tier, white-label, Series A" },
      ],
    },
  },

  {
    slug: "4bitx",
    keywords: "4bitx, manufacturing ERP software, ERP for SME manufacturers, factory ERP India, production management software, inventory and production ERP, GST e-invoice ERP, e-way bill ERP, ERP software Ahmedabad",
    name: "4bitx",
    seoTitle: "4bitx — Custom ERP for Manufacturing | Codelix",
    seoDescription:
      "Custom ERP software for manufacturing companies — production, inventory, compliance and billing in one system. Built in Ahmedabad by Codelix IT Solutions.",
    logo: fourBitxLogo,
    badge: "Custom ERP for Every Industry",
    tagline: "Your Factory. Fully Connected. Fully Intelligent.",
    status: "Live",
    website: "https://4bitx.com",
    email: "hr@codelixitsolutions.com",
    accent: "#e6a23c",
    headline: "Not just accounting software. A complete Manufacturing Operating System.",
    sub: "Built for Indian SMEs. From the factory floor to your finance team — everything in one platform.",
    stats: [
      { value: "10+", label: "Modules" },
      { value: "₹5Cr–₹100Cr", label: "Target SME size" },
      { value: "4+", label: "Live clients" },
    ],
    problem: {
      label: "Why 4bitx Exists",
      heading: "Most Indian manufacturers are running blind.",
      body: "You're managing a crore-rupee business with tools that don't talk to each other — data silos, delays, wrong decisions, missed deliveries.",
      points: [
        { icon: Calculator, title: "Tally for accounts", body: "Your finance is isolated. No connection to production, inventory, or vendors." },
        { icon: MessageCircle, title: "WhatsApp for everything", body: "Vendor updates, customer queries, dispatch confirmations — all lost in chat threads." },
        { icon: FileText, title: "Excel for production", body: "Manual data entry, outdated reports, zero real-time visibility on the factory floor." },
        { icon: ClipboardList, title: "Paper registers for attendance", body: "No digital records. No shift tracking. No productivity data." },
      ],
    },
    positioning: {
      not: ["Just accounting software", "A cheap Tally alternative", "A generic Indian ERP", "Only for big enterprises"],
      is: ["A complete Manufacturing OS", "A Smart Factory ERP", "Built for Manufacturing SMEs", "Designed for ₹5Cr–₹100Cr businesses"],
    },
    industries: ["Manufacturing", "Construction", "Ceramic", "CNC & Engineering", "Brass & Metal", "Textile", "Packaging", "Fabrication"],
    modules: [
      { n: "01", title: "Accounting & Finance", icon: Calculator, body: "Complete financial control — like Tally, but smarter. Ledger, sales/purchase, receipts, credit/debit notes, bank reconciliation, cost centers, P&L, balance sheet, trial balance." },
      { n: "02", title: "GST & Compliance", icon: Receipt, body: "Automated GST — zero manual filing headaches. GSTIN auto-fetch, e-invoice (IRN+QR), e-way bill, ITC tracking, GST return tracking via GSP APIs." },
      { n: "03", title: "Inventory Management", icon: Package, body: "Know exactly what's where — across every godown. Multi-godown, barcode/QR tracking, batch tracking, stock alerts, real-time valuation." },
      { n: "04", title: "Manufacturing & Production", icon: Cog, body: "Full factory control — from planning to delivery. BOM, production planning, WIP tracking, quality control, rejection and scrap management." },
      { n: "05", title: "CNC Monitoring", icon: ScanLine, body: "Mobile photo → AI reads CNC screen → ERP updated. Automatically. Machine-wise, employee-wise, shift-wise production and downtime, tracked in real time.", unique: true },
      { n: "06", title: "Vendor Collaboration Portal", icon: Handshake, body: "Give vendors their own login. No more WhatsApp chaos. View material requirements, accept POs, upload invoices, track payment status." },
      { n: "07", title: "Customer Self-Service Portal", icon: UsersRound, body: "Let customers track their own orders. Reduce calls by 80%. Place orders, track dispatch, download invoices, view ledger." },
      { n: "08", title: "Document Management System", icon: FolderCog, body: "One place for every document your business has ever created. GST certificates, invoices, engineering drawings, QC reports, e-way bills." },
      { n: "09", title: "HR & Payroll", icon: HardHat, body: "From attendance to salary — fully digital. Attendance tracking, shift management, payroll processing, productivity tracking." },
      { n: "10", title: "Analytics & AI Intelligence", icon: Brain, body: "Ask your ERP why profit dropped. It will tell you. Real-time dashboard, profitability analytics, demand forecasting, AI business assistant." },
    ],
    ai: {
      label: "AI-Powered Intelligence",
      heading: "4bitx doesn't just store data. It thinks.",
      body: "",
      items: [
        { icon: Sparkles, title: "Demand Forecasting", body: "4bitx studies your historical sales patterns and predicts demand spikes before they happen — e.g. alerting you in March if hinge sales double every April." },
        { icon: ShieldAlert, title: "Delay Prediction", body: "Before your delivery date fails, 4bitx warns you — detecting machine overloads, raw material shortages, and downtime early." },
        { icon: TrendingUp, title: "Purchase Rate Intelligence", body: "4bitx compares current purchase prices with historical averages and alerts you when a vendor is overcharging, before you approve the PO." },
        { icon: Bot, title: "AI Business Assistant", body: "Just ask: \"Why did my profit drop this month?\" 4bitx explains — higher raw material costs, more rejections, more downtime — in plain language." },
      ],
    },
    howItWorks: [
      { title: "Discovery Call", body: "We understand your business, industry, and requirements. No sales pressure." },
      { title: "Custom Proposal", body: "We send you a tailored module selection, pricing, and timeline — specific to your factory." },
      { title: "ERP Setup & Configuration", body: "Our team configures 4bitx for your workflows, products, and team structure." },
      { title: "Data Migration", body: "We help migrate your existing data from Tally, Excel, or other systems." },
      { title: "Training", body: "Hands-on training for your team — owners, accountants, floor staff, and managers." },
      { title: "Go Live + Support", body: "We go live with you. Ongoing support, monitoring, and GST updates via AMC." },
    ],
    pricing: {
      note: "ERP should be an investment, not just an expense. Final pricing depends on modules selected, users, customization, and industry requirements.",
      components: [
        { name: "One-Time ERP Setup", range: "₹2.5 Lakh – ₹25 Lakh+", body: "Custom setup, module configuration, data migration, training" },
        { name: "Annual AMC", range: "15% – 20% of setup cost", body: "Support, GST updates, bug fixes, monitoring" },
        { name: "GST API Integration", range: "Billed separately", body: "E-Invoice & E-Way Bill API costs (GSP partner)" },
        { name: "Cloud Hosting", range: "Billed separately", body: "Server & infrastructure costs" },
        { name: "Major Customizations", range: "Billed separately", body: "Custom modules or third-party integrations" },
      ],
      enterprise: "Contact us for a custom quote tailored to your business.",
    },
    traction: {
      points: [
        "Live with 4+ paying clients",
        "Deployed in Jamnagar Brass Cluster",
        "Built by Codelix IT Solutions — Ahmedabad",
        "100% Made in India",
        "Cloud-based — accessible from anywhere",
        "Mobile-ready for factory floor staff",
      ],
    },
    faq: [
      { q: "Is 4bitx a replacement for Tally?", a: "Not exactly. 4bitx is a full Manufacturing ERP that includes accounting — so you may not need Tally separately. However, if you prefer to keep Tally, 4bitx can integrate with it via XML API." },
      { q: "Do I need to buy all 10 modules?", a: "No. 4bitx is modular. You choose only the modules your business needs. You can always add more later." },
      { q: "Is 4bitx only for brass industries?", a: "No. 4bitx is built for all manufacturing, construction, and industrial SMEs. It currently serves brass, ceramic, CNC, and general manufacturing businesses." },
      { q: "Is my data secure in the cloud?", a: "Yes. 4bitx is hosted on secure cloud infrastructure with regular backups, data encryption, and role-based access control." },
      { q: "What happens after I purchase — is there ongoing support?", a: "Yes. All clients receive Annual AMC (15–20% of setup cost) which covers support, GST regulation updates, bug fixes, and system monitoring." },
      { q: "How long does implementation take?", a: "Typically 4–12 weeks depending on business complexity, number of modules, and data migration requirements." },
      { q: "Can my vendors and customers access 4bitx?", a: "Yes. 4bitx includes a dedicated Vendor Portal and Customer Portal — both with separate secure logins." },
    ],
  },

  /* copy from the Modulerse site's own content (D:\Website\Modulerse\content:
     site.ts, modules.ts, industries.ts, home.ts, pages.ts) */
  {
    slug: "modulerse",
    seoTitle: "Modulerse: Custom ERP Built Around Your Business | Codelix",
    keywords: "Modulerse, custom ERP, ERP software India, ERP for manufacturing, ERP for construction, textile ERP, ceramic ERP, brass ERP, ERP with Tally integration, GST e-invoice ERP, ERP software Ahmedabad",
    seoDescription:
      "Modulerse is a custom ERP by Codelix: sales, inventory, production, finance, HR and more, designed around how your business works. Works with Tally.",
    name: "Modulerse",
    logo: modulerseLogo,
    badge: "Custom ERP for every industry",
    tagline: "One ERP, built around your business.",
    status: "Live",
    website: MODULERSE_URL,
    email: "sales@modulerse.com",
    accent: "#5b8cff",
    headline: "One ERP, built around your business.",
    sub: "Sales, inventory, production, finance, HR and more, designed around how your business works. Works with Tally.",
    stats: [
      { value: "14", label: "Modules" },
      { value: "21", label: "Industries" },
      { value: "75+", label: "Codelix clients" },
    ],
    problem: {
      label: "The Problem",
      heading: "Your numbers live in four places that never agree.",
      body: "Modulerse puts orders, stock, production, accounts and people in one system, live.",
      points: [
        { icon: FileText, title: "Excel sheets", body: "Every plant, site or department keeps its own file, and no two of them agree." },
        { icon: MessageCircle, title: "WhatsApp groups", body: "Orders, bills, rates and approvals get lost somewhere in the chat." },
        { icon: ClipboardList, title: "Paper registers", body: "Attendance, stock and material counted by hand, with no record of who changed what." },
        { icon: Layers, title: "Disconnected software", body: "Accounts in one app, payroll in another, so stock, billing and GST never quite match." },
      ],
    },
    modules: [
      { n: "01", title: "Sales", icon: ShoppingCart, body: "Every order from booking to dispatch, with invoices made from the order." },
      { n: "02", title: "CRM", icon: Handshake, body: "Every enquiry on one board, so no follow-up is forgotten." },
      { n: "03", title: "Inventory", icon: Boxes, body: "Live stock in every godown, by piece, kg, batch or lot." },
      { n: "04", title: "Production", icon: Cog, body: "BOM, work orders and WIP by stage, with delays flagged early." },
      { n: "05", title: "Purchase", icon: ClipboardCheck, body: "Supplier rates compared side by side before you raise the PO." },
      { n: "06", title: "Finance & Accounts", icon: Landmark, body: "Your books next to your operations, with GST that matches the work done." },
      { n: "07", title: "HR & Payroll", icon: Wallet, body: "Attendance flows straight into salary. Nobody counts days by hand." },
      { n: "08", title: "Quality Control", icon: ShieldCheck, body: "Rejection, breakage and scrap recorded at every stage, so cost is real." },
      { n: "09", title: "Reports & Dashboards", icon: ChartPie, body: "The whole company on one screen, and any report in one click." },
      { n: "10", title: "Job Work", icon: Waypoints, body: "Every kilo with a job worker or plater, accounted for, with net pay worked out." },
      { n: "11", title: "Projects & BOQ", icon: FolderKanban, body: "Every site's BOQ, progress, material and money, live." },
      { n: "12", title: "Tenders & EMD", icon: FilePen, body: "From shortlisting a tender to winning it, with every EMD rupee tracked." },
      { n: "13", title: "Client & Vendor Portals", icon: UsersRound, body: "Customers order and track on their own. Vendors accept POs on theirs." },
      { n: "14", title: "Approvals & Audit", icon: Stamp, body: "Nothing moves without a yes, and every change is on record." },
    ],
    /* industries, shown through the grouped-features section */
    featuresLabel: "Industries",
    featuresHeading: "21 industries. One core, their own modules.",
    features: [
      { group: "Manufacturing", items: [
        { icon: Factory, title: "Manufacturing", body: "BOM, work orders, WIP and multi-godown stock for SME factories." },
        { icon: Anvil, title: "Brass & Metal Parts", body: "Stock by weight, forging, plating and job work, packing and export papers." },
        { icon: Shirt, title: "Textile", body: "Lot-wise yarn and fabric, stages from weaving to stitching, job workers on a portal." },
        { icon: Grid2x2, title: "Ceramic", body: "Batches to the kiln, stock by shade and grade, breakage and dealer dispatch." },
        { icon: Wrench, title: "Engineering & Fabrication", body: "Job-wise costing, drawings, machine time and outsourced operations." },
        { icon: Package, title: "Packaging", body: "Job cards by size and print, reel and board stock, wastage per order." },
        { icon: Pill, title: "Pharma", body: "Batch and expiry tracking, QC release before dispatch, full audit trail." },
        { icon: Recycle, title: "Plastics & Polymers", body: "Moulds, machine shots, regrind and scrap, batch-wise raw material." },
        { icon: TestTubeDiagonal, title: "Chemicals", body: "Batch formulas, tank and drum stock, safety documents with every dispatch." },
        { icon: Wheat, title: "Food Processing", body: "Recipes and batches, expiry-first dispatch, distributor orders." },
        { icon: Sofa, title: "Furniture", body: "Made-to-order specs, carpentry and polish stages, delivery and fitting." },
        { icon: Car, title: "Auto Components", body: "Customer schedules, line rejection, inspection records per lot." },
      ]},
      { group: "Projects, trade & logistics", items: [
        { icon: HardHat, title: "Construction", body: "Tenders and EMD, every site's BOQ and billing, equipment and site attendance." },
        { icon: Building2, title: "Real Estate", body: "Unit inventory and bookings, payment plans, demand letters and broker commissions." },
        { icon: Warehouse, title: "Trading & Distribution", body: "Multi-godown stock, dealer orders, credit limits and collections." },
        { icon: Store, title: "Retail", body: "Stock across stores, billing at the counter, transfers and reorders." },
        { icon: Truck, title: "Logistics & Transport", body: "Trips and lorry receipts, vehicle and fuel costs, driver advances." },
      ]},
      { group: "Institutions & services", items: [
        { icon: School, title: "Schools", body: "Admissions, fees, attendance, exams and report cards, with a parent app." },
        { icon: GraduationCap, title: "Colleges & Institutes", body: "Admissions, fees and scholarships, exams and results, hostel and library." },
        { icon: HeartPulse, title: "Healthcare", body: "Pharmacy and consumables stock, purchase approvals, staff shifts and payroll." },
        { icon: Hotel, title: "Hotels & Hospitality", body: "Rooms and bookings, banquets, housekeeping and kitchen stock." },
      ]},
    ],
    howItWorks: [
      { title: "Free consultation", body: "We learn how your business runs today: plants or sites, teams, and where the numbers get lost. No sales pressure." },
      { title: "Process mapping", body: "We map your real workflow, your words and your approval ladder, then send the modules, timeline and a written quote." },
      { title: "Design & build", body: "We design every screen around your people and build module by module. You see it working early, not just at the end." },
      { title: "Go-live & training", body: "We move your data from Tally, Excel or old software, check every figure, and train owners, office and floor staff." },
      { title: "Ongoing support", body: "We stay on through an annual support plan: help, GST rule updates, fixes and monitoring." },
    ],
    compare: {
      heading: "Why Modulerse",
      body: "Modulerse against ready-made ERP software and the usual Tally-plus-Excel setup.",
      cols: ["Modulerse", "Off-the-shelf ERP", "Tally + Excel"],
      rows: [
        { label: "Built around your process", vals: ["yes", "no", "no"] },
        { label: "Your words on screen (chitthi, peti, BOQ)", vals: ["yes", "no", "partial"] },
        { label: "Easy for shop-floor staff", vals: ["yes", "partial", "no"] },
        { label: "Stock by kg, lot or batch", vals: ["yes", "partial", "no"] },
        { label: "Works with Tally", vals: ["yes", "partial", "yes"] },
        { label: "Deployed on your own server", vals: ["yes", "partial", "yes"] },
        { label: "Full database access", vals: ["yes", "no", "partial"] },
        { label: "Real-time owner dashboard", vals: ["yes", "yes", "no"] },
      ],
    },
    /* facts from the Modulerse content: industries marked proven, integrations, moving-day checks */
    traction: {
      points: [
        "Live ERP clients in construction, manufacturing, brass, textile and ceramic",
        "Syncs with Tally through its XML interface, so your accountant keeps using it",
        "GST e-invoice and e-way bill made from the same order and dispatch",
        "Runs on your own server, with full database access",
        "Web app for the office, mobile app for floor and site staff, on the same live data",
        "On one recent data move: 58,596 checks, zero mismatches",
      ],
    },
    faq: [
      { q: "Is Modulerse a ready-made product or custom software?", a: "Custom. We start from a proven set of modules, then design and build the ERP around how your business works: your stages, your units, your words and your approval ladder." },
      { q: "Do we have to take every module?", a: "No. Start with the modules that hurt most today, usually inventory or sales, and add the rest once they are in daily use." },
      { q: "Does it replace Tally?", a: "It can. Modulerse has its own Finance & Accounts module with GST returns, e-invoice and e-way bill. If your accountant prefers Tally, keep it: Modulerse syncs with Tally so your books stay in step." },
      { q: "Where does our data live?", a: "On your own server. You get full domain access and full database access, so your data is always yours." },
      { q: "How long does it take to go live?", a: "Typically 4 to 12 weeks, depending on how many modules you take, how complex your workflow is and how much data we move across." },
      { q: "How much does Modulerse cost?", a: "There is no fixed price list, because every Modulerse is built around one business. After a free consultation you get a written proposal with the modules, timeline and a clear quote. After go-live, an annual maintenance plan, typically 15 to 20% of the setup cost, covers support, GST updates, bug fixes and monitoring." },
      { q: "Does it work on mobile?", a: "Yes. Office teams use the web app; floor and site staff use the mobile app for attendance, bill scans and approvals, on the same live data." },
    ],
  },

  {
    slug: "aanganone",
    seoTitle: "AanganOne: Society & Apartment Management App",
    keywords: "AanganOne, society management app, apartment management software, housing society management system, society maintenance app, visitor management app, residential community app, RWA management software India",
    seoDescription:
      "Society and apartment management software for maintenance, visitors, complaints and billing — one app for residents, committees and facility teams.",
    name: "AanganOne",
    logo: aanganOneLogo,
    badge: "Society, Apartment & Community Management",
    tagline: "Smart Living for Modern Societies",
    status: "Live on Google Play · submitted to Apple App Store",
    website: "https://aanganone.com",
    email: "hr@codelixitsolutions.com",
    accent: "#4ecb9c",
    headline: "From visitor entry to maintenance billing — one app.",
    sub: "AanganOne replaces manual, paper-based society processes with a single, powerful mobile application for residents, admins, committee members, and security guards.",
    stats: [
      { value: "4", label: "User roles" },
      { value: "12", label: "Core features" },
      { value: "2", label: "Platforms — iOS & Android" },
    ],
    problem: {
      label: "Problem It Solves",
      heading: "Managing a residential society manually is chaotic.",
      body: "AanganOne brings all of this into one organized, digital platform.",
      points: [
        { icon: BookUser, title: "Untracked visitor entries", body: "Logged in physical registers, or not logged at all." },
        { icon: Wallet, title: "Informal billing", body: "Maintenance bills collected via WhatsApp or cash, with no clean record." },
        { icon: MessagesSquare, title: "Unresolved complaints", body: "Complaints go unresolved because there's no system tracking them." },
        { icon: Megaphone, title: "Missed notices", body: "Residents don't receive timely notices or emergency alerts." },
      ],
    },
    users: [
      { role: "Residents", body: "Raise complaints, approve visitors, pay maintenance, view notices" },
      { role: "Society Admins", body: "Manage billing, staff, notices, and overall society operations" },
      { role: "Committee Members", body: "Oversee decisions, approvals, and community announcements" },
      { role: "Security Guards", body: "Verify and log visitor entries via QR code" },
    ],
    features: [
      { group: "Security & Access", items: [
        { icon: QrCode, title: "Visitor Management", body: "Log, track, and approve visitor entries digitally" },
        { icon: QrCode, title: "QR Visitor Entry", body: "Contactless gate entry using QR codes" },
        { icon: ShieldCheck, title: "Gate Security", body: "Real-time guard dashboard for entry management" },
        { icon: ShieldAlert, title: "Emergency Alerts", body: "Instantly notify all residents during emergencies" },
      ]},
      { group: "Billing & Payments", items: [
        { icon: Receipt, title: "Maintenance Billing", body: "Auto-generate monthly maintenance invoices" },
        { icon: CreditCard, title: "Online Payments", body: "Residents pay directly through the app (UPI / Card / Net Banking)" },
      ]},
      { group: "Communication", items: [
        { icon: Megaphone, title: "Society Notices", body: "Official notices from admin to all residents" },
        { icon: Radio, title: "Announcements", body: "Broadcast important updates instantly" },
        { icon: MessagesSquare, title: "Community Updates", body: "General community-level posts and information" },
      ]},
      { group: "Management Tools", items: [
        { icon: Wrench, title: "Complaint Management", body: "Raise, track, and resolve complaints with status updates" },
        { icon: HardHat, title: "Staff Management", body: "Manage society staff — housekeeping, security, maintenance" },
        { icon: ParkingSquare, title: "Parking Management", body: "Assign and track parking slots for residents and guests" },
        { icon: BookUser, title: "Resident Directory", body: "Complete digital directory of all society residents" },
      ]},
    ],
    positioning: {
      body: "Positioned as a premium, modern alternative to traditional society management — comparable to MyGate, but built with a cleaner UI, faster workflows, and tailored to the Indian residential society ecosystem.",
      inspiration: "MyGate, NoBrokerHood",
    },
    differentiators: [
      "All-in-one: security + billing + communication in a single app",
      "QR-based visitor entry — no manual register needed",
      "Real-time emergency alerts",
      "Clean, modern UI — easy for guards, admins, and residents alike",
      "Built and maintained in India, for Indian societies",
    ],
    faq: [
      { q: "Who is AanganOne for?", a: "Residential societies and apartment communities: residents, society admins, committee members and security guards each get their own role in one app." },
      { q: "Does it handle visitor entry?", a: "Yes. Visitors are logged, tracked and approved digitally, with contactless QR entry at the gate and a real-time dashboard for guards." },
      { q: "Can residents pay maintenance in the app?", a: "Yes. Monthly maintenance invoices are generated automatically, and residents pay by UPI, card or net banking in the app." },
      { q: "Is it on iPhone and Android?", a: "It is live on Google Play and has been submitted to the Apple App Store." },
    ],
    traction: {
      points: [
        "Live on Google Play Store",
        "Submitted to Apple App Store",
        "Active users and society onboarding in progress",
      ],
    },
  },
];

export const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);

/* What the products menu, the homepage, the footer and /sitemap list, in
   this order. 4bitx is left out on purpose for now: its page stays live at
   /products/4bitx (it's still in PRODUCTS above), it just isn't listed
   anywhere. To list it again, add productBySlug("4bitx") back here.
   Modulerse replaced Codelix ERP here (Dec 2026); the /products/codelix-erp
   pages stay live, unlisted. To list it again, import ERP_MENU from
   ../ErpV2/erpData and add it back. */
export const LISTED_PRODUCTS = [
  productBySlug("audytee"),
  productBySlug("modulerse"),
  // productBySlug("4bitx"),
  productBySlug("aanganone"),
];
