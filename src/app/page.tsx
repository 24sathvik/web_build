import { pageMetadata } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/content/seo-keywords";
import { siteContent } from "@/content/site";
import { SITE_URL } from "@/lib/site";
import Home from "./client";

const meta = SEO_KEYWORDS["/"];

export const metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: "/",
  absoluteTitle: true,
});

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#services`,
      name: "Custom Software Development & Digital Solutions",
      serviceType: "Custom Software Development, Business Automation & Web Applications",
      description:
        "ZYXEN builds custom software development solutions, business management software, ERP and operations software, examination and learning management systems, AI workflows, and fast websites.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      url: SITE_URL,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "ZYXEN Core Digital Solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Software & Business Management Systems",
              description: "Tailored ERP, operations, billing, and business automation software built around organizational workflows.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "LMS, Course Outcome (CO) & Examination Systems",
              description: "Custom Learning Management Systems (LMS), Course Outcome (CO) mapping and attainment components, online exam portals, question banks, timed assessments, and admissions platforms.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Website Development, Cloud Engineering & AI Development",
              description: "Responsive websites, custom web applications, practical AI workflows, and scalable cloud systems.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Aviation Academy & Training Institute Software",
              description: "Pilot training management systems, DGCA exam mock portals, admissions pipelines, and student fee ledgers.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Pharma Production & Manufacturing Software",
              description: "Batch traceability, raw-material inventory control, supplier procurement workflows, and dispatch tracking systems.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: siteContent.home.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Home />
    </>
  );
}
