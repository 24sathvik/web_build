import { pageMetadata } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/content/seo-keywords";
import { siteContent } from "@/content/site";
import { SITE_URL } from "@/lib/site";
import Projects from "./client";

const meta = SEO_KEYWORDS["/projects"];

export const metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: "/projects",
  absoluteTitle: true,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${SITE_URL}/projects`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/projects#faq`,
      mainEntity: siteContent.projectsFaqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Projects projects={siteContent.projects} />
    </>
  );
}
