import { pageMetadata } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/content/seo-keywords";
import { siteContent } from "@/content/site";
import { SITE_URL } from "@/lib/site";
import { AboutFoundersSection } from "@/components/dom/about/AboutFoundersSection";
import About from "./client";

const meta = SEO_KEYWORDS["/about"];

export const metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: "/about",
  absoluteTitle: true,
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/about#faq`,
      mainEntity: siteContent.about.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    ...siteContent.about.founders.items.map((person) => ({
      "@type": "Person",
      "@id": `${SITE_URL}/about#${person.initials.toLowerCase()}`,
      name: person.name,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      ...(person.role ? { jobTitle: person.role } : {}),
      ...(person.sameAs ? { sameAs: person.sameAs } : {}),
      ...(person.image ? { image: person.image } : {}),
    })),
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <About
        about={siteContent.about}
        foundersSlot={<AboutFoundersSection founders={siteContent.about.founders} />}
      />
    </>
  );
}
