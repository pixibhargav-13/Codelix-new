/* Case studies kept in code rather than in Supabase: the Parmeshwari,
   Ishita and Hi-Tech ERP studies, written from the owners' documents and the
   owner's corrections in chat (Nov 2026). They need fields the admin form
   doesn't have (snapshot, pair tables, modules, moving day), so they live
   here; useCaseStudies and the prerender list them before the Supabase ones.
   Nothing here is invented: items the documents marked [to be supplied] are
   left out. */
const IMG = "/case-studies/parmeshwari";

export const LOCAL_CASE_STUDIES = [
  {
    slug: "parmeshwari-brass-erp",
    hero_illustration: "/case-studies/parmeshwari/hero-banner.webp",
    title: "A brass manufacturing ERP that tracks every kilo, from forging to dispatch.",
    description:
      "Parmeshwari Brass Industries makes brass bath and sanitary fittings in Jamnagar. Codelix built the ERP that runs both of its factory floors, from forging and chrome plating to stock, orders and collections.",
    meta_description:
      "How Codelix built a custom ERP for a Jamnagar brass manufacturer: 56,000+ kg tracked through forging, job work and chrome plating, plus stock, orders and dues.",
    seo_title: "Brass Manufacturing ERP, Jamnagar | Codelix Case Study",
    category: "Custom Software Development",
    industry: "Manufacturing",
    tags: ["Manufacturing ERP", "Java", "Spring Boot", "React"],
    tools: ["Java 21", "Spring Boot 3", "PostgreSQL", "React 19", "TypeScript", "Vite", "OpenAPI", "JWT auth", "Docker"],
    card_title: "Brass Manufacturing ERP",
    card_description: "Parmeshwari Brass, Jamnagar: 56,000+ kg tracked across 13 forging parties.",
    card_tags: ["Manufacturing ERP", "Custom Software", "Spring Boot", "React"],
    cover_image_url: `${IMG}/hero-card.webp`,
    share_image_url: `${IMG}/hero-banner.webp`,
    eyebrow: "Case study · Manufacturing ERP",
    hero_stats: [
      { value: "56,000+ kg", label: "Brass tracked through forging" },
      { value: "₹1.5 Cr+", label: "Orders processed" },
      { value: "250+", label: "Products in live stock" },
      { value: "16", label: "Modules on one login" },
    ],
    snapshot: [
      { label: "Industry", value: "Brass manufacturing (bath and sanitary fittings)" },
      { label: "Location", value: "Jamnagar, Gujarat" },
      { label: "Service", value: "Custom ERP development" },
      { label: "Timeline", value: "Built in 2–3 months, live since March 2026" },
      { label: "Platform", value: "Web app with multiple user roles and role-based access" },
    ],
    outcomes: [
      { value: 95.5, suffix: "%", label: "Of the brass sent to forging parties is already back in the factory", note: "53,771 of 56,279 kg. The other 2,508 kg is visible party by party." },
      { value: 13, suffix: "", label: "Reports ready in one click", note: "Month-end party statement: 2 days → 1 click" },
      { value: 184, suffix: "", label: "Orders across 2 floors and 100+ customers", note: "₹1.4 Cr+ of stock tracked alongside them" },
    ],
    overview: [
      "A brass unit does not work like a trading business. Metal is bought, sent out, returned and sold by weight, and much of it spends weeks outside the factory with forging parties, job workers and chrome platers. Before the ERP, Parmeshwari tracked all of this in notebooks and Excel. Off-the-shelf ERPs count pieces and had no place for any of it.",
    ],
    challenges: [
      "Brass wire goes to forging parties and comes back as chhol (brass turnings), finished goods and rejection",
      "Job work and chrome plating involve packaging weight, rejection and part returns",
      "Stock is weighed in kilograms, but customers order in pieces",
      "Dues are spread over many customers, some older than the software",
    ],
    solutions: [
      "Every challan is entered as outward or inward. The system keeps a running balance per party and prints the khatu (party account)",
      "Net return, rejection and job pay are calculated automatically",
      "Every product shows kg and pieces together. Dispatch deducts stock on its own",
      "Opening balance per party, oldest bill cleared first, old and current dues shown separately",
    ],
    pair_results: [
      "13 parties and 56,000+ kg tracked, with any party in minus flagged on screen",
      "One card shows a job from dispatch to plating, with the pay already worked out",
      "250+ products with live stock and low-stock alerts",
      "A running statement for 100+ customers in one click",
    ],
    highlight:
      "We kept the factory's own words on every screen and report. Chhol (brass turnings), Tayar Maal (finished goods), Aaglu Khate (previous balance) and Chalu Khate (current month) appear exactly as the staff say them, so nobody had to learn ERP vocabulary.",
    screens: [
      { src: `${IMG}/inventory.webp`, title: "Ground Floor Inventory", caption: "Stock in kilograms and pieces, with low-stock alerts", alt: "Parmeshwari ERP stock inventory screen showing products in kilograms and pieces with low-stock alerts" },
      { src: `${IMG}/subcontracting.webp`, title: "Subcontracting order card", caption: "One job from dispatch to chrome plating, with rejection deducted from job pay", alt: "Parmeshwari ERP subcontracting job card from dispatch to chrome plating with job pay worked out" },
    ],
    modules: ["Dashboard", "Orders", "Invoices", "Payment Reminder", "Party Master", "Inventory", "Item Master", "Purchase", "Rejection", "Forging", "Casting", "Subcontracting and Chrome Plating", "Scrap", "Electric", "Cashflow", "Users and Roles"],
    /* Name and designation from the owner (chat, 22 Nov 2026); wording drafted by
       Codelix from the owner's points. The client should approve it before launch. */
    quote_text:
      "We used to lose track of brass once it went to the forging parties. Now every kilo is visible in one place, so there is no product loss and we know exactly what we own.",
    quote_name: "Ankit Mungra",
    quote_role: "Director, Parmeshwari Brass Industries",
    cta_line: "Does your material leave the factory before it is finished?",
    cta_body: "Tell us how your metal, fabric or stock moves. We will show you what a system built around it looks like.",
    published_at: "2026-11-17",
  },
  /* From "Ishita-Industries-ERP-Case-Study.docx" (17 Nov 2026). Left out as
     [to be supplied]: the 4th result and the "paper chitthis and Excel"
     line. The doc's "18 modules · 160+ API endpoints…" and "70 database
     updates" lines are left out, as the owner asked for Parmeshwari. The
     doc says not to use the Attendance screen; the owner asked for it in chat. Laid out in the
     same sections as Parmeshwari (owner's request): the order steps and the
     two "beyond the order" cards are rows of the table, the highlight box
     uses the doc's language and local-words facts instead of the engineering note, the four-phase section is removed and the timeline set to "Built in 3 months, live since June 2026" (owner, in chat), and the "Who uses it"
     snapshot fact are left out. */
  {
    slug: "ishita-industries-client-portal-erp",
    hero_illustration: "/case-studies/ishita/hero-banner.webp",
    title: "An ERP with a client portal: 185 orders in four months, each tracked from plating to dispatch.",
    description:
      "Ishita Industries has made brass and metal components in Jamnagar since 1994. Codelix built its company website, then an ERP with a client portal. Customers raise orders from their own login and follow every line to dispatch, while the office runs stock, job work and weekly wages from the same system.",
    meta_description:
      "Custom ERP with a client portal for a Jamnagar brass parts maker: customers order online and follow every line from plating to dispatch.",
    seo_title: "Brass Parts ERP with Client Portal | Codelix Case Study",
    category: "Custom Software Development",
    industry: "Manufacturing",
    tags: ["Client Portal", "ERP", "Spring Boot", "React"],
    tools: ["Java 21", "Spring Boot 3.5", "PostgreSQL", "React 19", "Vite", "Tailwind CSS", "OpenAPI", "JWT auth", "Electron"],
    card_title: "Brass Parts ERP + Client Portal",
    card_description: "Ishita Industries, Jamnagar: 185 portal orders in the first four months, each followed to dispatch.",
    card_tags: ["Client Portal", "Custom Software", "Spring Boot", "React"],
    cover_image_url: "/case-studies/ishita/hero-card.webp",
    share_image_url: "/case-studies/ishita/hero-banner.webp",
    eyebrow: "Case study · ERP with client portal",
    hero_link: { label: "Follow one order", href: "#challenges" },
    hero_stats: [
      { value: "550+", label: "Portal orders a year at the current pace" },
      { value: "700+", label: "Order lines, each tracked to dispatch" },
      { value: "680+", label: "Chitthis (job slips) issued for plating and finishing" },
      { value: "100%", label: "Of customers and vendors have their own login" },
    ],
    snapshot: [
      { label: "Industry", value: "Brass hardware and components manufacturing" },
      { label: "Location", value: "Jamnagar, Gujarat" },
      { label: "Service", value: "Custom ERP, client portal and company website" },
      { label: "Timeline", value: "Built in 3 months, live since June 2026" },
      { label: "Platform", value: "Web app with an admin console and a client portal, plus a small Windows app on the factory PC for attendance" },
    ],
    outcomes: [
      /* different numbers from the hero strip (owner's request), all from the doc */
      { value: 172000, suffix: "+", label: "Pieces on order, each followed from approval to dispatch", note: "Spread over 700+ order lines, each showing its own stage" },
      { value: 57000, suffix: "+ kg", label: "Sent out for plating and finishing on job slips", note: "Covered by 680+ chitthis, with every return weighed against its slip" },
      { value: 185, suffix: "", label: "Portal orders in the first four months", note: "Approving one creates the factory order, so nothing is typed twice" },
    ],
    overview: [
      "A hardware order is never one item. Each line is a size, a finish and a packing style, and it passes through several hands before it leaves the factory. This is the path one order takes now.",
    ],
    pairs_heads: { label: "How It Works", heading: "How one order moves, and what else runs on it.", cols: ["Step", "How it works", "Result"] },
    challenges: [
      "The customer raises it, and the office approves it once",
      "Lines go out for plating on a chitthi (job slip), and returns are weighed against it",
      "Dispatch, and the customer sees it",
      "A price and packing sheet for every customer",
      "From the attendance machine to weekly wages",
    ],
    solutions: [
      "From their own login, the customer picks a size, a finish and a quantity in cartons, boxes or pieces. The catalogue shows the sizes and packing agreed with that customer. Approval records the metal rate agreed and turns the request into a factory order, with that customer's packing and sticker count already filled in",
      "Lines for the same item can be merged into one lot. Net weight, pieces, stickers and cartons are worked out from the gross weight, and the slip prints the party and finish in English, Hindi and Gujarati. Each return is recorded with its ghati (weight loss) and cannot exceed what went out, and a line that is only partly sent shows how many pieces still have to go",
      "Every line shows how much is approved, in plating, ready to dispatch and dispatched, in kg and in pieces. The customer reads the same stages in the portal",
      "Packing per box and per carton for every size, and thirteen finish prices. The office types one base price and the other twelve fill in by formula, with a customer's own formula where one has been agreed. An existing Excel price list can be imported as it is, including cells written as a base price plus a difference",
      "A small app on the factory PC sends every punch from the face-scan machine to the ERP, and catches up without duplicates after a power or internet cut. Hours are counted on a 7 AM to 7 AM day, so a night shift stays in one day. Weekly pay is worked out with any upad (salary advance) already deducted",
    ],
    pair_results: [
      "185 orders in the first four months. Nobody types an order a second time",
      "680+ slips covering 57,000+ kg",
      "700+ order lines followed this way",
      "343 sizes on one customer's sheet",
      "Every punch and every shift in one monthly register",
    ],
    highlight:
      "Every chitthi prints the party and the finish in English, Hindi and Gujarati, and the system uses the factory's own words: chitthi (job slip), ghati (weight loss), upad (salary advance) and peti (crate).",
    screens: [
      { src: "/case-studies/ishita/my-orders.webp", title: "The customer's My orders page", caption: "Each line with its stage: approved, in plating, ready to dispatch, dispatched", alt: "Ishita client portal My orders page showing each order line's stage from approval to dispatch" },
      { src: "/case-studies/ishita/order-sheet.webp", title: "The order sheet for one customer", caption: "Stock in hand, pieces sent for plating, dispatched and pending for every line", alt: "Ishita ERP order management sheet showing stock, plating and dispatch for every order line" },
      { src: "/case-studies/ishita/attendance.webp", title: "Attendance and wages", caption: "Punches from the face-scan machine, turned into weekly pay", alt: "Ishita ERP attendance screen with today's punches, weekly pay and the monthly register" },
    ],
    modules: ["Dashboard", "Party Master", "Category Master", "Stock Master", "Orders", "Export Invoices", "Packing Invoice", "Purchase Bills", "Sales Bills", "Job Work", "Gres", "In-house Plating", "Outside Job Work", "Outside Gres", "Attendance and Payroll", "Client Management", "Client Portal", "Settings"],
    /* Name and designation from the owner (chat, 22 Nov 2026); wording drafted by
       Codelix from the owner's points. The client should approve it before launch. */
    quote_text:
      "Orders now move from approval to dispatch much faster, and customers track them on their own. We deliver sooner and spend far less time on follow-up calls.",
    quote_name: "Raj Ajudiya",
    quote_role: "Director, Ishita Industries",
    cta_line: "Do your customers still phone to ask where their order is?",
    cta_body: "Show us how orders reach you today. We will show you what it looks like when customers can raise and follow them on their own.",
    published_at: "2026-11-17",
  },
  /* From "Hitech-Construction-ERP-Case-Study.docx" (18 Nov 2026), in the same
     sections as Parmeshwari and Ishita. Results use doc numbers that are not
     already in the hero strip (owner's rule from Ishita). The before/after
     table is the doc's own; the ledger paragraph is the highlight box. Left
     out: "Who uses it" (5 snapshot boxes), the stack summary line, the
     engineering note, the "ledger" and "three helpers" blocks,
     and the Attendance screen (no image supplied). The quote follows the owner's points
     (chat, 22 Nov 2026); the client should approve it before launch. */
  {
    slug: "hitech-construction-erp",
    hero_illustration: "/case-studies/hitech/hero-banner.webp",
    title: "One construction ERP replaced four apps and a tender spreadsheet.",
    description:
      "Hi-Tech Construction is a Rajkot contractor that builds roads, pipelines and water works on government tenders. It ran accounts, site management, payroll and tasks in four separate apps, and tenders in Excel. Codelix rebuilt all five as one system for its two firms and moved the old data across, balance for balance.",
    meta_description:
      "Construction ERP for a Rajkot tender contractor: tenders, sites, payroll and accounts moved from five tools into one system, every balance migrated.",
    seo_title: "Construction ERP Software, Rajkot | Codelix Case Study",
    category: "Custom Software Development",
    industry: "Real estae and construction",
    tags: ["Construction ERP", "Spring Boot", "Next.js", "Data Migration"],
    tools: ["Java 21", "Spring Boot 4", "PostgreSQL 16", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Docker"],
    card_title: "Construction ERP for a Tender Contractor",
    card_description: "Hi-Tech Construction, Rajkot: four apps and a tender spreadsheet replaced by one ERP.",
    card_tags: ["Construction ERP", "Custom Software", "Spring Boot", "Next.js"],
    cover_image_url: "/case-studies/hitech/hero-card.webp",
    share_image_url: "/case-studies/hitech/hero-banner.webp",
    eyebrow: "Case study · Construction ERP",
    hero_link: { label: "See what it replaced", href: "#challenges" },
    hero_stats: [
      { value: "5 → 1", label: "Tools replaced by a single login" },
      { value: "140", label: "Screens across 17 modules" },
      { value: "88", label: "Built-in reports" },
      { value: "58,596", label: "Checks on moving day, with zero mismatches" },
    ],
    snapshot: [
      { label: "Industry", value: "Civil and infrastructure contracting on government tenders" },
      { label: "Location", value: "Rajkot, Gujarat, with sites across Saurashtra" },
      { label: "Service", value: "Custom ERP, data migration from the old tools, and a companion mobile app for attendance" },
      { label: "Timeline", value: "Started July 2026, live since August 2026, with new modules added through November" },
      { label: "Platform", value: "Web app, with a mobile app for punch-in and location" },
    ],
    outcomes: [
      { value: 228, suffix: "", label: "Party balances carried over and matched to the paisa", note: "495 bills and 2,328 transfers moved into the new books" },
      { value: 329, suffix: "", label: "Tenders in one pipeline", note: "Built from 437 rows of the old Excel register" },
      { value: 721, suffix: "", label: "BOQ lines moved across from 20 projects", note: "With 922 progress updates and 5,117 material entries" },
    ],
    overview: [
      "A contractor on government work lives in several worlds at once: the tender desk, the site, the store, the wage register and the books. Hi-Tech had a different tool for each. Nothing connected them, so the same tender, bill or salary lived in more than one place. Now there is one login for two firms, and a coloured strip on the screen shows whose books are open.",
    ],
    pairs_heads: { label: "Before → After", heading: "What each old tool became.", cols: ["Before", "Now, inside one ERP", ""] },
    challenges: [
      "Tenders: an Excel workbook",
      "Sites and BOQ: a site-management app",
      "Purchases: the same site app",
      "Stores: the same site app",
      "Attendance and payroll: a payroll app",
      "Accounts: an accounting app",
      "Tasks: a task app",
    ],
    solutions: [
      "A pipeline board with stage rules and EMD (bid deposit) tracking. A won tender becomes a project with its BOQ (bill of quantities) in one step",
      "A project workspace with 13 tabs: BOQ, targets, daily progress, material, staff, attendance, files and more",
      "A request for quotation goes to suppliers as a link they answer without logging in. Quotes are compared side by side and the purchase order is raised in one click",
      "Central and site stores. Stock is worked out from every receipt, issue and transfer, and cannot go below zero",
      "Punch-in with selfie, GPS and face match inside the site boundary. Payroll with PF, ESIC, professional tax and TDS",
      "Invoices, bills, payments, cash and bank, with 35 reports. Salaries and advances from payroll post into the books on their own",
      "Tasks, recurring checklists and approvals, tied to the same people and projects",
    ],
    highlight:
      "Open a party, an item, a bank account, a vendor, a staff member, a store or a machine, and its history is already there: every document that touched it, in order, with what is still owed or still in stock. Nobody has to ask the accounts desk for a statement.",
    /* the one extra section, approved by the owner in chat */
    moving_day: {
      intro: "Replacing five tools is half the job. The other half is the years of work stored inside them. We moved it across in slices, rehearsed the move on a copy first, and checked every figure before anyone logged in.",
      steps: [
        { title: "Rehearse on a copy", text: "The evening before, the whole move was run end to end on a restored backup." },
        { title: "Load all or nothing", text: "Each slice went in as a single step with a guard on it. If one existing task, payroll or tender record had changed, the load would have undone itself." },
        { title: "Check every figure", text: "58,596 field checks came back with zero mismatches, and all 228 party balances matched the old books to the paisa." },
        { title: "Switch before the working day", text: "The first and largest load took eight minutes, in the early morning, before the office opened." },
      ],
      moved: [
        { value: "20", what: "Projects, with 721 BOQ lines and 922 progress updates" },
        { value: "5,117", what: "Material entries" },
        { value: "495", what: "Bills, with 2,328 transfers between parties" },
        { value: "329", what: "Tenders from the Excel register" },
        { value: "26", what: "Machines, with 12,280 hours of usage" },
        { value: "1,646", what: "Files, plus 915 attendance photos" },
      ],
    },
    screens: [
      { src: "/case-studies/hitech/project-workspace.webp", title: "Project workspace", caption: "One site at a glance: progress, money billed and spent, people on site today", alt: "Hi-Tech construction ERP project workspace with progress, billing, spend and headcount for one site" },
      { src: "/case-studies/hitech/party-ledger.webp", title: "Party ledger", caption: "Every bill and payment for one party, with what is still to collect or pay", alt: "Hi-Tech construction ERP party ledger listing bills and payments with balances" },
    ],
    modules_title: "17 modules, one login. The main ones:",
    modules: ["Tenders", "Projects", "Procurement", "Warehouse", "Equipment and Assets", "Payroll", "Accounts", "Tasks", "Approvals", "Files", "Audit", "Users and roles"],
    /* Name and designation from the owner (chat, 22 Nov 2026); wording drafted by
       Codelix from the owner's points. The client should approve it before launch. */
    quote_text:
      "With AI filling in bills across procurement, BOQ and accounts, the manual typing is gone. My team saves time every day, and our figures are right the first time.",
    quote_name: "Jay Poshiya",
    quote_role: "Director, Hi-Tech Construction",
    cta_line: "Paying for four apps that do not talk to each other?",
    cta_body: "Tell us which tools you run today. We will show you what they look like as one system, with your own data already in it.",
    published_at: "2026-11-18",
  },
];
