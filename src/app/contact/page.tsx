import { pageMetadata } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/content/seo-keywords";
import { siteContent } from "@/content/site";
import { SITE_URL } from "@/lib/site";
import Contact from "./client";

const meta = SEO_KEYWORDS["/contact"];

export const metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: "/contact",
  absoluteTitle: true,
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/contact#faq`,
  mainEntity: siteContent.contactPage.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Contact />
    </>
  );
}
