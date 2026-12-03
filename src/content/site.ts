import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONES, NAV_ITEMS } from "@/lib/site";
import { type SolutionPageConfig, type SolutionStatus } from "./solutions";
import type { FaqItem } from "@/components/dom/FaqAccordion";

export type { SolutionPageConfig, SolutionStatus, FaqItem };
export { solutionsData as solutions } from "./solutions";

export interface NavItem {
  name: string;
  path: string;
}

export interface ContactInfo {
  email: string;
  phones: string[];
  address: string;
  city: string;
  state: string;
  country: string;
  brandLine: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  description: string;
  highlights: string[];
  linkUrl: string;
  linkText: string;
}

export type ProjectStatus = "draft" | "live";

export interface ProjectItem {
  id: string;
  slug: string;
  status: ProjectStatus;
  name: string;
  tagline: string;
  group: "aviation" | "business";
  features: string[];
  badge: string;
  href?: string;
}

export interface RegulatorItem {
  name: string;
  region: string;
}

export interface AviationAuthority {
  code: string;
  name: string;
  region: string;
  questionTypes: string[];
  subjects: string[];
  negativeMarking: string;
  timerPassing: string;
}

export interface AviationModule {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  href: string;
  linkLabel: string;
}

export interface FounderProfile {
  name: string;
  initials: string;
  label: string;
  role?: string;
  focus?: string;
  sameAs?: string;
  image?: string;
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
    location: string;
  };
  contact: ContactInfo;
  navItems: NavItem[];
  home: {
    hero: {
      headline: string;
      subHeadline: string;
      primaryCta: string;
      secondaryCta: string;
      aviationCta: string;
    };
    mission: {
      tag: string;
      heading: string;
      paragraphs: string[];
      closingLine: string;
    };
    capabilities: {
      heading: string;
      linkLabel: string;
      items: {
        title: string;
        description: string;
      }[];
    };
    partnership: {
      tag: string;
      heading: string;
      paragraphs: string[];
      closingStatement: string;
    };
    industries: {
      tag: string;
      heading: string;
      intro: string;
      items: {
        code: string;
        category: string;
        title: string;
        description: string;
        href: string;
        linkLabel: string;
        highlights: string[];
      }[];
      principles: {
        title: string;
        detail: string;
      }[];
    };
    delivery: {
      tag: string;
      heading: string;
      intro: string;
      steps: {
        number: string;
        title: string;
        description: string;
      }[];
      standards: string[];
    };
    cta: {
      eyebrow: string;
      heading: string;
      description: string;
      primaryButton: string;
      secondaryButton: string;
    };
    faqs: FaqItem[];
  };
  about: {
    tag: string;
    headline: string;
    intro: string;
    whoWeAreTitle: string;
    whoWeAreParagraphs: string[];
    audiencesTitle: string;
    audiences: {
      index: string;
      title: string;
      description: string;
      href: string;
      linkLabel: string;
    }[];
    storyTitle: string;
    storyBody: string;
    processSteps: {
      number: string;
      title: string;
      description: string;
    }[];
    quote: string;
    pillarsTitle: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
    areasTitle: string;
    areasBody: string[];
    exclusionsTitle: string;
    exclusionsList: string[];
    founders: {
      eyebrow: string;
      heading: string;
      statementTitle: string;
      vision: string;
      visionParagraphs: string[];
      closingLine: string;
      coordinatesLabel: string;
      items: FounderProfile[];
      principles: {
        number: string;
        title: string;
        description: string;
      }[];
    };
    faqs: FaqItem[];
  };
  servicesIntro: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  services: ServiceItem[];
  servicesFaqs: FaqItem[];
  projectGroups: {
    aviation: {
      title: string;
      subtitle: string;
    };
    business: {
      title: string;
      subtitle: string;
    };
  };
  projects: ProjectItem[];
  projectsFaqs: FaqItem[];
  regulators: {
    list: RegulatorItem[];
    note: string;
  };
  aviation: {
    badge: string;
    headline: string;
    subHeadline: string;
    pitch: string;
    modulesTitle: string;
    modulesSubtitle: string;
    modules: AviationModule[];
    authoritiesTitle: string;
    authoritiesSubtitle: string;
    authorities: AviationAuthority[];
    regulatorNote: string;
    otherInstitutes: {
      title: string;
      description: string;
      types: string[];
    };
    cta: {
      heading: string;
      description: string;
      buttonText: string;
    };
    faqs: FaqItem[];
  };
  contactPage: {
    stepsTitle: string;
    steps: { number: string; title: string; description: string }[];
    faqs: FaqItem[];
  };
  budgetOptions: string[];
  form: {
    heading: string;
    subtitle: string;
    buttonText: string;
    sendingText: string;
    successMessage: string;
    placeholders: {
      name: string;
      email: string;
      phone: string;
      organisation: string;
      budget: string;
      message: string;
    };
  };
}

export const siteContent: SiteContent = {
  brand: {
    name: "ZYXEN",
    tagline: "Intelligence Meets Elegance",
    location: "Hyderabad, Telangana, India",
  },
  contact: {
    email: CONTACT_EMAIL,
    phones: CONTACT_PHONES,
    address: CONTACT_ADDRESS,
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    brandLine: "Intelligence Meets Elegance",
  },
  navItems: NAV_ITEMS,
  home: {
    hero: {
      headline: "ENGINEERING EXPERIENCES.",
      subHeadline:
        "ZYXEN is a software development company in Hyderabad building aviation academy software, exam portals, fee systems, admissions tools, ERP, and fast websites across India.",
      primaryCta: "Start a project",
      secondaryCta: "Browse Portfolio",
      aviationCta: "Explore Aviation Solutions",
    },
    mission: {
      tag: "THE ZYXEN STANDARD",
      heading: "Technology Should Work Around Your Business. Not the Other Way Around.",
      paragraphs: [
        "Every business has its own way of working, its own challenges and its own ambitions. At ZYXEN, we build technology around those realities.",
        "We bring together thoughtful engineering, intuitive user experiences and dependable systems to create digital solutions that make everyday operations easier and help businesses prepare for what's next.",
      ],
      closingLine: "Understand the need. Engineer the solution. Stand behind the result.",
    },
    capabilities: {
      heading: "Capabilities",
      linkLabel: "Explore Aviation Solutions",
      items: [
        {
          title: "Exam & Admissions Systems",
          description:
            "Examination platforms, timed assessments, question banks and admission workflows designed around the requirements of training institutions.", // VERIFY: Exam and admission workflows for training institutions
        },
        {
          title: "ERP & Operations",
          description:
            "Connected systems for billing, fee management, inventory, quotations, invoicing and everyday business operations.", // VERIFY: Connected operational workflows
        },
        {
          title: "Modern Web Applications",
          description:
            "Responsive websites and custom web applications designed to deliver intuitive experiences, strong performance and room to grow.",
        },
      ],
    },
    partnership: {
      tag: "MORE THAN A VENDOR",
      heading: "Your Business. Your Goals. Our Team.",
      paragraphs: [
        "We don't believe technology should be treated as a one-time delivery. The best solutions come from understanding a business, staying involved and continuously improving what has been built.",
        "At ZYXEN, we work alongside your people as an extension of your internal development and IT team. We learn how your business operates, understand the challenges you face and help turn your requirements into practical technology.",
        "Whether you need a new platform, improvements to an existing system, ongoing technical support or a team to help shape your next digital initiative, we're here to work with you.",
      ],
      closingStatement: "Not just building for your business. Building with your business.",
    },
    industries: {
      tag: "INDUSTRIES WE ENGINEER FOR",
      heading: "Focused Digital Solutions Shaped Around Real Operations.",
      intro:
        "As an engineering-led software development company in Hyderabad, ZYXEN builds bespoke systems for organizations whose daily operations require more clarity, reliability, and control than generic templates allow.",
      items: [
        {
          code: "01 / AVIATION",
          category: "Flight & Ground Training",
          title: "Aviation Training Academies & Flight Schools",
          description:
            "Dedicated aviation academy software covering student admission onboarding, ground-class attendance, fee instalment ledgers, document validity alerts, and structured training administration across India.",
          href: "/aviation-academy-software",
          linkLabel: "Explore Aviation Software",
          highlights: ["Student Rosters", "Fee Ledgers", "Expiry Tracking"],
        },
        {
          code: "02 / EDUCATION & LMS",
          category: "LMS, CO & Assessment",
          title: "Educational Institutes, LMS & CO Platforms",
          description:
            "Custom Learning Management Systems (LMS) with structured Course Outcome (CO) components, syllabus-aligned lesson libraries, CO mapping and attainment tracking, question banks, and timed exam portals for colleges, coaching centres, and training academies.",
          href: "/erp-for-educational-institutes",
          linkLabel: "Explore LMS & Institute ERP",
          highlights: ["LMS Course Delivery", "CO Mapping & Attainment", "Exam Engines"],
        },
        {
          code: "03 / MANUFACTURING",
          category: "Pharma & Production",
          title: "Pharmaceutical & Industrial Manufacturing",
          description:
            "Tailored production management software that brings formulation schedules, batch traceability, raw-material stock logs, purchase tracking, and dispatch documentation into one dependable workspace.",
          href: "/production-management-software-pharma",
          linkLabel: "View Production Software",
          highlights: ["Batch Traceability", "Stock Control", "Dispatch Ready"],
        },
        {
          code: "04 / ENTERPRISE",
          category: "Business Systems & Web",
          title: "Growing Businesses & Multi-Team Organizations",
          description:
            "Connected business management software, ERP and operations software, multi-currency quotation builders, GST-ready billing workflows, and high-speed websites tailored cleanly to how your staff already work.",
          href: "/projects",
          linkLabel: "Browse Built Systems",
          highlights: ["ERP & Billing", "Quotation Tools", "Custom Web Apps"],
        },
      ],
      principles: [
        {
          title: "Built Around Your Rules",
          detail: "Every screen, approval step, and ledger calculation follows your exact business policy rather than rigid generic software constraints.",
        },
        {
          title: "Zero Ongoing Per-Seat Surprises",
          detail: "Expand across additional batches, branches, and internal staff members without escalating monthly per-user licensing fees.",
        },
        {
          title: "Direct Hyderabad Engineering",
          detail: "Collaborate directly with the founders and engineers building your system—with structured video walkthroughs and written specifications.",
        },
      ],
    },
    delivery: {
      tag: "HOW ZYXEN DELIVERS",
      heading: "Structured Clarity From Discovery to Daily Production.",
      intro:
        "Good custom software development feels predictable and grounded at every stage. We follow a four-step collaborative rhythm built around clarity before code.",
      steps: [
        {
          number: "01",
          title: "Operational Discovery",
          description:
            "We review your current spreadsheets, paper logs, and manual handoffs alongside your administrators and operations leads to identify what truly slows teams down.",
        },
        {
          number: "02",
          title: "Architecture & Itemized Estimate",
          description:
            "Before engineering begins, you receive a plain-language specification mapping user roles, key workflows, and an itemized milestone estimate in INR.",
        },
        {
          number: "03",
          title: "Iterative Staged Previews",
          description:
            "Each milestone deploys to a private staging link so your team can click through live forms, reports, and mobile views early—eliminating late surprises.",
        },
        {
          number: "04",
          title: "Rollout & Continuous Evolution",
          description:
            "After launch, our team stays engaged to onboard staff smoothly, refine dashboards, and build new capabilities as your organization scales forward.",
        },
      ],
      standards: [
        "Role-Based Permissions & Clean Audit Trails",
        "Responsive Desktop, Tablet & Mobile Ergonomics",
        "Automated Daily Backup & Recovery Hygiene",
        "Clear Written Handover & Practical Training",
      ],
    },
    cta: {
      eyebrow: "ZYXEN — Intelligence Meets Elegance.",
      heading: "LET'S BUILD TOGETHER.",
      description:
        "Whether you need a long-term technology partner for custom software development, specialized aviation academy software, or scalable web applications, collaborate directly with our Hyderabad team.",
      primaryButton: "Start a project",
      secondaryButton: "View Capabilities",
    },
    faqs: [
      {
        question: "What does ZYXEN build as a Hyderabad software agency?",
        answer:
          "ZYXEN builds custom business applications, operational dashboards, automated quotation tools, high-speed corporate websites, and specialized aviation academy software. Every system is scoped directly around your daily workflows, staff roles, and business goals rather than forcing rigid off-the-shelf software templates. You can explore our complete offerings on the services page.",
        links: [
          { label: "aviation academy software", href: "/aviation-academy-software" },
          { label: "services page", href: "/services" },
        ],
      },
      {
        question: "Do you work with aviation training institutes outside Hyderabad?",
        answer:
          "Yes. While our engineering team operates from Hyderabad, Telangana, we serve flight schools, ground training academies, educational institutes, and manufacturers across India as well as remotely worldwide. Communication stays structured through video walkthroughs, written specifications, and staged previews before rollout. Visit our aviation solutions page to review available academy modules.",
        links: [{ label: "aviation solutions page", href: "/aviation-academy-software" }],
      },
      {
        question: "How much does custom software or website development cost at ZYXEN?",
        answer:
          "Project costs depend directly on your functional scope, number of user roles, integrations, and custom workflows required. After an initial discovery call to map every screen and business rule, we provide a clear written estimate in INR with itemized milestones before work starts. Reach out through our contact page to request a tailored quote.",
        links: [{ label: "contact page", href: "/contact" }],
      },
      {
        question: "Can ZYXEN build software for manufacturing and small businesses too?",
        answer:
          "Yes. Alongside aviation training academies, we engineer tailored production management software for pharma manufacturers, multi-currency quotation tools, inventory tracking boards, and GST-ready billing systems for growing businesses. You can see examples of our delivery focus and system capabilities across our selected software projects.",
        links: [
          { label: "production management software for pharma", href: "/production-management-software-pharma" },
          { label: "selected software projects", href: "/projects" },
        ],
      },
      {
        question: "Why choose custom web software instead of generic ready-made tools?",
        answer:
          "Custom software models your exact fee instalments, exam patterns, quotation rules, and staff permissions without forcing awkward spreadsheet workarounds or charging ongoing per-student subscription surcharges as you grow. Teams save daily administrative hours because every button matches their real process. Read more about our engineering approach on the about page.",
        links: [{ label: "about page", href: "/about" }],
      },
      {
        question: "How do we start a new project discussion with your team?",
        answer:
          "You can start by sharing a brief outline of your website, exam engine, or workflow requirements via our online inquiry form, email, or phone. We review your current process, clarify practical priorities, and schedule a focused walkthrough before preparing a written proposal. Send your inquiry today through the contact page.",
        links: [{ label: "contact page", href: "/contact" }],
      },
    ],
  },
  about: {
    tag: "Hyderabad Software & Web Agency",
    headline: "ABOUT ZYXEN",
    intro:
      "ZYXEN is an independent software and web development company in Hyderabad, Telangana, India. We build dependable websites, custom business software, workflow automation, and specialized aviation academy software for training institutes, manufacturers, and growing teams across India.", // VERIFY: Hyderabad base and agency scope
    whoWeAreTitle: "A Software and Web Development Company in Hyderabad",
    whoWeAreParagraphs: [
      "Technology is constantly evolving, but what truly matters is how people experience it. We believe great software should be intelligent in the way it works, elegant in the way it feels, and dependable in the value it delivers.", // VERIFY: Our Story opening philosophy
      "ZYXEN was founded by Nishanth Pallay and Sathvik Devanapalli with a shared vision: to bring intelligence and elegance together through thoughtfully engineered digital experiences.", // VERIFY: Founding vision and founder names
      "We believe businesses deserve more than solutions that simply fulfil a requirement. They deserve technology that understands their needs, simplifies complexity and grows alongside their ambitions. That's why we focus on creating digital products that combine intuitive design, powerful functionality, scalability and long-term reliability.", // VERIFY: Product engineering values
      "From custom software and business platforms to specialised digital solutions, we approach every project with the same commitment: understanding the people behind the requirement, solving the right problems and making every interaction meaningful.", // VERIFY: Solution delivery commitment
      "For us, technology isn't just about what can be built. It's about what can be made better.", // VERIFY: Brand philosophy closing line
    ],
    audiencesTitle: "What We Build & For Whom",
    audiences: [
      {
        index: "01",
        title: "Aviation Academies & Flight Schools",
        description:
          "Pilot mock exam portals following DGCA, FAA, and EASA patterns, multi-stage student fee ledgers, faculty payslips, admissions tracking, and academy ERP modules.", // VERIFY: Aviation academy modules
        href: "/aviation-academy-software",
        linkLabel: "Explore Aviation Software",
      },
      {
        index: "02",
        title: "Educational & Coaching Institutes",
        description:
          "Enquiry-to-enrolment pipelines, document checklists, fee schedules, classroom timetables, and student assessment tools for colleges and coaching centres.", // VERIFY: Educational institute systems
        href: "/erp-for-educational-institutes",
        linkLabel: "View Institute ERP",
      },
      {
        index: "03",
        title: "Pharma & Equipment Manufacturers",
        description:
          "Batch manufacturing records, lot traceability, quarantine holds, yield checks, and multi-currency equipment quotation generators for plant and sales teams.", // VERIFY: Pharma and manufacturing platforms
        href: "/production-management-software-pharma",
        linkLabel: "Explore Pharma Systems",
      },
      {
        index: "04",
        title: "Small & Growing Businesses",
        description:
          "Fast, mobile-ready business websites built for search visibility, interactive product showcases, GST quotation tools, and workflow automation boards.", // VERIFY: Small business systems and websites
        href: "/web-development-hyderabad",
        linkLabel: "See Web Development",
      },
    ],
    storyTitle: "How a Project Works",
    storyBody:
      "Every engagement follows six clear phases—from mapping your real business rules and pricing milestones to staged reviews and smooth long-term support—so expectations stay aligned without guesswork.", // VERIFY: Six-phase delivery workflow
    processSteps: [
      {
        number: "01",
        title: "Discover",
        description:
          "We listen to how your team currently works—reviewing spreadsheets, fee rules, question banks, paper batch forms, or your existing website—to uncover daily bottlenecks and exact goals.",
      },
      {
        number: "02",
        title: "Plan",
        description:
          "We organize user roles, screen maps, core modules, data relationships, and a clear written specification along with an itemized written estimate in INR before development begins.", // VERIFY: Written specification and estimate before build
      },
      {
        number: "03",
        title: "Design",
        description:
          "We create clean, high-contrast interfaces tailored for desktop desks, office laptops, and mobile phones, prioritizing readable typography, accessible navigation, and minimal friction for staff and customers.",
      },
      {
        number: "04",
        title: "Build",
        description:
          "Software modules are built iteratively in staged previews so your key stakeholders can click through working workflows early, confirm calculation logic, and suggest practical refinements.", // VERIFY: Iterative staged previews
      },
      {
        number: "05",
        title: "Launch",
        description:
          "Once verified with sample test data and real scenarios, we migrate initial records, set up live domain routing, verify search indexing and security checks, and walk your staff through daily operation.", // VERIFY: Data onboarding and staff walkthrough at launch
      },
      {
        number: "06",
        title: "Support",
        description:
          "After launch, the same team remains accessible to update syllabus patterns, refine tax fields, monitor speed, and build additional modules as your organisation grows.", // VERIFY: Post-launch maintenance and rule adjustments
      },
    ],
    quote: "ZYXEN — Intelligence Meets Elegance.",
    pillarsTitle: "Why Teams Choose Us",
    pillars: [
      {
        number: "01",
        title: "Clear Written Scope",
        description:
          "Every feature, user permission, and deliverable is documented upfront in plain language so there are zero surprise changes halfway through a build.", // VERIFY: Upfront written project scope
      },
      {
        number: "02",
        title: "One Point of Contact",
        description:
          "You communicate directly with one dedicated lead connected to the people designing and building your platform—eliminating lost details in long agency chains.", // VERIFY: Single point of contact workflow
      },
      {
        number: "03",
        title: "Written Estimates First",
        description:
          "After our initial requirements discussion, we provide a transparent written cost and milestone estimate in INR tailored to your exact scope before you commit.", // VERIFY: Written estimate in INR after discovery
      },
      {
        number: "04",
        title: "No Ongoing User Tax",
        description:
          "Unlike commercial subscriptions that charge higher recurring fees as your student count or staff roster grows, our custom systems are built to scale with your business.", // VERIFY: No per-student subscription lock-in model
      },
    ],
    areasTitle: "Areas Served",
    areasBody: [
      "Our core studio is located in Hyderabad, Telangana, India. We work closely in person or remotely with businesses across HITEC City, Gachibowli, Madhapur, Secunderabad, and industrial estates around Hyderabad.",
      "Beyond Telangana, we regularly partner remotely with aviation academies, training centres, and manufacturers across India—as well as international flight training organisations looking for reliable software delivery with clear communication.", // VERIFY: Serving Hyderabad, Telangana, India, and remote global clients
    ],
    exclusionsTitle: "What We Do Not Do",
    exclusionsList: [
      "We do not sell mass-produced, bloated website templates stitched together with fragile plugins.",
      "We do not claim regulatory approval from authorities such as DGCA, FAA, EASA, or pharmaceutical regulators—software is configured around their published patterns and your internal rules.",
      "We do not make false timeline guarantees or vague search-ranking promises before scoping your requirements.",
      "We do not display client names or private operational data publicly, protecting every partner's confidentiality.",
    ],
    founders: {
      eyebrow: "THE FOUNDERS",
      heading: "The People & Conviction Behind ZYXEN", // VERIFY: Leadership heading introducing founders section
      statementTitle: "Built on Purpose. Designed for Progress.", // VERIFY: Founders section editorial heading
      vision:
        "Born in Hyderabad, ZYXEN brings together thoughtful engineering, purposeful design and a deep understanding of how businesses work.", // VERIFY: Shared leadership philosophy and Hyderabad roots
      visionParagraphs: [
        "Born in Hyderabad, ZYXEN brings together thoughtful engineering, purposeful design and a deep understanding of how businesses work.", // VERIFY: Hyderabad origins and positioning
        "We stay closely involved in every project, creating digital solutions that are intuitive to use, reliable in performance and ready to scale. Because we believe exceptional technology should not make things more complicated — it should make possibilities greater.", // VERIFY: Hands-on execution and scalability focus
      ],
      closingLine:
        "Intelligence in every solution. Elegance in every experience. Reliability in every detail.", // VERIFY: Founders closing editorial statement
      coordinatesLabel: "17.3850° N, 78.4867° E · HYDERABAD", // VERIFY: Hyderabad studio coordinate marker
      items: [
        {
          name: "Nishanth Pallay", // VERIFY: Founder Nishanth Pallay
          initials: "NP",
          label: "Founder 01",
        },
        {
          name: "Sathvik Devanapalli", // VERIFY: Founder Sathvik Devanapalli
          initials: "SD",
          label: "Founder 02",
        },
      ],
      principles: [
        {
          number: "01",
          title: "Precision",
          description: "every system is scoped, built and checked with care.", // VERIFY: Founder operating principle Precision
        },
        {
          number: "02",
          title: "Clarity",
          description: "plain language, written estimates, no surprises.", // VERIFY: Founder operating principle Clarity
        },
        {
          number: "03",
          title: "Craft",
          description: "design that feels good to use and stays fast on every device.", // VERIFY: Founder operating principle Craft
        },
      ],
    },
    faqs: [
      {
        question: "Who is behind ZYXEN and where is the company based?",
        answer:
          "ZYXEN is an independent software engineering and web design studio operating from Hyderabad, Telangana, India. Our builders and designers work directly with aviation academies, educational institutes, pharma manufacturers, and local businesses to craft custom web applications and fast websites. Visit our contact page to connect directly with our Hyderabad team.",
        links: [{ label: "contact page", href: "/contact" }],
      },
      {
        question: "Does ZYXEN offer off-the-shelf software or custom builds?",
        answer:
          "We specialize in custom-fitted software built around your real operations rather than rigid, one-size-fits-all templates. For aviation institutes, we offer modular building blocks—mock exam portals, student fee ledgers, admissions CRM, and ERP—configured cleanly to match your rules. You can review these modules on our aviation academy software page.",
        links: [{ label: "aviation academy software page", href: "/aviation-academy-software" }],
      },
      {
        question: "How does ZYXEN handle project pricing and estimates?",
        answer:
          "Pricing depends strictly on project scope, user roles, integrations, and custom workflows. Rather than guessing upfront, we review your workflows in a focused call and send a written estimate in INR breaking down deliverables and payment milestones. Check our services page or contact us to get started.",
        links: [
          { label: "services page", href: "/services" },
          { label: "contact us", href: "/contact" },
        ],
      },
      {
        question: "What happens if our business requirements change after launch?",
        answer:
          "Custom software is meant to adapt alongside your organisation. Because our modular platforms belong cleanly to your workflow rather than locked third-party templates, our team supports post-launch updates, syllabus adjustments, new reports, and extra modules as needed. Explore our custom work on the projects page.",
        links: [{ label: "projects page", href: "/projects" }],
      },
      {
        question: "Can academies and companies outside Telangana work with ZYXEN?",
        answer:
          "Yes. While we meet Hyderabad and Telangana clients in person when convenient, our discovery calls, staged demos, training walkthroughs, and support workflows are designed for seamless remote collaboration across India and globally. See all supported systems on our web development services overview.",
        links: [{ label: "web development services overview", href: "/services" }],
      },
    ],
  },
  servicesIntro: {
    eyebrow: "Capabilities & Outcomes",
    headline: "SOFTWARE & WEB.",
    description:
      "Tailored website development, business automation, technical SEO services, and academy platforms built around speed and measurable results.",
  },
  services: [
    {
      id: "custom-software",
      number: "01",
      name: "Custom Software & Web Apps",
      description:
        "Tailored web applications built around your exact operational workflows, department permissions, and internal business rules without rigid template compromises.", // VERIFY: Custom operational software
      highlights: ["Role-Based Access", "Operational Portals", "Custom Dashboards", "Structured Reports"], // VERIFY: Custom operational portals
      linkUrl: "/projects#zyops",
      linkText: "Explore Custom Systems",
    },
    {
      id: "interactive-3d",
      number: "02",
      name: "Interactive 3D Websites",
      description:
        "Engaging 3D and motion-driven web experiences that showcase high-value engineering products and modern brands smoothly without slowing down mobile devices.",
      highlights: ["3D Product Showcases", "Smooth Scroll Motion", "Responsive Interaction", "Fast Initial Load"],
      linkUrl: "/projects#interactive-websites",
      linkText: "View Interactive Sites",
    },
    {
      id: "business-automation",
      number: "03",
      name: "Business Automation Systems",
      description:
        "Practical business automation workflows that connect quotations, billing, batch records, and notifications to reduce repetitive manual data entry.", // VERIFY: Automation pipelines
      highlights: ["Quotation Workflows", "Automated Alerts", "Reduced Data Entry", "Activity Logs"], // VERIFY: System integration and logging
      linkUrl: "/production-management-software-pharma",
      linkText: "See Automation Systems",
    },
    {
      id: "exam-admissions",
      number: "04",
      name: "Exam Portals, LMS & CO Systems",
      description:
        "Online Learning Management Systems (LMS), Course Outcome (CO) mapping and attainment components, test-prep engines, and admission pipelines configured around regulatory syllabi and institutional rules.", // VERIFY: Pilot mock exam portals, LMS modules, CO mapping, and admissions deployments
      highlights: ["LMS Course Modules", "CO Attainment Tracking", "Timed Simulations", "Enquiry Pipeline"], // VERIFY: Exam simulation, LMS, and intake highlights
      linkUrl: "/erp-for-educational-institutes",
      linkText: "View LMS, CO & Exam Systems",
    },
    {
      id: "erp-finance",
      number: "05",
      name: "ERP, Finance & Fee Management",
      description:
        "Centralized platforms for student fee collection, instalment billing, faculty payslip software, quotation generation, inventory sync, and GST-formatted invoicing.", // VERIFY: Academy fee collection and quotation system implementation
      highlights: ["Student Fee Ledgers", "GST Invoice Layouts", "Stock & Inventory", "Audit Trail"], // VERIFY: Fee ledgers and invoicing layouts
      linkUrl: "/fee-and-finance-software-for-academies",
      linkText: "View Fee & ERP Modules",
    },
    {
      id: "website-development",
      number: "06",
      name: "Website Development & SEO Services",
      description:
        "Fast, mobile-friendly website development and technical SEO services built to present your brand clearly, rank cleanly in search, and convert visitors into genuine buyer enquiries.",
      highlights: ["Fast Loading Pages", "Search Visibility", "Mobile-First Layout", "Easy Team Updates"],
      linkUrl: "/web-development-hyderabad",
      linkText: "Explore Website Development",
    },
  ],
  servicesFaqs: [
    {
      question: "What does your website development and SEO services package include?",
      answer:
        "Our website development service includes custom design tailored to your brand, clean mobile-responsive layouts, fast page loading, clear enquiry forms, and foundational SEO services such as structured schema markup, semantic headings, clean URLs, and self-referencing canonicals. Every site is engineered so your team can update articles easily. Read full details on our Hyderabad website development page.",
      links: [{ label: "Hyderabad website development page", href: "/web-development-hyderabad" }],
    },
    {
      question: "Do interactive 3D websites work smoothly on mobile phones without slowing down?",
      answer:
        "Yes. We build interactive 3D visuals with lightweight fallback scenes and device-aware quality scaling so pages paint their headlines and calls-to-action immediately on phones, tablets, and older laptops before rendering subtle 3D layers in the background. You can browse live interactive examples in our software projects portfolio.",
      links: [{ label: "software projects portfolio", href: "/projects" }],
    },
    {
      question: "When should a business invest in custom software instead of spreadsheets?",
      answer:
        "When multiple staff members edit shared spreadsheets, lose quotation versions, miss payment follow-ups, or struggle to audit inventory changes, custom software removes manual errors immediately. A role-restricted web application keeps every team member looking at accurate live figures from any browser. Learn more about how we scope software on our about page.",
      links: [{ label: "about page", href: "/about" }],
    },
    {
      question: "How can business automation help reduce manual data entry for small teams?",
      answer:
        "Business automation connects steps that teams currently copy by hand—such as moving an enrolled student directly from admissions into the fee ledger, converting equipment selections into branded PDF quotations, or calculating production yields automatically from raw material dispensing logs. Review our industrial tracking approach on our pharma production management page.",
      links: [{ label: "pharma production management page", href: "/production-management-software-pharma" }],
    },
    {
      question: "How are your exam portals and admissions systems tailored for institutes?",
      answer:
        "Instead of forcing flight schools and coaching academies into generic quiz tools, we configure syllabus categories, subject timers, optional negative marking, passing benchmarks, and custom applicant document checklists around your specific program rules. Explore all capabilities on our aviation exam portal and admission software pages.",
      links: [
        { label: "aviation exam portal", href: "/aviation-exam-portal-software" },
        { label: "admission software", href: "/admission-management-software" },
      ],
    },
    {
      question: "Can your ERP and fee software manage multi-stage payments and payslips?",
      answer:
        "Yes. Our finance and ERP systems track individual student fee ledgers across ground school, simulator hours, and flying instalments alongside GST-formatted invoices, overdue reminders, and faculty payslip generation. Modules can launch together or step-by-step depending on your academy priorities. View our fee management and institute ERP solutions.",
      links: [
        { label: "fee management", href: "/fee-and-finance-software-for-academies" },
        { label: "institute ERP", href: "/erp-for-educational-institutes" },
      ],
    },
    {
      question: "How does ZYXEN price custom web development and software projects?",
      answer:
        "Project pricing depends on scope—how many screens, user roles, workflows, and external integrations your system requires. After a structured discovery discussion to document exact requirements, we prepare an itemized written estimate in INR with transparent milestone payments before any build starts. Visit our contact page to request a project quote.",
      links: [{ label: "contact page", href: "/contact" }],
    },
    {
      question: "What does your software delivery process look like from start to launch?",
      answer:
        "Every build moves through six transparent stages: discovering your current bottlenecks, planning screen specs and user permissions, designing accessible interfaces, building in previewable stages, launching with verified sample data, and supporting updates post-launch. You work with one consistent contact throughout. Review our full six-step process on the about page.",
      links: [{ label: "about page", href: "/about" }],
    },
  ],
  projectGroups: {
    aviation: {
      title: "For Aviation Academies and Institutes",
      subtitle: "Dedicated testing engines, fee management, student pipelines, and multi-branch operations.",
    },
    business: {
      title: "For Businesses",
      subtitle: "Operations software, task execution, invoicing systems, batch tracking, and interactive web presences.",
    },
  },
  projects: [
    {
      id: "exam-portals",
      slug: "aviation-exam-portal",
      status: "draft",
      name: "Exam Portals",
      tagline: "Mock exam and test-prep engine for pilot-licence training", // VERIFY: Configured for pilot mock exams at an aviation academy client
      group: "aviation",
      badge: "Aviation Academy",
      features: [
        "syllabus mapping per authority",
        "timed simulation",
        "negative marking",
        "instant analytics",
      ],
      href: "/aviation-exam-portal-software",
    },
    {
      id: "finance-fee",
      slug: "academy-finance-fee-system",
      status: "draft",
      name: "Finance & Fee System",
      tagline: "Fees, quotations, invoices, payslips and student billing for academies", // VERIFY: Implemented student fee management for an aviation academy client
      group: "aviation",
      badge: "Aviation Academy",
      features: ["ledger", "invoicing", "audit trail"],
      href: "/fee-and-finance-software-for-academies",
    },
    {
      id: "admissions",
      slug: "admission-management-system",
      status: "draft",
      name: "Admissions System",
      tagline: "Enquiry-to-enrolment tracking for institutes", // VERIFY: Deployed for enquiry and enrolment pipeline tracking
      group: "aviation",
      badge: "Academy & Institute",
      features: ["applications", "status pipeline", "reports"],
      href: "/admission-management-software",
    },
    {
      id: "erp-platform",
      slug: "institute-erp-platform",
      status: "draft",
      name: "ERP Platform",
      tagline: "One system for sales, stock and accounts", // VERIFY: ERP system for sales and accounts
      group: "aviation",
      badge: "Institute ERP",
      features: ["multi-unit", "roles", "inventory sync"],
      href: "/erp-for-educational-institutes",
    },
    {
      id: "pharma-quotation-system",
      slug: "pharma-quotation-system",
      status: "draft",
      name: "Pharmaceutical Engineering Quotation System",
      tagline:
        "A digital quotation management platform designed for pharmaceutical engineering equipment businesses, supporting product selection, pricing calculations, multi-currency quotations, branded PDF generation and quotation tracking.",
      group: "business",
      badge: "Pharma",
      features: [
        "role-based access for sales and admin teams",
        "product catalogue with live totals",
        "INR and USD conversion",
        "branded PDF quotations",
        "quotation status tracking (pending, approved, rejected)",
        "installable on phones as an app",
      ],
      href: "/production-management-software-pharma",
    },
    {
      id: "zyops",
      slug: "zyops-sales-management-system",
      status: "draft",
      name: "ZyOps",
      tagline: "Sales and operations management", // VERIFY: ZyOps sales and operations tool
      group: "business",
      badge: "Operations Tool",
      features: ["invoices", "work-in-progress board", "quotations", "accounts"],
      href: "/services",
    },
    {
      id: "goalflow",
      slug: "goalflow-goal-tracking-platform",
      status: "draft",
      name: "GoalFlow",
      tagline: "Milestone and team execution tracking", // VERIFY: GoalFlow team execution tracking
      group: "business",
      badge: "Team Execution",
      features: ["goals", "progress analytics", "tasks"],
      href: "/services",
    },
    {
      id: "quotation-invoice",
      slug: "quotation-and-invoice-generator",
      status: "draft",
      name: "Quotation & Invoice Generator",
      tagline: "GST-ready quotes and invoices for SMEs", // VERIFY: SME quotation and invoice generator
      group: "business",
      badge: "Billing System",
      features: ["PDF", "tax calculation", "follow-ups"],
      href: "/services",
    },
    {
      id: "production-management",
      slug: "production-management-system-pharma",
      status: "draft",
      name: "Production Management",
      tagline: "Batch tracking and raw-material control for pharma and chemical manufacturing", // VERIFY: Configured with batch deduction and FEFO logic for small pharma manufacturing
      group: "business",
      badge: "Manufacturing ERP",
      features: ["batch deduction", "FEFO", "audit trail", "low-stock alerts"],
      href: "/production-management-software-pharma",
    },
    {
      id: "interactive-websites",
      slug: "interactive-3d-websites",
      status: "draft",
      name: "Interactive Websites",
      tagline: "High-speed interactive websites with 3D visuals and smooth motion", // VERIFY: Interactive 3D and motion web projects
      group: "business",
      badge: "Web presences",
      features: ["fast loading", "search visibility"],
      href: "/web-development-hyderabad",
    },
  ],
  projectsFaqs: [
    {
      question: "Are the software projects shown here customizable for our workflows?",
      answer:
        "Yes. Every system showcased across our portfolio reflects operational architecture that we adapt cleanly around each organisation's fee schedules, syllabus patterns, approval chains, and branding. Rather than forcing fixed templates, we adjust data fields, reports, and permissions before deployment. Discuss your exact fit on our contact page.",
      links: [{ label: "contact page", href: "/contact" }],
    },
    {
      question: "Why do these portfolio case summaries avoid listing client company names?",
      answer:
        "ZYXEN protects the commercial confidentiality of every partner we serve. Instead of broadcasting client names or private operational data, we describe system capabilities, problem structures, and workflow design patterns honestly—such as aviation ground schools and pharmaceutical engineering equipment businesses. You can read our privacy principles on the about page.",
      links: [{ label: "about page", href: "/about" }],
    },
    {
      question: "Can we deploy just one project module first, such as exam practice or quoting?",
      answer:
        "Yes. Organisations regularly begin with a single high-impact module—for example, a DGCA and FAA mock test engine or a pharmaceutical equipment quotation generator—before connecting billing or ERP dashboards later. Modular architecture prevents upfront complexity. Explore our phased capabilities on the services page.",
      links: [{ label: "services page", href: "/services" }],
    },
    {
      question: "How much does a custom system similar to these software projects cost?",
      answer:
        "Cost depends on feature depth, custom PDF formats, user permission levels, and whether historical spreadsheet data needs migration. After walking through your exact requirements, we prepare an itemized written estimate in INR prior to starting development. Submit your scope through our contact page to receive an estimate.",
      links: [{ label: "contact page", href: "/contact" }],
    },
    {
      question: "Do ZYXEN systems include support for GST invoicing and Indian currency?",
      answer:
        "Yes. Our billing, quotation, and fee ledger tools support INR pricing alongside optional USD conversions, standard GST fields (SAC codes, CGST, SGST, IGST), and clean PDF exports formatted for accounting reconciliation. See detailed module breakdowns on our fee management software page.",
      links: [{ label: "fee management software page", href: "/fee-and-finance-software-for-academies" }],
    },
  ],
  regulators: {
    list: [
      { name: "DGCA", region: "India" },
      { name: "FAA", region: "USA" },
      { name: "EASA", region: "Europe" },
    ],
    note: "Configured to follow the exam pattern and rules of DGCA (India), FAA (USA), EASA (Europe), and other authorities on request.", // VERIFY: Exam portal rule sets configurable per authority
  },
  aviation: {
    badge: "Aviation Academy Software India",
    headline: "Aviation Academy Software India",
    subHeadline: "Flight School Management Software, Pilot Training Institute Software & DGCA Exam Portal",
    pitch:
      "Dedicated aviation academy software India institutes use to unify student operations. Combining flight school management software with pilot training institute software, our platform delivers a configurable DGCA exam portal alongside FAA and EASA mock testing, instalment fee ledgers, admissions tracking, and academy ERP.", // VERIFY: Aviation software suite
    modulesTitle: "Four Core Modules",
    modulesSubtitle: "Modular flight school management software deployed individually or integrated as one platform.",
    modules: [
      {
        id: "exam-portal",
        title: "Exam Portal",
        subtitle: "DGCA Exam Portal & Test-Prep Engine",
        description:
          "Online test engine configured for pilot-licence ground training. Features timed test simulations, authority syllabus mapping, customizable question pools, and performance diagnostics.", // VERIFY: Exam portal deployed for an aviation academy client
        features: [
          "Syllabus mapping per subject",
          "Timed test simulation",
          "Configurable negative marking",
          "Subject-wise analytics & review",
        ],
        href: "/aviation-exam-portal-software",
        linkLabel: "Explore Exam Portal",
      },
      {
        id: "finance-fee",
        title: "Finance & Fee System",
        subtitle: "Academy Billing & Ledger",
        description:
          "Fee accounting workflows designed for student payment cycles, flight training quotation generation, instalment receipts, and staff payslips.", // VERIFY: Fee system deployed for student accounts at an aviation academy client
        features: [
          "Student fee ledgers & instalments",
          "GST-formatted invoice layouts",
          "Payment receipts & follow-ups",
          "Structured administrative audit trail",
        ],
        href: "/fee-and-finance-software-for-academies",
        linkLabel: "Explore Finance System",
      },
      {
        id: "admissions",
        title: "Admissions System",
        subtitle: "Enquiry-to-Enrolment Pipeline",
        description:
          "Structured pipeline managing inbound student enquiries from website visit to document verification, assessment scheduling, and batch allocation.", // VERIFY: Admissions workflow deployed for enquiry tracking
        features: [
          "Online application intake",
          "Status pipeline & stage tracking",
          "Document uploads & verification",
          "Conversion & intake reports",
        ],
        href: "/admission-management-software",
        linkLabel: "Explore Admissions System",
      },
      {
        id: "erp",
        title: "ERP Platform",
        subtitle: "Unified Academy Operations",
        description:
          "A centralized operations platform uniting student databases, staff records, flying logs, resource allocation, and multi-branch management into one dashboard.", // VERIFY: ERP operations platform
        features: [
          "Role-based staff permissions",
          "Batch & student scheduling",
          "Inventory & equipment tracking",
          "Multi-centre data synchronization",
        ],
        href: "/erp-for-educational-institutes",
        linkLabel: "Explore ERP Platform",
      },
    ],
    authoritiesTitle: "Built for Each Authority's Rules",
    authoritiesSubtitle:
      "Configured to follow the exam pattern and rules of DGCA (India), FAA (USA), and EASA (Europe). Other authorities on request.",
    authorities: [
      {
        code: "DGCA",
        name: "Directorate General of Civil Aviation",
        region: "India",
        questionTypes: [
          "Multiple Choice Questions (4 options)",
          "Numerical and calculation-based problems",
          "Scenario-oriented operational questions",
        ],
        subjects: [
          "Air Navigation",
          "Aviation Meteorology",
          "Air Regulations",
          "Technical General",
          "Technical Specific",
          "Radio Telephony (Part 1 & 2 theory)",
        ],
        negativeMarking: "Configurable per authority test standards (e.g. 0.25 penalty or zero penalty)", // VERIFY: DGCA negative marking configuration
        timerPassing: "Timed section timers with 70% passing benchmark", // VERIFY: DGCA passing benchmark
      },
      {
        code: "FAA",
        name: "Federal Aviation Administration",
        region: "USA",
        questionTypes: [
          "Airman Knowledge Test structure",
          "Multiple Choice (3 options standard)",
          "Figure, chart, and legend reference items",
        ],
        subjects: [
          "Navigation & Flight Planning",
          "Aviation Weather Reports & Forecasts",
          "Federal Aviation Regulations (FARs)",
          "Aerodynamics, Engines & Systems",
        ],
        negativeMarking: "Zero negative marking per standard FAA testing format", // VERIFY: FAA negative marking format
        timerPassing: "Per-subject test timers with 70% passing threshold", // VERIFY: FAA passing threshold
      },
      {
        code: "EASA",
        name: "European Union Aviation Safety Agency",
        region: "Europe",
        questionTypes: [
          "ECQB-style question format",
          "Multiple Choice Questions",
          "Annex, chart, and flight planning interpretation",
        ],
        subjects: [
          "General Navigation & Radio Navigation",
          "Meteorology",
          "Air Law & ATC Procedures",
          "Aircraft General Knowledge",
          "Flight Performance & Planning",
        ],
        negativeMarking: "No negative marking per standard EASA ECQB regulations", // VERIFY: EASA negative marking rules
        timerPassing: "Per-subject countdown timers with 75% passing mark", // VERIFY: EASA passing benchmark
      },
    ],
    regulatorNote:
      "Configured to follow the exam pattern and rules of DGCA (India), FAA (USA), EASA (Europe). Other authorities on request.", // VERIFY: Regulatory pattern configuration
    otherInstitutes: {
      title: "Adapted for Colleges, LMS & Educational Institutes",
      description:
        "The same modular education architecture powers complete Learning Management Systems (LMS), Course Outcome (CO) mapping components, fee ledgers, and operational workflows for schools, engineering colleges, coaching centres, and competitive exam academies.", // VERIFY: Modular architecture across institute types
      types: [
        "Schools & Colleges (LMS Study Modules, Course Outcome (CO) Mapping & Attainment, Attendance)",
        "Competitive Exam Coaching Centres (LMS Batch Portals, Mock Test Engines, Negative Marking)",
        "Professional Training Institutes (Course Enrolment, Curriculum Units, Fee Invoicing)",
        "Corporate & Technical Academies (Skill Assessments, CO Competency Rubrics, Progress Analytics)",
      ],
    },
    cta: {
      heading: "Ready to Upgrade Your Academy's Software?",
      description:
        "Speak directly with our engineering team in Hyderabad. We walk you through live demos of our DGCA exam portal, student fee ledger, and admissions workflows.",
      buttonText: "Schedule a Consultation",
    },
    faqs: [
      {
        question: "Can the mock exam engine be configured for DGCA, FAA, or EASA exams?",
        answer:
          "Yes. The online exam portal allows academy administrators to configure subject categories, question counts, countdown timers, passing thresholds, and negative marking rules to follow the syllabus pattern of DGCA (India), FAA (USA), EASA (Europe), or custom authority formats. Review full assessment features on our aviation exam portal page.", // VERIFY: Authority rule configuration
        links: [{ label: "aviation exam portal page", href: "/aviation-exam-portal-software" }],
      },
      {
        question: "How does the fee management system handle aviation academy instalments?",
        answer:
          "The billing module supports structured payment schedules built specifically for pilot training, tracking multi-stage ground school fees, simulator packages, and flying hour instalments alongside GST-formatted invoices, individual student receipts, overdue follow-up reminders, and faculty payslips. Read more on our dedicated fee management software page.", // VERIFY: Aviation fee payment schedules
        links: [{ label: "fee management software page", href: "/fee-and-finance-software-for-academies" }],
      },
      {
        question: "Can these systems be used by schools, colleges, or other coaching institutes?",
        answer:
          "Yes. Our modular admissions, student ledger, timetable scheduling, attendance tracking, and mock exam modules adapt cleanly for schools, junior colleges, technical centres, and competitive coaching institutes without forcing aviation-only labels onto unrelated courses or academic departments. Explore multi-department tools on our institute ERP page.", // VERIFY: Modular institute software adaptation
        links: [{ label: "institute ERP page", href: "/erp-for-educational-institutes" }],
      },
      {
        question: "Is ZYXEN software claimed to be officially approved by DGCA or FAA?",
        answer:
          "No. ZYXEN does not claim regulatory approval or endorsement from DGCA, FAA, or EASA. Instead, our practice exam engine is engineered and configured internally to model each authority's published question structure, passing percentages, timers, and negative marking guidelines for ground school training.",
      },
      {
        question: "Can prospective pilot candidates submit medical and identity documents online?",
        answer:
          "Yes. Our admissions pipeline gives prospective cadets a clean upload portal to attach Class 1 or Class 2 medical certificates, transcripts, and passport copies, while counselors track verification and interview status clearly. Learn more on our admission management software page.",
        links: [{ label: "admission management software page", href: "/admission-management-software" }],
      },
      {
        question: "How much does flight school management software cost for an academy?",
        answer:
          "Cost depends on which modules your academy starts with—such as mock exams alone versus full admissions, student fee ledgers, and multi-branch ERP—plus data migration scope. After an initial call reviewing your batch structure, we provide a transparent written estimate in INR. Reach out via our contact page for a quote.",
        links: [{ label: "contact page", href: "/contact" }],
      },
      {
        question: "Can instructors upload and update proprietary aviation question banks easily?",
        answer:
          "Yes. Chief ground instructors can upload structured spreadsheets or author questions directly inside the administration workspace, organizing pools by licence level, subject, chapter, and reference diagrams without touching underlying system configuration. Discuss your question bank setup through our contact page.",
        links: [{ label: "contact page", href: "/contact" }],
      },
      {
        question: "Does the academy ERP charge per-student recurring software fees?",
        answer:
          "No. Unlike generic commercial school platforms that escalate per-student monthly charges automatically as enrolments climb across batches, ZYXEN builds tailored systems scoped cleanly upfront so academies and growing institutes can scale active cohorts predictably without recurring license penalties. You can review our transparent model on our about page.",
        links: [{ label: "about page", href: "/about" }],
      },
    ],
  },
  contactPage: {
    stepsTitle: "What Happens After You Reach Out",
    steps: [
      {
        number: "01",
        title: "Initial Review",
        description:
          "We read your project brief—whether it covers an aviation academy module, batch tracking tool, or custom business website—and reply with clarifying questions or proposed call times.",
      },
      {
        number: "02",
        title: "Focused Discussion",
        description:
          "On a short call or meeting in Hyderabad, we map your real daily workflows, user roles, integrations, and key priorities without sales pressure.",
      },
      {
        number: "03",
        title: "Written Scope & Estimate",
        description:
          "You receive a clear written breakdown covering screen deliverables, responsibilities, and an itemized cost estimate in INR before deciding to begin.", // VERIFY: Written estimate before kickoff
      },
    ],
    faqs: [
      {
        question: "How quickly will we hear back after submitting the contact form?",
        answer:
          "Our engineering lead reviews every message directly and aims to reply within one business day by email or phone to schedule an initial requirements call. If your inquiry is urgent, you can also call our Hyderabad numbers listed alongside the form. Review what we build on our services page.", // VERIFY: One-business-day inquiry response target
        links: [{ label: "services page", href: "/services" }],
      },
      {
        question: "What details help us get a software quote faster during the first message?",
        answer:
          "Sharing your organisation type, the core problem you want to solve (such as pilot mock exams, student billing, batch records, or a fast company website), approximate user count, and any existing spreadsheets or examples helps us prepare relevant questions immediately. You can also preview relevant modules on our software projects page.",
        links: [{ label: "software projects page", href: "/projects" }],
      },
      {
        question: "Can we request a live walkthrough of aviation academy modules before starting?",
        answer:
          "Yes. Aviation directors and chief ground instructors can schedule a walkthrough showing how timed mock exams, syllabus mapping, student fee ledgers, and admissions stages operate in practice before scoping customization. Learn more about the modules on our aviation academy software page.", // VERIFY: Live walkthrough availability for academy demos
        links: [{ label: "aviation academy software page", href: "/aviation-academy-software" }],
      },
      {
        question: "Do you sign confidentiality agreements before reviewing internal spreadsheets or processes?",
        answer:
          "Yes. We treat all shared workflows, pricing formulas, question banks, and factory records as strictly confidential from the first conversation and gladly sign a mutual non-disclosure agreement when needed. You can read our data handling commitments on the privacy policy page.", // VERIFY: Mutual NDA willingness upon client request
        links: [{ label: "privacy policy page", href: "/privacy-policy" }],
      },
      {
        question: "Is there any cost for the initial project consultation and written estimate?",
        answer:
          "No. Our initial discovery call and the resulting written scope summary and INR estimate carry zero obligation or consultation fee, giving your leadership team clear facts to compare options calmly. Learn more about how we structure engagements on the about page.", // VERIFY: No charge for initial discovery and written estimate
        links: [{ label: "about page", href: "/about" }],
      },
    ],
  },
  budgetOptions: [
    "Under ₹50,000",
    "₹50,000 to ₹1,50,000",
    "₹1,50,000 to ₹5,00,000",
    "₹5,00,000+",
    "Not sure yet",
  ],
  form: {
    heading: "Get a Software Quote",
    subtitle: "Contact ZYXEN Hyderabad with your project requirements for an initial consultation and written estimate.",
    buttonText: "Send message",
    sendingText: "Sending...",
    successMessage: "Thanks, we will reply within one business day.",
    placeholders: {
      name: "Your name",
      email: "Work or personal email",
      phone: "Phone number (optional)",
      organisation: "Organisation or academy name",
      budget: "Estimated budget",
      message: "Tell us about your project, workflows, or key requirements...",
    },
  },
};
