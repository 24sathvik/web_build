import { pageMetadata } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/content/seo-keywords";
import { siteContent } from "@/content/site";
import { SITE_URL } from "@/lib/site";
import Services from "./client";

const meta = SEO_KEYWORDS["/services"];

export const metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: "/services",
  absoluteTitle: true,
});

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/services#service`,
        name: "ZYXEN Web Development & Custom Software Services",
        serviceType: "Software Development, Website Design & Business Automation",
        description:
          "Web development and custom software services in Hyderabad: business automation, SEO services, exam engines, fee systems, and tailored websites.",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        url: `${SITE_URL}/services`,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Engineering & Digital Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Development & SEO Services",
                description: "Custom website development built for fast loading, mobile usability, and clear search visibility.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Aviation Academy Software & Mock Exam Portals",
                description: "Custom test prep and ERP systems for DGCA, FAA and EASA pilot training institutes.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pharma & Manufacturing Batch Tracking Systems",
                description: "Digital lot traceability, production batch records, and inventory software.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Business Workflow Automation & Quotation Engines",
                description: "Automated billing, quotation engines, and customer inquiry management.",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/services#faq`,
        mainEntity: siteContent.servicesFaqs.map((faq) => ({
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Services />
    </>
  );
}
