import type { FaqItem } from "@/components/dom/FaqAccordion";

export interface ProjectFeatureDetail {
  title: string;
  description: string;
}

export interface ProjectDeliveryStage {
  step: "Discover" | "Build" | "Launch" | "Support";
  description: string;
}

export interface ProjectDetailConfig {
  id: string;
  slug: string;
  indexLabel: string;
  metaTitle: string;
  metaDescription: string;
  schemaType: "SoftwareApplication" | "Service";
  applicationCategory?: string;
  schemaName: string;
  schemaDescription: string;
  drawerSummary: string;
  capabilityTags: string[];
  matchingSolution: {
    path: string;
    label: string;
    summary: string;
  };
  relatedProjectIds: string[];
  overview: string[];
  whoItIsFor: string;
  problemSolved: string[];
  includedModules: ProjectFeatureDetail[];
  dayToDayWorkflow: string[];
  deliveryStages: ProjectDeliveryStage[];
  faqs: FaqItem[];
}

export const PROJECT_DETAILS: Record<string, ProjectDetailConfig> = {
  "aviation-exam-portal": {
    id: "exam-portals",
    slug: "aviation-exam-portal",
    indexLabel: "PROJECT 01 // AVIATION ACADEMY",
    metaTitle: "Aviation Exam Portal Project Case Study | ZYXEN",
    metaDescription:
      "Inside the ZYXEN Aviation Exam Portal build: authority syllabus banks, timed pilot mock exams, configurable negative marking, and cadet readiness diagnostics.",
    schemaType: "SoftwareApplication",
    applicationCategory: "EducationalApplication",
    schemaName: "ZYXEN Aviation Exam Portal",
    schemaDescription:
      "Pilot-licence mock test and ground-school assessment portal configured for authority syllabus categories, timed sittings, and score diagnostics.",
    drawerSummary:
      "Built for an aviation academy client preparing commercial and private pilot candidates. The portal organizes ground-school question banks by authority syllabus, enforces timed test rules and optional penalty scoring, and scores every completed sitting with topic-level breakdowns.", // VERIFY: Exam portal built for pilot training academy client
    capabilityTags: ["Authority Question Banks", "Countdown Timers", "Penalty Scoring", "Subject Breakdown", "Role Permissions"],
    matchingSolution: {
      path: "/aviation-exam-portal-software",
      label: "How to Choose Aviation Exam Portal Software",
      summary: "Compare buying criteria, evaluation checklists, and authority configuration options before scoping your academy's test platform.",
    },
    relatedProjectIds: ["academy-finance-fee-system", "admission-management-system", "institute-erp-platform"],
    overview: [
      "The Aviation Exam Portal is an online assessment system ZYXEN built for a pilot ground-school client to run realistic practice tests before official licensing examinations. Rather than relying on generic quiz links or printed papers, instructors manage their own categorized question pools inside a browser workspace.", // VERIFY: Built pilot exam portal for aviation ground-school client
      "This platform models the published examination rules of civil aviation bodies such as DGCA in India, FAA in the United States, and EASA across Europe, without claiming endorsement or certification from any regulator.",
    ],
    whoItIsFor:
      "Designed specifically for flight training organisations, ground-school academies, and instrument or type-rating instructors training student pilots. Chief ground instructors, faculty authors, and enrolled cadets each receive focused screens matching their daily responsibilities.",
    problemSolved: [
      "Before deploying this custom system, cadets revised from scattered document files and fixed-rule quiz widgets that could not reproduce authority-specific exam structure, variable negative marks, or timed question palettes.",
      "Instructors spent hours manually checking handwritten practice sheets, leaving very little visibility into which air navigation formulas, meteorology chapters, or regulations topics caused repeated errors across an active batch.", // VERIFY: Instructor grading bottleneck replacement
    ],
    includedModules: [
      {
        title: "Syllabus Mapping per Authority",
        description:
          "Organizes questions cleanly under DGCA, FAA, and EASA licence tracks, subjects, and sub-topics so faculty can publish batch-specific mock papers without rebuilding pools.", // VERIFY: Authority syllabus mapping implemented
      },
      {
        title: "Timed Simulation",
        description:
          "Runs full exam countdowns with clickable question status grids, review flags, and automatic timer submission replicating quiet examination conditions.", // VERIFY: Timed exam simulation built
      },
      {
        title: "Negative Marking",
        description:
          "Applies flexible score deductions per authority paper rule—switching cleanly between fractional penalties and zero-penalty sets across separate practice exams.", // VERIFY: Configurable penalty scoring
      },
      {
        title: "Instant Analytics",
        description:
          "Breaks down submitted mock papers immediately by topic accuracy, skipped counts, and time spent per question so trainers catch weak fundamentals early.", // VERIFY: Post-exam topic diagnostics
      },
    ],
    dayToDayWorkflow: [
      "Ground instructors upload vetted multiple-choice items, numerical problems, and reference charts tagged to licence level and chapter.", // VERIFY: Faculty question authoring
      "Administrators open a scheduled or open-practice paper rule set defining duration, item count, penalty rules, and passing score.",
      "Enrolled student pilots log in from lab desktops or tablets, complete timed attempts using mark-for-review controls, and submit their paper.",
      "Both cadet and instructor review wrong answers, explanation notes, and weak chapters right after completion.", // VERIFY: Post-test explanation workflow
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We document your academy's active licence courses, authority rules, chart attachments, and user roles before sketching workflows.",
      },
      {
        step: "Build",
        description:
          "Our engineers build the question bank importer, timed test runner, and scoring dashboard in reviewable preview stages.",
      },
      {
        step: "Launch",
        description:
          "Faculty test sample papers with pilot cohorts, verify marking rules against authority patterns, and onboard live batches smoothly.",
      },
      {
        step: "Support",
        description:
          "We remain available to add new question templates, refine reports, and adapt paper settings whenever syllabus updates arrive.",
      },
    ],
    faqs: [
      {
        question: "How were authority patterns modeled in this Aviation Exam Portal build?",
        answer:
          "During build, we parameterized paper duration, penalty weights, passing benchmarks, and subject tags per examination track. Administrators configure rule presets following DGCA, FAA, or EASA patterns independently without modifying underlying screens.", // VERIFY: Parameterized authority configuration
      },
      {
        question: "Can faculty restrict practice papers to specific enrolled cadet batches?",
        answer:
          "Yes. We included batch-level assignment permissions so chief instructors decide which cohort accesses diagnostic tests, chapter drills, or full mock sittings inside their dashboard.", // VERIFY: Batch access controls
      },
      {
        question: "Does the portal preserve cadet answers if browser connectivity flickers?",
        answer:
          "The test runner records selected choices incrementally as cadets move between items, minimizing disruption from brief Wi-Fi drops during timed classroom or home sessions.", // VERIFY: Incremental answer persistence
      },
      {
        question: "What does it take to customize this exam portal for another academy?",
        answer:
          "Every academy brings unique course mixes and question archives. Share your syllabus scope via our contact page and we prepare a written milestone quote in INR after a focused walkthrough.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "academy-finance-fee-system": {
    id: "finance-fee",
    slug: "academy-finance-fee-system",
    indexLabel: "PROJECT 02 // ACADEMY FINANCE",
    metaTitle: "Academy Finance & Fee System Project | ZYXEN",
    metaDescription:
      "Inside the ZYXEN Academy Finance & Fee System: instalment ledgers, GST-formatted invoices, training quotes, faculty payslips, and accounting trails.",
    schemaType: "SoftwareApplication",
    applicationCategory: "FinanceApplication",
    schemaName: "ZYXEN Academy Finance & Fee System",
    schemaDescription:
      "Student fee management, multi-stage instalment billing, GST-ready invoices, training quotations, and staff payslip platform built for academies.",
    drawerSummary:
      "Engineered for an aviation academy client managing multi-phase cadet tuition, simulator fees, and flying-hour top-ups. Consolidates student ledgers, GST-formatted invoice outputs, faculty payslips, and immutable edit history into one finance workspace.", // VERIFY: Built fee and finance system for aviation academy client
    capabilityTags: ["Student Ledgers", "Instalment Schedules", "GST Invoice Layouts", "Faculty Payslips", "Audit Logs"],
    matchingSolution: {
      path: "/fee-and-finance-software-for-academies",
      label: "How to Evaluate Academy Fee Software",
      summary: "Review essential finance workflows, instalment ledger requirements, and GST billing checks in our buyer guide.",
    },
    relatedProjectIds: ["aviation-exam-portal", "admission-management-system", "institute-erp-platform"],
    overview: [
      "The Academy Finance & Fee System was built for an aviation training academy to handle complex multi-stage tuition and instructor payroll inside one structured workspace. Pilot training involves staged commitments spanning ground instruction, simulator time, and aircraft flying milestones rather than uniform monthly tuition.", // VERIFY: Academy finance deployment scope
      "This system unites flight-training fee quotations, individual cadet payment ledgers, GST-ready invoice formatting, receipt issuance, and monthly staff payslip generation under clear role restrictions.", // VERIFY: Integrated billing and payslip features
    ],
    whoItIsFor:
      "Built for aviation academies, flight schools, and specialized training institutes whose accounts desks track phased course instalments alongside instructor payouts. Directors gain overview summaries while accountants process daily collections safely.",
    problemSolved: [
      "Accounts staff previously pieced together instalment dates, scholarship discounts, and cash or bank transfer receipts inside disconnected spreadsheets—slowing batch reconciliation and risking forgotten follow-up reminders.",
      "Generating formatted GST invoices and preparing faculty salary slips required repetitive manual document editing every month, leaving room for calculation typos and missing approval records.", // VERIFY: Replaced manual GST invoice and payslip formatting
    ],
    includedModules: [
      {
        title: "Ledger",
        description:
          "Maintains per-student running accounts recording committed training fees, concessions, cleared payments, and remaining dues broken down by course stage.", // VERIFY: Per-student ledger tracking
      },
      {
        title: "Invoicing",
        description:
          "Produces printable GST-formatted tax invoices, fee quotations, payment receipts, and faculty payslip statements straight from verified ledger entries.", // VERIFY: Invoice and payslip output generation
      },
      {
        title: "Audit Trail",
        description:
          "Logs user identity and timestamp details whenever fee totals, adjustment notes, or payment entries are recorded so leadership retains clear accountability.", // VERIFY: Chronological finance audit history
      },
    ],
    dayToDayWorkflow: [
      "Counsellors generate an itemized training quotation and onboarding fee schedule when a prospective candidate commits to a batch.",
      "Once payment clears via bank transfer, UPI, or cheque, accounts staff log the receipt once and the student ledger recalculates immediately.", // VERIFY: Automated balance recalculation on receipt entry
      "Automated status flags highlight upcoming instalments and overdue balances across active cohorts for timely coordination.", // VERIFY: Due-date visibility flags
      "At month end, payroll administrators issue consistent faculty payslips and export clean fee summaries for external Chartered Accountants.", // VERIFY: Monthly payslip and CA export workflow
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We map your course fee heads, instalment rules, tax structure, and current receipt templates with your finance officer.",
      },
      {
        step: "Build",
        description:
          "We develop custom ledger calculations, invoice templates, and role-gated accounts screens around your exact approval hierarchy.",
      },
      {
        step: "Launch",
        description:
          "Opening cadet balances are checked side-by-side with your existing spreadsheets before switching daily receipt issuance live.",
      },
      {
        step: "Support",
        description:
          "Our engineers adjust fee heads, tax columns, or summary exports whenever new courses or accounting rules are introduced.",
      },
    ],
    faqs: [
      {
        question: "How does this system handle flying-hour top-ups separately from ground school fees?",
        answer:
          "Each student account tracks distinct fee heads—ground classes, simulator blocks, and flying deposits—inside separate milestones under one unified balance sheet rather than merging all charges blindly.", // VERIFY: Segmented fee heads per student
      },
      {
        question: "Can accounts clerks edit past receipts after a financial month closes?",
        answer:
          "Role permissions lock settled entries against silent alteration, while the built-in audit trail records every authorized adjustment note and user action cleanly for year-end review.", // VERIFY: Restricted ledger editing and logging
      },
      {
        question: "Are GST invoice layouts customizable with academy registration details?",
        answer:
          "Yes. During build, we configure your institute's GSTIN, SAC/HSN service labels, tax splits, and signatory block into printable invoice documents.", // VERIFY: Custom academy GST template setup
      },
      {
        question: "Where do we start if our institute needs a tailored fee ledger like this?",
        answer:
          "Send your current fee schedule format through our contact page and we review your billing workflow before sharing a scoped written estimate in INR.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "admission-management-system": {
    id: "admission-management-system",
    slug: "admission-management-system",
    indexLabel: "PROJECT 03 // INSTITUTE ADMISSIONS",
    metaTitle: "Admission Management System Project | ZYXEN",
    metaDescription:
      "Inside ZYXEN's Admission Management System: capturing candidate enquiries, tracking applicant stages, verifying medical/academic files, and reporting.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    schemaName: "ZYXEN Admission Management System",
    schemaDescription:
      "Enquiry-to-enrolment candidate management pipeline featuring structured intake forms, stage tracking, document checks, and conversion reports.",
    drawerSummary:
      "Built for academies and institutes converting prospective applicants into enrolled cohorts. Captures inbound enquiries, sequences counselling and eligibility checks, organizes applicant documents, and reports stage-by-stage conversion.", // VERIFY: Built admissions tracking pipeline for institute client
    capabilityTags: ["Online Intake", "Stage Pipeline", "Document Verification", "Counsellor Assignments", "Conversion Reports"],
    matchingSolution: {
      path: "/admission-management-software",
      label: "What to Look For in Admission Software",
      summary: "Understand intake stages, follow-up controls, and checklist requirements before selecting an admissions system.",
    },
    relatedProjectIds: ["aviation-exam-portal", "academy-finance-fee-system", "institute-erp-platform"],
    overview: [
      "The Admission Management System is an applicant tracking platform engineered to manage student onboarding from first website inquiry through final batch confirmation. Training academies and vocational institutes evaluate eligibility criteria, transcripts, entrance scores, and medical clearances before confirming admission seats.", // VERIFY: End-to-end admission funnel system
      "ZYXEN designed clear status boards and intake forms so counsellors respond quickly to every prospective candidate without letting promising applicants slip through forgotten chat threads.",
    ],
    whoItIsFor:
      "Tailored for aviation academies, pilot ground schools, technical training institutes, and colleges managing recurring batch intakes with multi-step document verification and counsellor follow-ups.",
    problemSolved: [
      "Inbound phone calls, walk-in sheets, and web form emails routinely scattered across personal notebooks and messaging apps, making it impossible for leadership to verify which inquiries received timely answers.",
      "Applicants repeatedly resent missing identity scans or medical certificates by email because admissions teams lacked a shared status checklist showing what passed review.", // VERIFY: Centralized missing-document tracking
    ],
    includedModules: [
      {
        title: "Applications",
        description:
          "Captures structured candidate enquiries and formal admission profiles directly via browser forms, storing contact history alongside uploaded eligibility files.", // VERIFY: Digital applicant profile capture
      },
      {
        title: "Status Pipeline",
        description:
          "Moves each applicant visibly across custom review columns—enquiry logged, counselling scheduled, document check, assessment complete, and seat confirmed.", // VERIFY: Stage-based candidate tracking pipeline
      },
      {
        title: "Reports",
        description:
          "Summarizes inquiry volume by source campaign, counsellor workload, pending document counts, and confirmed batch strength for leadership review.", // VERIFY: Admissions funnel reporting
      },
    ],
    dayToDayWorkflow: [
      "New prospective enquiries from web forms or desk walk-ins land in a unified intake queue assigned to an admissions counsellor.", // VERIFY: Unified enquiry capture queue
      "Counsellors log call notes, schedule assessment slots, and request mandatory files through structured checklist statuses.",
      "Reviewers mark transcripts and medical records approved or flag items needing resubmission directly on the candidate card.",
      "Once cleared for admission, approved candidate details flow smoothly forward toward fee registration and batch lists.", // VERIFY: Handoff from admissions to student roster
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We document your admission stages, mandatory document lists, intake sources, and counsellor permission boundaries.",
      },
      {
        step: "Build",
        description:
          "We configure custom application forms, visual stage boards, reminder lists, and intake reports tailored to your institute.",
      },
      {
        step: "Launch",
        description:
          "Active applicant spreadsheets are imported cleanly and counsellors test real follow-up cycles before full switchover.",
      },
      {
        step: "Support",
        description:
          "As new courses or eligibility rules open, we adjust intake fields and report filters cleanly upon request.",
      },
    ],
    faqs: [
      {
        question: "What applicant details can this Admission Management System collect online?",
        answer:
          "During project scoping, intake forms are tailored to collect academic backgrounds, preferred training batches, contact details, and supporting documents matching your specific academy or institute checklist.", // VERIFY: Custom admission intake field builder
      },
      {
        question: "How do admission heads monitor follow-up consistency across counsellors?",
        answer:
          "The pipeline dashboard displays last-activity timestamps, assigned owner filters, and overdue follow-up counts so supervisors catch stalled enquiries quickly without chasing individual staff updates.", // VERIFY: Counsellor follow-up visibility
      },
      {
        question: "Can non-aviation colleges adapt these same admission stages?",
        answer:
          "Yes. Status column labels, document checklists, and course streams are configured around your institute's terminology rather than forcing aviation-specific names onto unrelated programs.", // VERIFY: Institute terminology configurability
      },
      {
        question: "How do we plan a custom admissions system build with ZYXEN?",
        answer:
          "Reach out via our contact page with your approximate annual intake volume and document flow; we outline screen scope and an INR milestone proposal after a short call.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "institute-erp-platform": {
    id: "erp-platform",
    slug: "institute-erp-platform",
    indexLabel: "PROJECT 04 // INSTITUTE ERP",
    metaTitle: "Institute ERP Platform Project | ZYXEN",
    metaDescription:
      "Inside ZYXEN's Institute ERP Platform: unifying sales, student operations, stock synchronization, multi-unit access control, and accounting dashboards.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    schemaName: "ZYXEN Institute ERP Platform",
    schemaDescription:
      "Centralized ERP platform connecting multi-unit administration, role-based access control, inventory synchronization, and operational accounts.",
    drawerSummary:
      "A unified operational backbone built for multi-centre institutes and businesses to bring branch records, stock levels, sales operations, and financial summaries under strict role-based controls.", // VERIFY: Multi-unit ERP platform built for sales, stock, and accounts
    capabilityTags: ["Multi-Unit Centers", "Role Permissions", "Inventory Sync", "Accounts Visibility", "Unified Directory"],
    matchingSolution: {
      path: "/erp-for-educational-institutes",
      label: "Guide to Choosing Educational Institute ERP",
      summary: "Explore how to evaluate modular institute ERP workflows across admissions, billing, schedules, and multi-branch oversight.",
    },
    relatedProjectIds: ["aviation-exam-portal", "academy-finance-fee-system", "admission-management-system"],
    overview: [
      "The Institute ERP Platform brings disparate administrative tools together into one reliable browser workspace covering student or client directories, stock movements, sales tracking, and branch accounts. Instead of forcing staff to copy weekly totals across isolated files, departments operate against shared live records.", // VERIFY: Integrated multi-department ERP architecture
      "ZYXEN engineered the platform around modular expansion so an organisation can deploy core user permissions and accounting controls first and connect specialized portals alongside them cleanly.",
    ],
    whoItIsFor:
      "Designed for multi-branch academies, training centres, and growing operational enterprises needing unified oversight across centres, inventory stores, and accounts desks without paying steep per-seat commercial licences.",
    problemSolved: [
      "Growing multi-unit organisations often outgrow ad-hoc spreadsheets when branch managers maintain mismatched local copies of student rosters, equipment stock, and payment logs.",
      "Directors lost valuable days requesting manual weekly rollups simply to see branch-wise collections, inventory balances, and staff activity across locations.", // VERIFY: Eliminating manual cross-branch rollups
    ],
    includedModules: [
      {
        title: "Multi-Unit",
        description:
          "Separates day-to-day branch registers neatly by location while consolidating group summaries on a central leadership view with branch filters.", // VERIFY: Multi-centre workspace separation and consolidation
      },
      {
        title: "Roles",
        description:
          "Restricts screens and edit actions by staff designation—ensuring receptionists, storekeepers, instructors, and directors view only authorized workflows.", // VERIFY: Granular role-based access permissions
      },
      {
        title: "Inventory Sync",
        description:
          "Links training kits, uniforms, books, or operational supplies directly to issuance and sales logs so available branch stock updates automatically.", // VERIFY: Automatic stock deduction upon issuance
      },
    ],
    dayToDayWorkflow: [
      "Branch staff sign into role-scoped dashboards filtered automatically to their assigned campus or operational unit.",
      "Administrators record student onboarding, material dispatches, or client invoices once against central master records.",
      "Stock balances deduct accurately whenever kits or operational items are allocated, flagging low quantities across centres.", // VERIFY: Cross-branch low-stock visibility
      "Management reviews consolidated branch performance, collections, and pending approvals in one consistent browser view.",
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We audit branch workflows, user hierarchies, inventory categories, and accounting reports with your leadership team.",
      },
      {
        step: "Build",
        description:
          "Core permissions, shared master tables, and priority departmental screens are delivered incrementally for stakeholder sign-off.",
      },
      {
        step: "Launch",
        description:
          "Existing branch rosters and opening stock quantities are reconciled before onboarding staff teams unit by unit.",
      },
      {
        step: "Support",
        description:
          "We remain accessible to activate additional campuses, extend approval rules, and refine management dashboards as you grow.",
      },
    ],
    faqs: [
      {
        question: "Can an institute launch this ERP in phases rather than switching every department at once?",
        answer:
          "Yes. Because modules share a clean core directory, teams frequently roll out accounts and permissions across one unit first before adding inventory synchronization or exam tracking later.", // VERIFY: Phased multi-department ERP rollout
      },
      {
        question: "How are branch permissions kept separate across multiple locations?",
        answer:
          "Each staff account carries explicit unit and module permissions, preventing one branch from editing another unit's cash books or stock counts while management accesses aggregated reports.", // VERIFY: Unit-scoped security rules
      },
      {
        question: "Does this ERP handle physical study materials or equipment stock tracking?",
        answer:
          "Yes. The inventory sync module logs incoming purchases and student or staff dispatches by branch so administrators monitor stock levels without separate ledger books.", // VERIFY: Kit and supply stock monitoring
      },
      {
        question: "How do we scope an ERP build tailored to our branch structure?",
        answer:
          "Send a summary of your locations, user roles, and active spreadsheets through our contact page to schedule a walkthrough and written INR cost breakdown.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "pharma-quotation-system": {
    id: "pharma-quotation-system",
    slug: "pharma-quotation-system",
    indexLabel: "PROJECT 05 // PHARMA EQUIPMENT QUOTING",
    metaTitle: "Pharma Engineering Quotation System | ZYXEN",
    metaDescription:
      "Inside ZYXEN's digital quotation platform for pharmaceutical machinery businesses: live catalogue totals, INR/USD pricing, branded PDFs, and mobile install.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    schemaName: "ZYXEN Pharmaceutical Engineering Quotation System",
    schemaDescription:
      "Digital quotation management system built for a pharmaceutical engineering equipment business featuring live catalogue calculations, INR/USD currency support, branded PDF outputs, and mobile installation.",
    drawerSummary:
      "Built for a pharmaceutical engineering equipment business to streamline technical quoting. Supports sales and admin roles, product catalogue configuration with live totals, INR/USD currency conversion, branded PDF generation, and mobile installation.", // VERIFY: Built quotation platform for pharma engineering equipment client
    capabilityTags: ["Product Catalogue", "INR / USD Pricing", "Branded PDF Quotes", "Approval Statuses", "Mobile Installable"],
    matchingSolution: {
      path: "/production-management-software-pharma",
      label: "Explore Pharma Production & Operations Software",
      summary: "Review how our manufacturing and engineering software extends cleanly from equipment quoting into batch and inventory control.",
    },
    relatedProjectIds: ["production-management-system-pharma", "quotation-and-invoice-generator", "zyops-sales-management-system"],
    overview: [
      "The Pharmaceutical Engineering Quotation System is a purpose-built sales quoting tool crafted for a pharmaceutical machinery and process-equipment business. Configuring engineered equipment quotes previously meant manually copying specification tables and currency math inside dense word-processing and spreadsheet files.", // VERIFY: Custom engineering quotation system build
      "This platform unifies approved product specifications, dynamic total calculations in Indian Rupees and US Dollars, formal administrative approvals, and clean branded PDF downloads accessible from desktop or mobile phones.", // VERIFY: Multi-currency pharma quoting capabilities
    ],
    whoItIsFor:
      "Created for pharmaceutical engineering equipment manufacturers and industrial machinery suppliers whose field sales engineers prepare detailed multi-line proposals for domestic and export buyers.",
    problemSolved: [
      "Sales staff traveling to plant sites lacked a quick, dependable way to configure multi-component equipment quotes, frequently causing pricing discrepancies or outdated product descriptions.",
      "Manual exchange-rate edits and document formatting delayed quote turnaround, while management had no unified board showing which proposals remained pending, approved, or rejected.", // VERIFY: Solving quote turnaround and status visibility gaps
    ],
    includedModules: [
      {
        title: "Role-Based Access for Sales & Admin Teams",
        description:
          "Separates salesperson proposal drafting from administrative master-price edits and final discount sign-off.",
      },
      {
        title: "Product Catalogue with Live Totals",
        description:
          "Lets reps select machinery models and technical accessories from curated specifications that compute line subtotals and taxes instantly.",
      },
      {
        title: "INR & USD Conversion",
        description:
          "Applies configured exchange rules seamlessly so domestic quotes in INR and export proposals in USD stay consistent.",
      },
      {
        title: "Branded PDF Quotations",
        description:
          "Generates cleanly formatted PDF documents carrying company headers, itemized specs, commercial terms, and formal totals in seconds.",
      },
      {
        title: "Quotation Status Tracking",
        description:
          "Organizes every submitted proposal cleanly under pending, approved, and rejected states for fast follow-ups.",
      },
      {
        title: "Installable on Phones as an App",
        description:
          "Installs directly onto sales engineers' mobile home screens so field teams draft and review quotes cleanly on site visits.",
      },
    ],
    dayToDayWorkflow: [
      "A field sales engineer opens the installed mobile or desktop workspace during client discussions and selects required equipment assemblies.",
      "The system pulls verified catalogue specifications, applies quantity multipliers, and calculates live totals in INR or USD.",
      "Once submitted, administrators review pricing margins and update the proposal status to approved or request edits.",
      "Approved proposals export straight as branded PDF quotations ready to dispatch to buyer procurement teams.",
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We inspect your equipment catalogue layout, pricing formulas, foreign-currency conventions, and legacy PDF quote samples.",
      },
      {
        step: "Build",
        description:
          "Engineers implement product selectors, INR/USD calculators, status boards, and custom PDF document rendering cleanly.",
      },
      {
        step: "Launch",
        description:
          "Catalogue prices are cross-checked against historical proposals before onboarding field sales and admin approvers.",
      },
      {
        step: "Support",
        description:
          "We assist with catalogue expansions, specification template changes, and new commercial term layouts anytime.",
      },
    ],
    faqs: [
      {
        question: "Why build a dedicated quotation system instead of using general office templates?",
        answer:
          "Engineering quotes contain structured technical specifications, variable pricing tiers, and strict commercial terms. Dedicated software stops broken formatting and locks master prices under admin control while speeding up field drafting.", // VERIFY: Field quoting control advantage
      },
      {
        question: "Can field engineers generate proposals right on their smartphones?",
        answer:
          "Yes. Because the platform installs cleanly onto mobile home screens with responsive touch layouts, sales staff can review product catalogues and track pending quote approvals on site visits.",
      },
      {
        question: "Does the PDF output support both Indian GST domestic quotes and USD export quotes?",
        answer:
          "Yes. Proposals toggle cleanly between INR domestic taxation fields and USD export pricing formats, keeping buyer-facing totals accurate without maintaining parallel spreadsheets.", // VERIFY: Domestic INR and export USD output switching
      },
      {
        question: "Can ZYXEN build an anonymous tailored quoting portal for another machinery brand?",
        answer:
          "Yes. Every partner catalogue and pricing formula remains strictly confidential. Share sample quotation requirements on our contact page for a tailored scope outline and INR build estimate.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "zyops-sales-management-system": {
    id: "zyops-sales-management-system",
    slug: "zyops-sales-management-system",
    indexLabel: "PROJECT 06 // OPERATIONS COMMAND",
    metaTitle: "ZyOps Sales Management System Project | ZYXEN",
    metaDescription:
      "Inside ZYXEN's ZyOps Sales Management System: uniting active client quotations, work-in-progress boards, delivery billing, and company accounts.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    schemaName: "ZyOps Sales Management System",
    schemaDescription:
      "Custom operations and sales management system uniting quotations, work-in-progress workflow boards, invoicing, and client account ledgers.",
    drawerSummary:
      "Engineered to bring client quotations, active project execution boards, invoicing, and accounts tracking together for service and operations teams tired of juggling separate spreadsheets.", // VERIFY: ZyOps operations system summary
    capabilityTags: ["Sales Pipeline", "WIP Workflow Board", "Client Invoicing", "Accounts Overview", "Operational Tracking"],
    matchingSolution: {
      path: "/services",
      label: "Explore Custom Business Software Services",
      summary: "Review how ZYXEN plans and delivers custom operations portals and business automation workflows in Hyderabad.",
    },
    relatedProjectIds: ["goalflow-goal-tracking-platform", "quotation-and-invoice-generator", "institute-erp-platform"],
    overview: [
      "ZyOps is a centralized sales and operations management platform created to bridge the handoff gap between winning a client order and completing delivery billing. Service businesses and small B2B teams frequently lose context when estimates sit in one tool, active work lives in chat threads, and invoices live inside separate accounting spreadsheets.", // VERIFY: ZyOps unified sales-to-delivery workflow
      "With ZyOps, commercial teams and delivery managers share one continuous timeline—tracking every engagement cleanly from quotation approval through work-in-progress milestones to settled accounts.", // VERIFY: End-to-end commercial timeline
    ],
    whoItIsFor:
      "Tailored for growing B2B service firms, engineering vendors, and operational agencies that manage multiple concurrent client orders across sales, delivery, and billing teams.",
    problemSolved: [
      "Project handoffs between sales reps and execution teams regularly stalled because promised deliverables, custom pricing notes, and client deadlines were buried inside scattered message threads.",
      "Finance staff chased delivery leads weekly just to confirm which milestones were finished and ready for client invoicing.", // VERIFY: Solving milestone-to-invoice handoff delays
    ],
    includedModules: [
      {
        title: "Invoices",
        description:
          "Converts confirmed order items directly into structured client bills, tracking draft, issued, and settled payment status cleanly.", // VERIFY: Linked order-to-invoice billing
      },
      {
        title: "Work-in-Progress Board",
        description:
          "Visualizes every active client engagement across production or service stages so managers spot bottlenecks and pending handoffs at a glance.", // VERIFY: Live WIP stage tracking
      },
      {
        title: "Quotations",
        description:
          "Drafts consistent commercial estimates tied to client records so approved quotation scope stays attached throughout execution.", // VERIFY: Quotation scope retention
      },
      {
        title: "Accounts",
        description:
          "Consolidates client-wise receivables, milestone receipts, and pending dues without reconciling conflicting manual registers.", // VERIFY: Client accounts receivable overview
      },
    ],
    dayToDayWorkflow: [
      "Sales owners raise a structured quotation linked to a client account and track revision notes cleanly.",
      "Once the client approves, the order spawns an active card straight onto the work-in-progress board with clear ownership.", // VERIFY: Approved quote to WIP card flow
      "Delivery teams update stage progress as deliverables complete, automatically notifying accounts when billing milestones unlock.",
      "Accounts staff issue the invoice in a couple of clicks and monitor collection balances inside the shared ledger.",
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We walk through your quotation format, production stages, billing triggers, and staff permissions before designing screens.",
      },
      {
        step: "Build",
        description:
          "We construct the quotation builder, WIP status boards, and linked invoice views iteratively for team testing.",
      },
      {
        step: "Launch",
        description:
          "Active work orders and open client balances are loaded smoothly so sales and finance begin in sync.",
      },
      {
        step: "Support",
        description:
          "As operational departments add new service lines or approval steps, we refine board columns and export templates.",
      },
    ],
    faqs: [
      {
        question: "How is ZyOps different from using separate task tools and accounting software?",
        answer:
          "ZyOps links quotations, delivery progress, and receivables onto one shared record. Instead of duplicating client data across three apps, sales approvals drive operational stages and invoice triggers cleanly.", // VERIFY: Unified quote-to-cash advantage
      },
      {
        question: "Can we customize the columns on the work-in-progress board to match our workflow?",
        answer:
          "Yes. Delivery column names, priority flags, and milestone triggers are configured around your company's actual service or manufacturing sequence rather than fixed defaults.", // VERIFY: Custom WIP workflow columns
      },
      {
        question: "Does ZyOps restrict junior staff from seeing sensitive company financial summaries?",
        answer:
          "Role permissions hide overall accounts views and billing margins from task operators while letting operations leads track due dates cleanly.", // VERIFY: Operations vs finance role separation
      },
      {
        question: "How can we adapt a ZyOps-style command center for our team?",
        answer:
          "Send a short summary of your order lifecycle through our contact page and we prepare a scoped walkthrough and written INR project estimate.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "goalflow-goal-tracking-platform": {
    id: "goalflow-goal-tracking-platform",
    slug: "goalflow-goal-tracking-platform",
    indexLabel: "PROJECT 07 // TEAM EXECUTION",
    metaTitle: "GoalFlow Goal Tracking Platform Project | ZYXEN",
    metaDescription:
      "Inside ZYXEN's GoalFlow platform: connecting top-level quarterly targets, sprint task ownership, and live progress analytics for growing teams.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    schemaName: "GoalFlow Goal Tracking Platform",
    schemaDescription:
      "Team execution and milestone tracking workspace uniting structured objectives, daily actionable tasks, and visual completion analytics.",
    drawerSummary:
      "Built for execution-focused teams needing clear alignment between strategic company milestones and day-to-day task ownership without bloated project-management menus.", // VERIFY: GoalFlow execution workspace summary
    capabilityTags: ["Milestone Hierarchy", "Task Ownership", "Progress Analytics", "Dependency Clarity", "Clean Dashboards"],
    matchingSolution: {
      path: "/services",
      label: "View Custom Software & Team Portals",
      summary: "Learn how ZYXEN builds lightweight internal portals engineered around your team's real operating cadence.",
    },
    relatedProjectIds: ["zyops-sales-management-system", "institute-erp-platform", "quotation-and-invoice-generator"],
    overview: [
      "GoalFlow is a focused execution and milestone tracking platform designed to keep company priorities tightly connected to weekly team deliverables. Many teams fall into either of two extremes: sprawling checklists detached from business targets, or forgotten slide decks reviewed only at quarter end.", // VERIFY: GoalFlow alignment architecture
      "ZYXEN built GoalFlow as a clean workspace where strategic objectives decompose logically into measurable milestones, owner-assigned tasks, and honest progress indicators updated automatically as work completes.", // VERIFY: Objective-to-task decomposition
    ],
    whoItIsFor:
      "Crafted for startups, operations groups, and cross-functional delivery teams wanting fast goal visibility across engineering, marketing, and operations without noisy social feeds or steep per-user subscriptions.",
    problemSolved: [
      "Team leads spent weekly standups asking staff for manual percentage estimates across scattered chats and documents because everyday tasks had no direct tie to parent goals.",
      "Delayed dependencies surfaced too late in the cycle, causing preventable last-minute bottlenecks before target dates.", // VERIFY: Surfacing stalled dependencies early
    ],
    includedModules: [
      {
        title: "Goals",
        description:
          "Structures company and departmental targets with target dates, owners, and linked sub-milestones inside an uncluttered hierarchy.", // VERIFY: Structured goal hierarchy
      },
      {
        title: "Progress Analytics",
        description:
          "Rolls up completed work automatically into clear visual completion signals, highlighting off-track objectives early for team review.", // VERIFY: Automatic completion rollup metrics
      },
      {
        title: "Tasks",
        description:
          "Assigns clear next actions beneath each milestone so every contributor knows what moves priorities forward today.", // VERIFY: Goal-linked actionable tasks
      },
    ],
    dayToDayWorkflow: [
      "Department leads define quarterly or sprint objectives alongside measurable milestone checkpoints.",
      "Contributors break milestones into concrete weekly tasks with clear owners and priority markers.",
      "As staff check off completed tasks during normal work, parent milestone percentages recalculate automatically without extra reporting.", // VERIFY: Effortless status rollup
      "Weekly leadership reviews focus directly on flagged bottlenecks rather than reading long status spreadsheets aloud.",
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We review your planning cadence, team structure, target hierarchy, and status vocabulary before laying out screens.",
      },
      {
        step: "Build",
        description:
          "Goal trees, task views, and progress computation dashboards are built iteratively and tuned for fast keyboard navigation.",
      },
      {
        step: "Launch",
        description:
          "Active quarter goals are set up cleanly alongside team onboarding sessions for rapid weekly adoption.",
      },
      {
        step: "Support",
        description:
          "We expand custom exports, department views, or notification digests smoothly as your organisation scales.",
      },
    ],
    faqs: [
      {
        question: "How is GoalFlow structured compared to general spreadsheet trackers?",
        answer:
          "Unlike static spreadsheets requiring manual percentage updates, GoalFlow links granular daily tasks directly to parent milestones so progress signals refresh automatically whenever contributors close action items.", // VERIFY: Dynamic task-to-goal linkage
      },
      {
        question: "Does GoalFlow charge per employee as our team grows?",
        answer:
          "No. Like ZYXEN's other custom builds, tailored execution tools are scoped cleanly upfront without punishing per-seat monthly fee increases when new staff join.", // VERIFY: Custom platform ownership without per-seat pricing
      },
      {
        question: "Can departments isolate private objectives while sharing top company milestones?",
        answer:
          "Yes. Visibility scopes separate sensitive leadership targets from shared team boards while keeping overall company alignment clear across departments.", // VERIFY: Team visibility scoping
      },
      {
        question: "How do we scope a tailored internal tracking tool like GoalFlow?",
        answer:
          "Outline your planning rhythm and department needs on our contact page so we can propose screens and a transparent written INR build quote.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "quotation-and-invoice-generator": {
    id: "quotation-and-invoice-generator",
    slug: "quotation-and-invoice-generator",
    indexLabel: "PROJECT 08 // SME BILLING",
    metaTitle: "Quotation & Invoice Generator Project | ZYXEN",
    metaDescription:
      "Inside ZYXEN's Quotation & Invoice Generator for SMEs: GST calculations, instant branded PDF exports, quote-to-invoice conversion, and follow-up lists.",
    schemaType: "SoftwareApplication",
    applicationCategory: "FinanceApplication",
    schemaName: "ZYXEN Quotation & Invoice Generator",
    schemaDescription:
      "Fast GST-ready quotation and invoicing workspace built for Indian SMEs with automated tax computation, PDF output, and payment follow-up tracking.",
    drawerSummary:
      "Streamlined commercial billing tool engineered for Indian SMEs to raise GST-formatted estimates, convert approved quotes directly into tax invoices, export clean PDFs, and monitor overdue follow-ups.", // VERIFY: SME quotation and invoicing project summary
    capabilityTags: ["GST Calculation", "PDF Generation", "Quote Conversion", "Due Follow-Ups", "Client Directory"],
    matchingSolution: {
      path: "/services",
      label: "Explore Custom Business Billing Systems",
      summary: "See how our business automation services eliminate duplicate manual quoting and invoicing tasks for SMEs.",
    },
    relatedProjectIds: ["pharma-quotation-system", "zyops-sales-management-system", "academy-finance-fee-system"],
    overview: [
      "The Quotation & Invoice Generator is a nimble commercial billing application built for small and medium businesses tired of editing fragile tax spreadsheets for every customer order. Creating quotes and converting them cleanly into compliant tax invoices takes seconds inside one consistent browser workspace.", // VERIFY: Streamlined SME billing application
      "Designed around Indian GST rules—supporting CGST, SGST, and IGST splits cleanly alongside customizable terms and branding—the system removes copy-paste pricing slipups across daily dispatches.", // VERIFY: Indian GST calculation support
    ],
    whoItIsFor:
      "Built for Indian SMEs, wholesalers, distributors, and boutique service agencies issuing regular client estimates and GST tax invoices across intra-state and inter-state customers.",
    problemSolved: [
      "Manually duplicating client GSTINs, HSN/SAC codes, and tax formulas across word-processing or spreadsheet templates regularly introduced rounding errors and lost serial numbering.",
      "Tracking which issued invoices remained unpaid required scanning old email attachments because teams had no clean follow-up list sorted by due date.", // VERIFY: Centralized invoice follow-up visibility
    ],
    includedModules: [
      {
        title: "PDF",
        description:
          "Renders crisp, print-ready quotation and invoice PDFs carrying company logos, itemized rate tables, tax summaries, and signature blocks instantly.", // VERIFY: Instant structured PDF output
      },
      {
        title: "Tax Calculation",
        description:
          "Computes intra-state CGST/SGST or inter-state IGST automatically from customer state codes and item tax slabs without manual formula checks.", // VERIFY: Automatic GST split computation
      },
      {
        title: "Follow-Ups",
        description:
          "Flags pending quotations and overdue receivables by age so sales and accounts teams follow up promptly and consistently.", // VERIFY: Quotation and payment follow-up tracking
      },
    ],
    dayToDayWorkflow: [
      "Staff select an existing buyer profile or add new GST registration details once into the client address book.",
      "Saved catalogue services or products populate itemized rates and applicable tax slabs directly into a new quotation.",
      "Upon customer confirmation, one click converts the approved quote into an invoice carrying matching line items and sequential numbering.", // VERIFY: One-click quote-to-invoice conversion
      "Teams download the clean PDF immediately and monitor collection statuses until settled.",
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We review your existing quote and invoice PDF samples, numbering conventions, tax slabs, and customer address fields.",
      },
      {
        step: "Build",
        description:
          "Engineers implement the client book, GST calculation engine, PDF templates, and follow-up filter screens.",
      },
      {
        step: "Launch",
        description:
          "Tax totals and invoice numbering sequences are tested against recent bills before starting live customer issuance.",
      },
      {
        step: "Support",
        description:
          "We remain ready to refine print layouts, add recurring invoice helpers, or export monthly GST summary registers.",
      },
    ],
    faqs: [
      {
        question: "Does the Quotation & Invoice Generator automatically split CGST, SGST, and IGST?",
        answer:
          "Yes. Comparing your company state against the buyer's billing state determines whether intra-state CGST/SGST splits or inter-state IGST applies automatically on every generated quote and invoice.", // VERIFY: State-based GST split logic
      },
      {
        question: "Can we migrate an approved quotation into an invoice without retyping items?",
        answer:
          "Yes. Approved estimates convert straight into draft tax invoices carrying all quantities, rates, and client billing details cleanly, while assigning the next invoice serial number.", // VERIFY: Quote-to-invoice carryover
      },
      {
        question: "Are the generated PDF layouts customizable to match our company letterhead?",
        answer:
          "Yes. Logo placement, colour accents, bank details, HSN summary tables, and payment terms are formatted cleanly into print-ready PDF templates built during setup.", // VERIFY: Branded invoice layout customization
      },
      {
        question: "How do we request a custom SME billing tool built around our workflow?",
        answer:
          "Share sample invoices and any custom discount or tax rules via our contact page to receive a clear scope breakdown and written estimate in INR.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "production-management-system-pharma": {
    id: "production-management-system-pharma",
    slug: "production-management-system-pharma",
    indexLabel: "PROJECT 09 // PHARMA MANUFACTURING",
    metaTitle: "Pharma Production Management System | ZYXEN",
    metaDescription:
      "Inside ZYXEN's Production Management System for pharma and chemical plants: automated batch deduction, FEFO material routing, stock alerts, and logs.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    schemaName: "ZYXEN Pharma Production Management System",
    schemaDescription:
      "Manufacturing batch tracking and raw-material lot control system featuring FEFO expiry routing, automated batch deduction, low-stock alerts, and audit logging.",
    drawerSummary:
      "Designed for small pharmaceutical and chemical manufacturers replacing paper batch binders. Enforces First-Expired, First-Out material selection, deducts raw-material lots per production run, triggers reorder warnings, and preserves traceability.", // VERIFY: Pharma batch and FEFO production system build
    capabilityTags: ["Batch Deduction", "FEFO Lot Routing", "Low-Stock Alerts", "Traceability Logs", "Anonymous Client Safe"],
    matchingSolution: {
      path: "/production-management-software-pharma",
      label: "Compare Pharma Production Software Requirements",
      summary: "Review material quarantine controls, yield checks, and lot traceability requirements in our pharma software guide.",
    },
    relatedProjectIds: ["pharma-quotation-system", "zyops-sales-management-system", "institute-erp-platform"],
    overview: [
      "The Production Management System was created for pharmaceutical and specialty chemical manufacturing units seeking clean digital lot control from inward raw material stores through finished batch output. Rather than piecing together binders and spreadsheets days after production runs finish, supervisors log material consumption cleanly in real time.", // VERIFY: Real-time manufacturing lot control architecture
      "Built specifically to enforce expiry discipline and clear forward-and-backward lot traceability without claiming regulatory authority certification, the platform replaces error-prone manual stock math.",
    ],
    whoItIsFor:
      "Engineered for small and mid-sized pharmaceutical, API, nutraceutical, and specialty chemical plants across Hyderabad industrial corridors and India needing disciplined batch records without overwhelming plant operators.",
    problemSolved: [
      "Stores and floor operators working from clipboards frequently issued newer inward drums ahead of older expiring stock, leading to preventable raw-material spoilage.",
      "Tracing which incoming supplier lots went into a particular finished batch required physically flipping through filing cabinets and reconciling handwritten weights.", // VERIFY: Eliminating manual paper batch tracing
    ],
    includedModules: [
      {
        title: "Batch Deduction",
        description:
          "Subtracts dispensed raw-material quantities straight from matched inward supplier lots as each manufacturing batch progresses.", // VERIFY: Lot-level raw material deduction
      },
      {
        title: "FEFO",
        description:
          "Applies First-Expired, First-Out logic automatically at dispatch and dispensing screens so older approved stock moves cleanly before expiry.", // VERIFY: Automated FEFO lot prioritization
      },
      {
        title: "Audit Trail",
        description:
          "Logs user, timestamp, batch identifier, and adjustment notes chronologically across stores and floor entries for complete inspection clarity.", // VERIFY: Timestamped manufacturing activity history
      },
      {
        title: "Low-Stock Alerts",
        description:
          "Watches net available quantities against configured reorder thresholds, alerting procurement teams proactively before production halts.", // VERIFY: Automated threshold reorder notifications
      },
    ],
    dayToDayWorkflow: [
      "Receiving staff log incoming supplier deliveries by material code, vendor lot number, quantity, and expiry date.",
      "When production raises a batch work order, FEFO queues suggest eligible approved stock lots prioritized by nearest expiry.", // VERIFY: Guided FEFO dispensing queue
      "Operators confirm actual dispensed weights, automatically deducting lot balances and writing entries straight to the batch history.",
      "Procurement teams review low-stock flags daily while supervisors trace full batch genealogy in moments.",
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We study your bill-of-materials formulas, lot numbering scheme, receiving registers, and supervisor sign-offs.",
      },
      {
        step: "Build",
        description:
          "We engineer inward lot entry, FEFO allocation logic, batch deduction screens, and traceable history views cleanly.",
      },
      {
        step: "Launch",
        description:
          "Opening store balances and expiry dates are reconciled beside floor staff before transitioning daily batch logs online.",
      },
      {
        step: "Support",
        description:
          "Our engineers remain ready to extend yield reports, label exports, or multi-godown stock views as output expands.",
      },
    ],
    faqs: [
      {
        question: "How does FEFO material routing prevent expired raw material wastage?",
        answer:
          "When operators prepare a manufacturing run, the system sorts available approved supplier lots by earliest expiry date automatically, stopping newer stock from being picked out of order.", // VERIFY: Automatic FEFO lot sorting
      },
      {
        question: "Do you disclose plant names or proprietary formulation recipes publicly?",
        answer:
          "No. Client identities, vendor details, and proprietary formulation ratios stay strictly private under confidentiality agreements; published project summaries showcase software workflow architecture only.",
      },
      {
        question: "Can this production system handle stage yield logging alongside stores deduction?",
        answer:
          "Yes. During setup, we tailor stage checkboxes, expected versus actual output fields, and wastage reason notes around your plant's actual process sequence.", // VERIFY: Custom stage yield logging
      },
      {
        question: "How do we scope a batch management build for our facility?",
        answer:
          "Reach out via our contact page describing your product lines and monthly batch volume; we map requirements calmly and provide a transparent written estimate in INR.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },

  "interactive-3d-websites": {
    id: "interactive-websites",
    slug: "interactive-3d-websites",
    indexLabel: "PROJECT 10 // INTERACTIVE WEB",
    metaTitle: "Interactive 3D Websites Project Showcase | ZYXEN",
    metaDescription:
      "Inside ZYXEN's Interactive 3D Websites builds: fast initial paint speeds, responsive product showcases, clean search visibility, and smooth mobile browsing.",
    schemaType: "Service",
    schemaName: "ZYXEN Interactive 3D Website Engineering",
    schemaDescription:
      "Bespoke website development combining interactive 3D visuals, smooth motion choreography, fast page loading, and clean technical search visibility.",
    drawerSummary:
      "Bespoke business websites built to combine memorable interactive 3D product showcases and smooth motion with fast initial load speeds, mobile comfort, and search-engine clarity.", // VERIFY: Interactive 3D web projects summary
    capabilityTags: ["Interactive 3D Motion", "Fast Initial Paint", "Mobile-Friendly UI", "Search Visibility", "Easy Content Edits"],
    matchingSolution: {
      path: "/web-development-hyderabad",
      label: "Choosing a Website Development Company in Hyderabad",
      summary: "Compare website outcomes—loading speed, search structure, mobile clarity, and team content updates—before hiring an agency.",
    },
    relatedProjectIds: ["pharma-quotation-system", "aviation-exam-portal", "zyops-sales-management-system"],
    overview: [
      "The Interactive 3D Websites showcase represents ZYXEN's bespoke web builds engineered for founders, engineering firms, and modern brands refusing to settle for slow, generic templates. Buyers routinely close sluggish websites before headline messages finish appearing, costing businesses qualified enquiries every single week.", // VERIFY: Performance-focused interactive web showcase
      "We pair interactive 3D visual storytelling with disciplined loading priorities: crisp text, branding, and call-to-action buttons appear first on screen, while visual scenes enhance atmosphere smoothly across capable devices.", // VERIFY: Staged visual loading strategy
    ],
    whoItIsFor:
      "Designed for technology brands, engineering equipment makers, architecture practices, and specialized institutes in Hyderabad and beyond seeking memorable brand credibility alongside rapid mobile loading and clear enquiry conversions.",
    problemSolved: [
      "Pre-made theme builders packed with dozens of heavy plugins leave business websites feeling laggy on mobile networks, jumping abruptly during load and hiding clear buyer actions.",
      "Conversely, visually ambitious agency builds often overlook basic search visibility, semantic headings, accessible text contrast, and clean enquiry forms.", // VERIFY: Bridging motion appeal and SEO hygiene
    ],
    includedModules: [
      {
        title: "Fast Loading",
        description:
          "Prioritizes crisp headlines, lightweight poster backdrops, compressed imagery, and deferred visual scripts so mobile visitors read content immediately without waiting on heavy downloads.", // VERIFY: Prioritized headline paint before background visuals
      },
      {
        title: "Search Visibility",
        description:
          "Structures clean page URLs, semantic heading hierarchies, descriptive metadata, structured schema tags, and self-referencing canonicals cleanly so search crawlers index every service offering clearly.", // VERIFY: Foundational on-page search engineering
      },
    ],
    dayToDayWorkflow: [
      "Prospective buyers arrive from search or referral links onto an immediately readable hero message with working navigation.",
      "As visitors scroll on desktop or mobile, interactive product layers and subtle card highlights guide attention gently toward service highlights.",
      "Marketing or leadership teams publish fresh articles, case notes, and service edits independently without needing developer support for routine wording changes.", // VERIFY: Independent team content updates
      "Direct enquiry forms and phone links convert buyer interest straight into scheduled sales conversations.",
    ],
    deliveryStages: [
      {
        step: "Discover",
        description:
          "We clarify target buyer keywords, priority service pages, visual tone, and enquiry conversion paths with stakeholders.",
      },
      {
        step: "Build",
        description:
          "Page layouts, custom interactive visuals, responsive typography, and editorial publishing areas are crafted and tested early.",
      },
      {
        step: "Launch",
        description:
          "Cross-device speed, layout stability, metadata hygiene, and contact form delivery are verified cleanly prior to live domain cutover.",
      },
      {
        step: "Support",
        description:
          "Our team assists with new landing pages, search monitoring updates, and visual enhancements as offerings evolve.",
      },
    ],
    faqs: [
      {
        question: "Do interactive 3D visual elements slow down mobile visitors on cellular data?",
        answer:
          "No. Our architecture renders headlines, navigation, and text immediately atop clean lightweight backdrops while gracefully scaling or simplifying 3D depth based on screen capability so mobile journeys stay crisp.", // VERIFY: Device-adaptive 3D quality scaling
      },
      {
        question: "Are text content and service pages easy for search engines to index?",
        answer:
          "Yes. Every visual layer sits strictly behind standard semantic HTML headings, clean paragraphs, structured FAQ accordions, and schema markup so search crawlers read complete page copy effortlessly.",
      },
      {
        question: "Can internal team members update headlines or publish articles after launch?",
        answer:
          "Yes. Websites are handed over with clean publishing tools and straightforward guides allowing non-technical staff to publish new posts and adjust key page text independently.", // VERIFY: Editor-friendly post-launch updates
      },
      {
        question: "How do we start scoping an interactive website build with ZYXEN?",
        answer:
          "Share your target pages, visual inspiration, and key business outcomes on our contact page and we prepare a plain-language written proposal and estimate in INR.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },
};

export function getProjectDetailBySlug(slug: string): ProjectDetailConfig | undefined {
  return PROJECT_DETAILS[slug];
}

export function getAllProjectDetails(): ProjectDetailConfig[] {
  return Object.values(PROJECT_DETAILS);
}
