/* What is true of ONE service in ONE city: the part of a city page that no
   other city page shares. Without it the 28 pages were 89% the same text and
   Google left most of them out of its index. Never copy an entry to another
   city, and never name a client here: real local projects are in
   LOCAL_PROJECTS below.

   need: the local problem · first: what to build first [title, body]
   faqs: questions only this city's buyers ask [question, answer] */
export const LOCAL = {
  website: {
    ahmedabad: {
      need: "Ahmedabad buyers compare several suppliers before they call one. A pharma distributor, a mill on Narol Road and a SaaS founder on SG Highway all get checked online first, usually on a phone and usually against three or four competitors in the same city. A site that loads slowly, hides its products in a PDF or gives no sign of a real office loses that comparison before anyone picks up the phone.",
      first: [
        ["Product pages buyers can search", "Each product or fabric gets its own page with specifications and photos, so it can be found on Google by name instead of sitting inside a brochure."],
        ["Separate paths for trade and retail", "Wholesale buyers get minimum quantities and a quote form. Retail visitors get prices and a cart. Neither has to read past the other."],
        ["Proof that you are established", "Factory photos, certificates, GST details and office location in one place, because a buyer outside Gujarat cannot visit before the first order."],
        ["Enquiries that reach sales the same hour", "Forms and WhatsApp clicks go to the right salesperson and are logged, so no lead waits in a shared inbox."],
      ],
      faqs: [
        ["Can we meet your web team in Ahmedabad?", "Yes. Our main office is at PNTC on Times of India Press Road in Vejalpur. The first meeting, the design review and the handover can all happen there, or at your own office in the city."],
        ["Our Ahmedabad company already has a website. Do we need a new one?", "Not always. We check speed, mobile layout and which pages bring enquiries first. If the base is sound, we improve it. If it cannot be edited or loads slowly on a phone, a rebuild usually costs less than repeated repairs."],
      ],
    },
    surat: {
      need: "Surat sells by the design. New saree and dress-material designs come out every few days, and by the time a printed catalogue reaches a buyer in Kolkata or Chennai, half of it is sold out. Most traders in the Ring Road markets send photos on WhatsApp instead, which means every buyer sees a different set and nobody can search it. A website earns its place here only if adding fifty new designs is quick.",
      first: [
        ["Catalogue upload in bulk", "Add a day's designs together with set size, fabric and price, straight from a phone, and mark a design sold out in one tap."],
        ["Prices shown only to approved buyers", "Trade rates stay hidden until you approve a buyer's account, so competitors in the same market cannot read your price list."],
        ["Certificate pages for diamonds", "Each stone gets a page with its grading details and video, shared as a private link with one buyer rather than posted openly."],
        ["Project pages for builders", "Floor plans, progress photos and a site-visit form for each scheme in Vesu, Pal or Dindoli, kept up to date by your own sales office."],
      ],
      faqs: [
        ["Can buyers place full-set orders on the website?", "Yes. We set the order quantity to your set or bundle size, so a buyer cannot order two pieces from a set of eight. The order reaches your team with the design numbers, GST details and transport preference filled in."],
        ["We sell on WhatsApp already. Why would a Surat trader need a website?", "WhatsApp works for buyers who already know you. A website brings the ones who don't, and gives your regular buyers one place to see what is in stock. Every design still has a WhatsApp button, so nothing about how you close orders has to change."],
      ],
    },
    rajkot: {
      need: "A purchase engineer looking for a machined part does not search for a company name. They search for a process, a material and a tolerance. Many Rajkot units make excellent parts and have a website that says only \"quality products since 1995\". Their machine list, inspection equipment and size range, the details that win an RFQ, are missing, so the enquiry goes to a supplier in Pune or Coimbatore who wrote them down.",
      first: [
        ["Capability pages by process", "One page each for CNC turning, forging, casting or grinding, with size range, materials and tolerances, so engineers find the exact work you do."],
        ["An RFQ form that takes drawings", "Buyers attach a drawing, choose material and quantity, and your estimating team receives everything needed to quote at once."],
        ["Machine and inspection list", "Your machines, CMM and testing equipment laid out clearly, because this is the first thing an OEM's supplier-approval team asks for."],
        ["Wholesale jewellery catalogue", "For imitation jewellery makers: design-wise photos, minimum order and plating options, with rates shown only to approved traders."],
      ],
      faqs: [
        ["Can the site help a Rajkot manufacturer get export enquiries?", "It can help. Export buyers need specifications in clear English, metric and imperial sizes, certificates and packing details. We build those pages so they can be found by part and process. No agency can promise a number of enquiries."],
        ["Do we need product photography before starting?", "No. Clear phone photos on a plain background are enough to begin. We tell you which parts to shoot and at what angle, and you can replace them with studio photos later without touching the design."],
      ],
    },
    jamnagar: {
      need: "Most of Jamnagar's brass parts leave the city, and many leave the country. The buyer is often an importer who will never visit Dared or Shankar Tekri, so the website does the job a factory visit would. They look for thread types, alloy grades, plating options and proof that you export regularly. A page that says \"all types of brass parts\" gives them nothing to put in a purchase order.",
      first: [
        ["Part catalogue by size and thread", "Inserts, fittings, terminals and turned parts listed with dimensions, alloy and finish, so a buyer can match them against their own drawing."],
        ["Export details up front", "Packing, minimum quantity, lead time and the documents you supply, answered before the first email instead of after the fifth."],
        ["An enquiry list, not a single form", "Buyers add several parts and quantities to one request, the way brass orders are actually placed."],
        ["An online store for bandhani", "For Jamnagar's bandhani makers: one-piece stock, clear fabric details and shipping across India, with UPI and card payments."],
      ],
      faqs: [
        ["Do you have an office in Jamnagar?", "Yes. Our Jamnagar office is at A-9, Bhakti Yog, Mehulnagar Telephone Exchange. You can meet us there, and the build itself is done with our Ahmedabad team."],
        ["Have you built websites for Jamnagar companies?", "Yes. We built the company website for Ishita Industries, a Jamnagar maker of brass and metal components since 1994, followed by its ERP and client portal. The case study is on this page."],
      ],
    },
    morbi: {
      need: "A tile buyer thinks in size, finish and look: 600x1200, glossy, marble. Morbi factories launch new series constantly, yet most of their sites show a few room photos and a catalogue PDF too heavy to open on a phone. Dealers in other states then ask for the same photos again on WhatsApp. Overseas buyers, who compare a dozen Morbi suppliers in one sitting, simply move on to the next tab.",
      first: [
        ["Filters by size, finish and series", "Visitors narrow hundreds of tiles to the ten they want in seconds, on a phone, without downloading anything."],
        ["Packing details for every tile", "Pieces per box, coverage, box weight and boxes per pallet on each product page, because importers calculate a container before they ask the price."],
        ["Room previews", "The same tile shown on a floor, a wall and a bathroom, so a dealer can show it to a customer straight from your page."],
        ["Dealer locator by state", "Retail visitors are sent to the nearest dealer, so the factory stops answering single-bathroom enquiries."],
      ],
      faqs: [
        ["How do we add a new tile series to the website?", "From the admin panel. Upload the images, choose the size, finish and series, and the pages, filters and downloads update themselves. Your own team can add a full series without calling us."],
        ["Can the site work for overseas tile buyers?", "Yes. We show sizes in millimetres and inches, container loading quantities and your export ports, and keep images light so pages open quickly on slower connections abroad."],
      ],
    },
    vadodara: {
      need: "Vadodara's manufacturers sell to careful buyers: EPC contractors, utilities, refineries and pharma plants. These buyers shortlist on documents, and they read the website the way they would read a vendor form. Which standards do you follow? What is the largest vessel or transformer you have built? Which approvals do you hold? A company in Makarpura or Savli that answers those clearly gets onto the bid list. One with a slideshow and a phone number does not.",
      first: [
        ["Project reference pages", "Completed jobs with capacity, material and scope, listed without client names where your contract requires it."],
        ["Technical data sheets, organised", "Data sheets and safety sheets listed by grade or model, always the current version, with a record of who downloaded which."],
        ["A vendor-registration page", "Certificates, approvals, turnover range and factory details on one page your sales team can send with every bid."],
        ["Course and admission pages", "For the city's colleges and training institutes: fees, eligibility and dates by course, with an enquiry form for each."],
      ],
      faqs: [
        ["Can you handle content that is this technical?", "Yes, with your engineers. We interview the person who knows the product, draft the page and send it back for checking. Nothing technical is published until your team has approved it."],
        ["Can some Vadodara documents stay private?", "Yes. Drawings, approvals and price lists can sit behind a login or be released only after you approve a request, while the public pages stay open to Google."],
      ],
    },
    gandhinagar: {
      need: "In Gandhinagar the website is often read by someone deciding whether to trust you: an investor, a regulator, a parent or a senior hire. A GIFT City firm needs to state plainly what it is registered to do. A school in Kudasan needs parents to find fees and admission dates without phoning. A software company in Infocity is judged by engineers who will notice a slow page. Clear facts matter more here than large banners.",
      first: [
        ["A clear regulated-business page", "Registration details, disclosures and grievance contacts in one place, written with your compliance officer and simple to update."],
        ["Admissions that run online", "Enquiry, document upload and visit booking for schools and institutes, with each application's status visible to your office."],
        ["Careers pages that attract applicants", "Open roles, the team and how you work, with applications going into one list rather than an inbox."],
        ["Product pages for software firms", "What it does, who it is for and a demo booking, built to load fast for visitors in any country."],
      ],
      faqs: [
        ["Do you come to Gandhinagar for meetings?", "Yes. Gandhinagar is close to our Vejalpur office, so discovery sessions and design reviews can happen at your office in GIFT City, Infocity or any sector."],
        ["Can you build a website for a school or college in Gandhinagar?", "Yes. We build admission enquiry forms, fee and course pages, notices and event galleries that office staff can update themselves. If you also need fees and attendance managed, that can be added later as separate software."],
      ],
    },
  },
  software: {
    ahmedabad: {
      need: "Ahmedabad companies rarely start from nothing. There is Tally for accounts, an old desktop program for orders, three Excel files only one person understands, and WhatsApp for everything else. The work gets done because experienced staff hold it together. The trouble shows when the business adds a second unit in Sanand or Changodar, or when that one person takes leave. Custom software is worth building at that point, around the steps that depend on memory today.",
      first: [
        ["One order record from enquiry to dispatch", "Sales, stores and dispatch see the same order and its status, so nobody has to ring the factory to answer a customer."],
        ["Approvals that leave a trail", "Discounts, purchase requests and credit limits approved on a phone, with the name and time recorded against each one."],
        ["A distributor portal", "Pharma and FMCG distributors place orders, see schemes and download invoices themselves, at any hour."],
        ["A first version for startups", "One core workflow, sign-up and payments, released early so real users decide what comes next."],
      ],
      faqs: [
        ["Can your developers work from our Ahmedabad office?", "For workshops, testing and go-live, yes. We visit your office or factory as the project needs. Day-to-day development happens at our Vejalpur office, with a working demo every two weeks."],
        ["Can you replace the old desktop software our Ahmedabad unit uses?", "Yes. We first list what it does and export its data, then move one function at a time. Both systems run side by side until your staff confirm that the figures match."],
      ],
    },
    surat: {
      need: "A Surat textile order touches a trader, a dyeing mill, an embroidery unit, a stitching contractor and a transporter, often within two weeks. Each keeps its own slip. When a buyer asks where the goods are, someone makes four phone calls. In diamonds the pattern is the same with smaller packets and larger values: a parcel changes hands many times a day, and a paper kapan register is the only proof of who holds it.",
      first: [
        ["Challan tracking across job workers", "Every lot sent out for dyeing, embroidery or stitching shows its quantity, date and shortage, by party and by day."],
        ["Agent and commission accounts", "Orders booked by each agent, payments received and commission due, worked out without a separate notebook."],
        ["Packet movement for diamond units", "Issue and return scanned at every process, with weight loss recorded against the worker and the stage."],
        ["Site-visit and booking tracker", "Builders see each lead, visit, booking and payment due, whether it came from a broker, a hoarding or a website."],
      ],
      faqs: [
        ["Will karigars and job workers have to learn software?", "Mostly no. Your own supervisor scans or enters the challan. Where a worker needs to confirm something, it is one screen with large buttons, in Gujarati or Hindi."],
        ["Do you visit Surat during the project?", "Yes, when it helps. We travel for the first process study and for go-live. In between, we hold video calls and share a working demo every two weeks."],
      ],
    },
    rajkot: {
      need: "Rajkot's workshops run on job work. A shaft may be turned in one shed, heat-treated in another and ground in a third before it comes back for inspection. The owner knows roughly where everything is, but not the exact quantity, the rejection at each vendor or the true cost of the part. When an OEM asks for traceability on a batch delivered four months ago, the answer is in a drawer, if it exists.",
      first: [
        ["Vendor-wise job-work ledger", "Pieces sent, received, rejected and pending at each outside process, matched to the challan and the vendor's bill."],
        ["Quotation builder", "Material weight, machine hours and process rates turned into a consistent quote, with past quotes for the same part in view."],
        ["Batch traceability", "From a dispatched box back to its heat number, inspection report and operator, in a few clicks rather than an afternoon."],
        ["Dealer orders and warranty", "For pump and motor makers: dealers order online, register serial numbers and raise service requests in one place."],
      ],
      faqs: [
        ["Have you built software for a Rajkot business?", "Yes. Hi-Tech Construction, a Rajkot tender contractor, replaced four separate apps and a tender spreadsheet with one system from us. The case study is on this page."],
        ["Can the software run on the shop floor in Rajkot GIDC areas?", "Yes. Shop-floor screens are made for a basic Android phone or a shared tablet. Entries are kept short, and where the network is weak the app can save them and send them later."],
      ],
    },
    jamnagar: {
      need: "Brass is bought by the kilo and sold by the piece, and that one fact breaks most ready-made software. Between the two sit casting, extrusion, turning, plating and a scrap return worth real money. If weights are not reconciled at every stage, a Jamnagar unit cannot say whether a large export order made a profit. Companies serving the refinery have another gap: gate passes, manpower and contract bills spread over separate files for each shutdown.",
      first: [
        ["Kilo-to-piece reconciliation", "Metal issued, pieces received, scrap returned and the difference, for every process and every job worker."],
        ["A buyer portal", "Your customers place orders and see each line move from approval to plating to dispatch, instead of emailing to ask."],
        ["Export order file", "Proforma, packing list, inspection photos and shipping documents held together under one order number."],
        ["Contract manpower records", "Attendance, skill, safety training and billing by contract, for firms working inside industrial plants."],
      ],
      faqs: [
        ["Which Jamnagar companies have you built software for?", "Two are published. Parmeshwari Brass Industries runs both of its factory floors on our ERP. Ishita Industries uses our ERP with a client portal that took 185 orders in its first four months. Both case studies are on this page."],
        ["Can we meet your team in Jamnagar?", "Yes. We have an office at Mehulnagar Telephone Exchange in Jamnagar, so process study, training and go-live can be done in person."],
      ],
    },
    morbi: {
      need: "A Morbi factory can produce more tiles in a day than its office can keep track of. The same design leaves the kiln in several shades and grades, and a dealer who receives two shades in one order sends it back. Sales teams promise stock from a morning Excel sheet that was wrong by noon. The most useful software here is rarely the largest. It is the one that tells the salesperson what is truly in the godown, by shade, right now.",
      first: [
        ["Live stock by shade and grade", "Sales see available boxes by size, design, shade and grade, and can hold stock against an order while the dealer confirms."],
        ["Truck and loading planner", "Orders grouped by route and weight, with a loading slip, so fewer trucks wait at the gate."],
        ["Sample tracking", "Who received which sample, what it cost and whether it became an order, for both domestic and export teams."],
        ["Dealer claims", "Breakage and shade complaints raised with photos, checked by quality and settled as a credit note."],
      ],
      faqs: [
        ["Can the software connect to our kiln or sorting line?", "Often, yes. If the machine can export a file or offers a network connection, we can read its counts. We check your exact model during the process study and tell you honestly if manual entry would be more reliable."],
        ["Can Morbi exporters and domestic sales use one system?", "Yes. Both work from the same stock, with separate price lists, currencies and documents, so an export container and a local truck cannot be promised the same boxes."],
      ],
    },
    vadodara: {
      need: "Vadodara's engineering and chemical firms live with audits. A customer inspector, a certification body or a pharma client may ask for the record behind any batch or weld, and expects it in minutes. Many plants still keep those records on signed paper and retype them for reports. The risk is not only lost time. A missing signature or an old procedure copy can hold up an entire dispatch at the gate.",
      first: [
        ["Inspection records at the source", "Readings and photos entered at the machine or weld, tied to the job number, with the approval recorded."],
        ["Document control", "One current version of each drawing and procedure, and a list of who has read it. Old copies are withdrawn."],
        ["Project progress for clients", "EPC customers log in to see stage completion, inspection dates and pending approvals on their own order."],
        ["Service-call system", "For transformer and switchgear makers: serial number, warranty, visit report and spares used, for every call."],
      ],
      faqs: [
        ["Is the software validated for regulated plants?", "We build audit trails, access control and electronic records, and support your quality team with test documents. Formal validation and certification stay with your organisation and its auditor. We don't claim them on your behalf."],
        ["Can it work alongside the ERP our Vadodara plant already has?", "Yes. Many projects add only what the ERP lacks, such as inspection or service, and exchange data with it. We check what your ERP allows before quoting."],
      ],
    },
    gandhinagar: {
      need: "Software in Gandhinagar is usually judged on control as much as features. A GIFT City firm must be able to show who changed a client record and when. An institute handles student and parent data that should not sit in shared spreadsheets. Product companies in Infocity have a different need: more hands on a codebase that already exists, without slowing the team that built it.",
      first: [
        ["Client onboarding with an audit trail", "Documents, checks and approvals in order, with each action recorded against a named user."],
        ["Role-based dashboards", "Management, operations and compliance each see their own figures, drawn from the same data."],
        ["Student records in one place", "Admission, fees, attendance and results linked to one student, with parents seeing only their own child."],
        ["Extra developers for product teams", "Our developers join your sprint, follow your code review and work in your repository."],
      ],
      faqs: [
        ["Do you sign an NDA with Gandhinagar fintech clients?", "Yes, before we see any document or data. For testing we use made-up records, so live customer data stays with you."],
        ["Can the software be hosted in India?", "Yes. We can deploy in an Indian cloud region or on your own server. Your compliance team decides the location, and we write it into the scope."],
      ],
    },
  },
  erp: {
    ahmedabad: {
      need: "Ahmedabad has almost every kind of factory, so no single ready-made ERP suits the city. A processing house in Narol needs shade and shrinkage. A formulation unit in Changodar needs batch and expiry. A fabricator in Vatva needs job costing. What they share is the month-end: two or three days of matching stock, production and Tally before the owner sees a figure. An ERP pays off when that number is ready each evening instead.",
      first: [
        ["Stock you can trust", "Start with inward, issue and closing stock at every location, checked against a physical count before anything else is added."],
        ["Production by lot or batch", "Fabric lots with shrinkage, or medicine batches with expiry, recorded as they move and not at the end of the week."],
        ["GST documents from dispatch", "Invoice, e-invoice and e-way bill made from the dispatch entry, so the same details are never typed twice."],
        ["Owner's daily summary", "Sales, production, collections and pending orders in one view on the phone every evening."],
      ],
      faqs: [
        ["Will you study our factory in Ahmedabad before quoting?", "Yes. We walk the process with your supervisors at the plant, whether that is Vatva, Naroda, Sanand or Changodar. The quote follows that visit, so it covers how you really work."],
        ["Can two Ahmedabad units with separate GST numbers use one ERP?", "Yes. Each unit keeps its own GST number, invoice series and stock. Transfers between them are recorded with the right document, and the owner sees both units together."],
      ],
    },
    surat: {
      need: "In Surat, stock is rarely in your own building. Grey fabric sits at the mill, dyed goods are with the embroidery unit, and finished pieces are out for folding. An ERP designed for a single warehouse shows all of that as missing. For diamond units the challenge is value: a fraction of a carat matters, and the yield on each rough parcel decides the profit. In both trades the system has to follow goods held by other people.",
      first: [
        ["Stock at every job worker", "Metres or pieces lying with each mill and unit, how long they have been there, and shortage against the agreed limit."],
        ["Grey to finished costing", "Fabric, dyeing, work, folding and commission added up for each design, so the selling rate is set with the cost in view."],
        ["Rough to polished yield", "Expected and actual weight for each parcel, by process, with labour charges calculated from the same entries."],
        ["Outstanding by broker and party", "Overdue bills grouped by broker and city, with reminders that go out on the dates you choose."],
      ],
      faqs: [
        ["Can the ERP handle Surat's job-work GST rules?", "Yes. Delivery challans, goods pending with job workers and the details needed for ITC-04 come from the same entries. Your accountant confirms the treatment for your business during setup."],
        ["Does it suit a trader with no factory?", "Yes. A trading setup leaves out production and covers purchase, stock, sales, broker commission and collections. You can add job work later if you begin your own processing."],
      ],
    },
    rajkot: {
      need: "Ask a Rajkot component maker what a part costs and you will usually hear last year's rate plus something for steel. Castings and forgings are bought by weight, machined by the hour and sold by the piece, so a small change in rejection or cycle time quietly removes the margin. The city's units are good at making the part. What the register cannot show is which customer, part or machine is losing money.",
      first: [
        ["True cost per part", "Raw weight, scrap value, machine time, outside processes and rejection, compared with the price you quoted."],
        ["Delivery-schedule planning", "OEM schedules turned into weekly work orders, with material shortages shown before the machine stands idle."],
        ["Foundry and heat records", "Melt, mould and rejection logged by heat, with chemistry and test results attached to the batch."],
        ["Serial numbers for pumps and motors", "Each unit traced from assembly and testing through to dealer sale, warranty and service."],
      ],
      faqs: [
        ["Have you done an ERP for a Rajkot company?", "Yes. We built a construction ERP for Hi-Tech Construction, a Rajkot tender contractor, covering tenders, sites, payroll and accounts in one system. The case study is on this page."],
        ["Is an ERP sensible for a 20-person workshop in Rajkot?", "Sometimes. If you have one machine shop and a few customers, a simple job-work and stock system may be enough, and we will say so. An ERP starts to make sense when several vendors, parts and schedules overlap."],
      ],
    },
    jamnagar: {
      need: "In a Jamnagar brass unit, metal is the money. Rod or honey scrap comes in at a rate that changes daily, passes through several job workers, and returns as parts, turnings and dust. A difference of one or two per cent, unexplained, can be more than the profit on the order. A standard ERP counts pieces and ignores the rest. Ours was shaped by two factories here, where every kilo has to be answered for.",
      first: [
        ["Weight account for each job worker", "Brass issued, parts and scrap received, allowed loss and balance, so settlement is a printout and not an argument."],
        ["Plating and rejection", "Pieces out for chrome or nickel, returned, rejected and reworked, with the job pay adjusted for each."],
        ["Metal rate in every quote", "The day's brass rate, scrap recovery and labour used to build the price, with the rate stored on the order."],
        ["Export paperwork from the order", "Commercial invoice, packing list with net and gross weights, and box labels produced from the same dispatch."],
      ],
      faqs: [
        ["Which brass factories in Jamnagar use your ERP?", "Parmeshwari Brass Industries runs forging, plating, stock and dispatch on it across two floors. Ishita Industries uses it with a portal where its own customers place and follow orders. Both are published case studies with screens."],
        ["Who trains our staff in Jamnagar?", "Our own team, in person, with an office in the city. Training is done on your data and in the language your floor staff use, and we stay close during the first weeks after go-live."],
      ],
    },
    morbi: {
      need: "Two things decide a Morbi tile plant's profit: fuel and first-quality percentage. Kilns run day and night, so a shift that slips from 95 to 90 per cent premium costs money long before anyone adds it up. Most plants record production, gas and grading on separate sheets. An ERP for a ceramic unit has to join those three, then carry the same grade and shade through to the box the dealer receives.",
      first: [
        ["Shift production with grading", "Boxes by size, design, shade and grade for each shift, with the premium percentage visible the same day."],
        ["Fuel and body cost per square metre", "Gas, power, clay and glaze use set against output, so an expensive week shows up during that week."],
        ["Shade-safe dispatch", "The system stops two shades of one design being loaded on the same order unless someone approves it."],
        ["Container and export documents", "Pallets, weight and cover worked out for each container, with invoice and packing list from the same screen."],
      ],
      faqs: [
        ["Do you have a published ERP case study from Morbi?", "Not yet. Our published factory case studies are from Jamnagar, and ceramic is one of the industries our Modulerse ERP serves. We can show you the ceramic modules on a call before you decide."],
        ["Can a Morbi plant go live without stopping production?", "Yes. We start with godown stock and dispatch, usually on a set date after a physical count. Production and costing follow while the plant keeps running as normal."],
      ],
    },
    vadodara: {
      need: "Vadodara plants tend to build to order: a pressure vessel, a transformer, a batch of a customer's own grade. Each job has its own drawing, bill of material and inspection plan, and may run for months. Monthly accounts then hide the truth, because a job can look profitable until its last invoice arrives. An ERP here has to be organised around the job or the batch, and it must hold quality records as carefully as costs.",
      first: [
        ["Job-wise cost, live", "Material, labour, outside work and site expense booked to each order, against the estimate you quoted."],
        ["Stage inspection and hold points", "Work cannot move forward until the required inspection is recorded, and the client's inspector can be shown the file."],
        ["Formula production for chemicals", "Batch size scaled from the recipe, with actual consumption, yield, test results and drum numbers recorded."],
        ["Billing by milestone", "Advance, stage and retention amounts tracked for each order, so money due on finished work is not forgotten."],
      ],
      faqs: [
        ["Can the ERP manage hazardous-material stock?", "Yes. Each material can carry its hazard class, storage location, licence limit and safety sheet, with an alert before a limit is crossed. Your safety officer sets the rules."],
        ["We use Tally at our Vadodara office. Can it stay?", "Yes. The plant works in the ERP, and sales, purchase and payment entries pass to Tally, so your accountant and auditor keep the books they know."],
      ],
    },
    gandhinagar: {
      need: "Gandhinagar covers two very different worlds. The estates at Kalol and Chhatral need the usual factory controls: material, work orders and dispatch. Offices in GIFT City and Infocity make nothing you can put on a shelf, yet still lose track of hours, renewals and unbilled work. Institutes have a third problem, with fees, hostels and payroll in separate files. The right system depends on which of these you are, so we begin with the process, not a module list.",
      first: [
        ["Timesheets that become invoices", "Hours or milestones approved by the manager and billed from the same record, so finished work isn't missed."],
        ["Contract and renewal register", "Client agreements, licence dates and filings with reminders, instead of a calendar on one person's laptop."],
        ["Fees and payroll for institutes", "Fee schedules, concessions, dues and staff salaries in one system, with receipts parents can download."],
        ["Material to dispatch for Kalol units", "Purchase, issue, work order and dispatch for small and mid-sized factories, with GST documents built in."],
      ],
      faqs: [
        ["Do service companies in Gandhinagar need an ERP?", "Often a smaller one. A services firm usually needs projects, timesheets, billing and HR, with no production or warehouse. You pay only for the modules you use."],
        ["Can you visit our plant in Kalol or Chhatral?", "Yes. Both are within reach of our Ahmedabad office, so the process study, staff training and go-live are done at your site."],
      ],
    },
  },
  app: {
    ahmedabad: {
      need: "Many app ideas in Ahmedabad come from established businesses, not only startups. A distributor wants retailers to order after shop hours. A hospital group wants fewer calls about appointments. A pharma company wants to know whether a visit really happened. In each case the app has to fit into work people already do, on the phone they already own. If it takes longer than a call, staff and customers go back to calling.",
      first: [
        ["Repeat order in two taps", "Retailers see their last order, change quantities and confirm, with their own rates and outstanding balance shown."],
        ["Field visits with proof", "Medical representatives record the visit, the location and the order in one step, even in a basement clinic with no signal."],
        ["Booking and reminders", "Customers choose a slot and receive reminders, and your reception sees the same calendar."],
        ["A founder's first release", "One main feature, working sign-in and analytics, released to a small group before you spend on the rest."],
      ],
      faqs: [
        ["Can we test the app in person in Ahmedabad?", "Yes. You get a test build on your own phone during development, and we can sit with your staff or customers in the city while they try it. That shows more than any survey."],
        ["Should our Ahmedabad business build an app or a mobile website?", "If people use it weekly, need alerts or work offline, an app makes sense. If they visit once or twice a year, a fast mobile website costs less and needs no download. We will tell you which fits."],
      ],
    },
    surat: {
      need: "Surat's textile markets already run on phones. The gap is between sending a photo and recording an order. Agents travel across India with samples, note orders by hand and send them back as voice messages. By the time the office types them in, the design may be gone. An app for Surat has to load hundreds of designs on an ordinary Android phone, show live stock, and work on a train between two cities.",
      first: [
        ["Design catalogue that works offline", "Agents carry the full catalogue on the phone, take orders without a network, and send them when the signal returns."],
        ["Alerts for new designs", "Retailers choose the fabrics and price range they buy, and hear about those only, so messages keep being read."],
        ["Private stone lists", "Diamond sellers share selected stones with one buyer, for a limited time, with screenshots blocked on Android."],
        ["Channel-partner app", "Brokers register a client, book a site visit and follow their commission for each project."],
      ],
      faqs: [
        ["Can the app work in Gujarati and Hindi?", "Yes. Agents, karigars and retailers can each choose their language. We write the screens in short, everyday words and check them with your own staff before release."],
        ["How do Surat traders stop rates leaking through an app?", "Rates appear only after you approve a login, each buyer sees their own price, and access can be removed at once. We can also mark images with the buyer's name."],
      ],
    },
    rajkot: {
      need: "A pump or motor sold by a Rajkot company may be installed by a dealer three states away and repaired by a mechanic the factory has never met. When it fails, the customer calls the number on the plate and waits. Apps help most in that gap between factory, dealer and technician. Inside the plant the need is simpler: a supervisor who can enter production by phone at the machine, not on a computer in the office.",
      first: [
        ["Scan to register warranty", "The dealer or customer scans the code on the product, and the sale date and location are recorded at once."],
        ["Technician job app", "Address, fault, product history and spares on one screen, with photos and the customer's sign-off at the end."],
        ["Dealer orders and outstanding", "Dealers place orders, see dispatch details and check their balance without phoning the sales office."],
        ["Production entry at the machine", "Operators choose the job and enter good and rejected pieces in a few taps at the end of each shift."],
      ],
      faqs: [
        ["Will old Android phones on our Rajkot shop floor work?", "In most cases, yes. We ask which phones your staff use and test on similar models. The app is kept small, with large buttons that can be used with rough or gloved hands."],
        ["Can the app stop fake spare parts?", "It can make them easier to spot. A unique code on each genuine pack lets a mechanic check it by scanning, and repeated scans of one code warn you of copies. It reduces the problem but cannot remove it."],
      ],
    },
    jamnagar: {
      need: "In Jamnagar the people who most need an app are often standing up: a supervisor weighing brass at a job worker's shed, or a contract team at a plant gate before a shutdown. They cannot walk back to a computer, so details are written on paper and typed in at night. Overseas brass buyers have the opposite problem, a different time zone. They want to see order status when your office is closed.",
      first: [
        ["Weigh and record on the spot", "Enter issue and return weight at the job worker's place, with a photo of the scale and a slip sent to both sides."],
        ["Order status for buyers", "Customers see each line as approved, in plating, ready or dispatched, at any hour, from any country."],
        ["Contract workforce attendance", "Face or QR attendance at site, with shift, contractor and gate-pass validity shown to the supervisor."],
        ["Bandhani shopping app", "New pieces shown first, single-piece stock handled properly, and simple UPI checkout for buyers across India."],
      ],
      faqs: [
        ["Do phones work inside Jamnagar's industrial plants?", "Many plants restrict phones, and some areas need certified devices. We ask for the site rules first. Where phones are not allowed, attendance and reports can be done at the gate or on an approved device."],
        ["Can the app connect with the ERP you build?", "Yes. When both are ours, the app and the ERP share the same live data. Our two Jamnagar brass projects, shown on this page, use web systems of this kind."],
      ],
    },
    morbi: {
      need: "A tile salesperson from Morbi may meet eight dealers in a day, each asking the same thing: is this design available, in how many boxes, and when can it load? Answering means calling the factory. Dealers also want to show a customer how a tile looks in a real room without opening a heavy catalogue. An app that answers both, stock and look, saves more time than any other piece of software a sales team carries.",
      first: [
        ["Stock check with shade", "Salespeople and dealers see available boxes by design, size and shade, and can request a hold for a few hours."],
        ["Tile preview in a room", "Choose a tile and see it on a floor or wall photo, then share the picture with the customer on WhatsApp."],
        ["Visit plan and expenses", "Routes, dealer meetings, orders and travel claims for teams that spend most of the month outside Gujarat."],
        ["Plumber and mason rewards", "For sanitaryware brands: scan a code from the box, collect points and redeem them, with checks against misuse."],
      ],
      faqs: [
        ["Will a large tile catalogue make the app slow?", "No. The app downloads small images first and full-size ones only when opened. Dealers can save the series they sell for use without a network."],
        ["Can export buyers use the same app as Indian dealers?", "Yes. After login, an overseas buyer sees export sizes, packing and container status, while a dealer sees local stock and rates. It is one app with two views."],
      ],
    },
    vadodara: {
      need: "Vadodara's engineers do much of their work away from the city, at a substation in another state or a client's refinery. Site reports come back as photos with no job number, and someone in the office spends Saturday matching them up. A good field app removes that Saturday. It also protects the company, because a time-stamped photo and a client's signature settle most arguments about what was completed, and when.",
      first: [
        ["Site report in five minutes", "Job number, progress, photos and issues in a fixed format, sent as a PDF to the project manager and the client."],
        ["Inspection checklists", "Steps in the right order, with readings and limits, so a missed point is caught before the engineer leaves the site."],
        ["Service history by serial number", "Scan a transformer or panel and see its test report, past visits and warranty before opening the cover."],
        ["Distributor app for chemicals", "Orders, data sheets and dispatch papers for distributors, with credit limits checked automatically."],
      ],
      faqs: [
        ["Will the app work at remote sites with no network?", "Yes. Reports, photos and signatures are saved on the phone and sent when a signal returns. The engineer can see which reports are still waiting."],
        ["Can we give the app only to our own Vadodara staff?", "Yes. An internal app can be shared privately with your employees and not listed publicly. We set up the right Google and Apple option for the number of users you have."],
      ],
    },
    gandhinagar: {
      need: "Apps in Gandhinagar often carry sensitive information, whether that is an investor's identity papers, a student's marks or a citizen's application. People will not use an app they do not trust, and app stores now ask exactly what data you collect. That makes sign-in, permissions and plain wording part of the design from the first day. For the city's product companies the pressure is different: release on time, on both stores, without growing the permanent team.",
      first: [
        ["Secure sign-in and KYC steps", "OTP, device checks and document capture in a short flow, connected to the verification provider you choose."],
        ["Parent and student app", "Attendance, homework, fees and notices, with each parent seeing only their own child."],
        ["Privacy wording and store forms", "The data-safety answers Google and Apple ask for, prepared from what the app really does."],
        ["A release team for product firms", "Design, development and testing for one product, working to your roadmap and release dates."],
      ],
      faqs: [
        ["Can you build an app for a GIFT City financial firm?", "Yes, for onboarding, client reporting and service requests. Your firm holds the licence and decides the compliance rules. We build to them, keep an audit trail and support your security review."],
        ["Can parents without smartphones still be reached?", "Yes. Schools can send the same notices by SMS alongside the app, so no family misses fees or holiday dates."],
      ],
    },
  },
};

/* Published case studies in the city itself. Only real, live ones. */
const PARMESHWARI = { path: "/case-study/parmeshwari-brass-erp", name: "Parmeshwari Brass Industries", kind: "Manufacturing ERP", body: "Both factory floors on one system, from forging and chrome plating to stock and dispatch.", img: "/case-studies/parmeshwari/hero-card.webp" };
const ISHITA = { path: "/case-study/ishita-industries-client-portal-erp", name: "Ishita Industries", kind: "Website, ERP and client portal", body: "Customers raise orders online and follow each one to dispatch: 185 orders in the first four months.", img: "/case-studies/ishita/hero-card.webp" };
const HITECH = { path: "/case-study/hitech-construction-erp", name: "Hi-Tech Construction", kind: "Construction ERP", body: "Tenders, sites, payroll and accounts in one system, in place of four apps and a spreadsheet.", img: "/case-studies/hitech/hero-card.webp" };
export const LOCAL_PROJECTS = {
  jamnagar: [PARMESHWARI, ISHITA],
  rajkot: [HITECH],
};
