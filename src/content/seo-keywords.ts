/**
 * ZYXEN SEO Keyword Map & Content Governance Constants
 *
 * Guidelines:
 * - Write for real buyers first, search engines second.
 * - Distinct primary keyword per route so pages never compete with each other.
 * - Titles <= 60 chars; meta descriptions 70 to 160 chars.
 * - Keyword density kept naturally low (<= 1.5% target, <= 2% hard ceiling).
 * - Zero invented claims (no fake stats, team sizes, years in business, awards, or guarantees).
 * - Zero tech stack terms (frameworks, libraries, databases, hosting, CMS) in buyer-facing copy.
 */

export interface PageKeywordEntry {
  path: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  description: string;
  minWords: number;
  minFaqs: number;
  keepHomeTitleAndH1?: boolean;
}

export const SEO_KEYWORDS: Record<string, PageKeywordEntry> = {
  "/": {
    path: "/",
    primaryKeyword: "software development company in Hyderabad",
    secondaryKeywords: [
      "custom software development",
      "business management software",
      "ERP and operations software",
      "examination management systems",
      "learning management systems",
      "LMS and CO components",
      "course outcome tracking software",
      "website development",
      "web applications",
      "AI development",
      "business automation",
      "cloud engineering",
      "digital solutions",
      "technology partner",
      "scalable software solutions",
    ],
    title: "ZYXEN | Custom Software Development & Digital Solutions",
    description:
      "ZYXEN builds custom software, business management systems, learning platforms, and modern websites—your extended technology team for digital solutions.",
    minWords: 450,
    minFaqs: 6,
    keepHomeTitleAndH1: true,
  },
  "/about": {
    path: "/about",
    primaryKeyword: "software and web development company in Hyderabad",
    secondaryKeywords: [
      "aviation academy software",
      "custom software systems",
      "Hyderabad Telangana India",
    ],
    title: "Software and Web Development Company in Hyderabad | ZYXEN",
    description:
      "Learn how ZYXEN, a software and web development company in Hyderabad, builds custom web applications, automation, and aviation academy software.",
    minWords: 900,
    minFaqs: 5,
  },
  "/services": {
    path: "/services",
    primaryKeyword: "web development and custom software services in Hyderabad",
    secondaryKeywords: [
      "business automation",
      "website development",
      "SEO services",
      "learning management systems",
      "LMS and CO components",
    ],
    title: "Web Development and Custom Software Services in Hyderabad",
    description:
      "Explore web development and custom software services in Hyderabad by ZYXEN: business automation, website development, SEO services, and academy tools.",
    minWords: 500,
    minFaqs: 8,
  },
  "/aviation-academy-software": {
    path: "/aviation-academy-software",
    primaryKeyword: "aviation academy software India",
    secondaryKeywords: [
      "flight school management software",
      "pilot training institute software",
      "DGCA exam portal",
    ],
    title: "Aviation Academy Software India | Exam & ERP | ZYXEN",
    description:
      "Aviation academy software India by ZYXEN: flight school management software, pilot training institute software, DGCA exam portal, fee ledgers, and ERP.",
    minWords: 600,
    minFaqs: 8,
  },
  "/aviation-exam-portal-software": {
    path: "/aviation-exam-portal-software",
    primaryKeyword: "online exam portal for aviation academies",
    secondaryKeywords: [
      "DGCA mock test software",
      "FAA and EASA exam practice",
    ],
    title: "Online Exam Portal for Aviation Academies | ZYXEN",
    description:
      "Custom online exam portal for aviation academies: DGCA mock test software, FAA and EASA exam practice, timed simulation, and instant diagnostics.",
    minWords: 800,
    minFaqs: 7,
  },
  "/fee-and-finance-software-for-academies": {
    path: "/fee-and-finance-software-for-academies",
    primaryKeyword: "fee management software for aviation academies",
    secondaryKeywords: [
      "student billing software",
      "faculty payslip software",
    ],
    title: "Fee Management Software for Aviation Academies | ZYXEN",
    description:
      "Custom fee management software for aviation academies: student billing software, multi-stage instalments, GST invoice layouts, and faculty payslip software.",
    minWords: 800,
    minFaqs: 7,
  },
  "/admission-management-software": {
    path: "/admission-management-software",
    primaryKeyword: "admission management software for institutes",
    secondaryKeywords: [
      "student enquiry management",
    ],
    title: "Admission Management Software for Institutes | ZYXEN",
    description:
      "Custom admission management software for institutes: student enquiry management, applicant tracking portal, document checks, and enrolment conversion.",
    minWords: 800,
    minFaqs: 7,
  },
  "/erp-for-educational-institutes": {
    path: "/erp-for-educational-institutes",
    primaryKeyword: "ERP for educational institutes India",
    secondaryKeywords: [
      "institute management software",
      "learning management system",
      "LMS and CO components",
      "course outcome attainment software",
    ],
    title: "ERP for Educational Institutes India | LMS & CO | ZYXEN",
    description:
      "Modular ERP for educational institutes India with LMS and CO components, student admissions, fee ledgers, timetables, and attendance tracking.",
    minWords: 800,
    minFaqs: 7,
  },
  "/web-development-hyderabad": {
    path: "/web-development-hyderabad",
    primaryKeyword: "website development company in Hyderabad",
    secondaryKeywords: [
      "fast website speed",
      "search visibility",
      "mobile website experience",
    ],
    title: "Website Development Company in Hyderabad | ZYXEN",
    description:
      "A website development company in Hyderabad focused on fast page loads, clear search visibility, smooth mobile usability, and easy team content updates.",
    minWords: 800,
    minFaqs: 7,
  },
  "/production-management-software-pharma": {
    path: "/production-management-software-pharma",
    primaryKeyword: "production management software for pharma",
    secondaryKeywords: [
      "batch tracking software",
      "raw material tracking",
    ],
    title: "Production Management Software for Pharma | ZYXEN",
    description:
      "Custom production management software for pharma: digital batch tracking software, raw material tracking, quarantine states, and stage yield logging.",
    minWords: 800,
    minFaqs: 7,
  },
  "/projects": {
    path: "/projects",
    primaryKeyword: "software projects by ZYXEN",
    secondaryKeywords: [
      "aviation academy software",
      "custom operational platforms",
      "manufacturing batch tracking",
    ],
    title: "Software Projects by ZYXEN | Websites & Systems",
    description:
      "Explore software projects by ZYXEN across aviation exam portals, institute fee systems, pharma batch tracking, quotation engines, and 3D web experiences.",
    minWords: 450,
    minFaqs: 5,
  },
  "/contact": {
    path: "/contact",
    primaryKeyword: "contact ZYXEN Hyderabad",
    secondaryKeywords: [
      "get a software quote",
    ],
    title: "Contact ZYXEN Hyderabad | Get a Software Quote",
    description:
      "Contact ZYXEN Hyderabad to discuss your project and get a software quote. Reach our engineering team by form, email, or phone across India.",
    minWords: 350,
    minFaqs: 5,
  },
};

export const FORBIDDEN_TECH_TERMS = [
  "Next.js",
  "Nextjs",
  "React",
  "TypeScript",
  "Tailwind",
  "Supabase",
  "Postgres",
  "PostgreSQL",
  "Three.js",
  "Threejs",
  "WebGL",
  "GSAP",
  "Vercel",
  "Netlify",
  "TinaCMS",
  "Tina",
  "Node.js",
  "Nodejs",
  "WordPress",
  "Wix",
  "PHP",
  "AWS",
];
