import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { siteContent } from "@/content/site";
import { getProjectDetailBySlug } from "@/content/projects-detail";
import { ProjectDetailPageLayout } from "@/components/dom/projects/ProjectDetailPageLayout";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return siteContent.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = siteContent.projects.find((p) => p.slug === slug);
  const detail = getProjectDetailBySlug(slug);
  if (!project || !detail) return { title: "Project Not Found" };

  return pageMetadata({
    title: detail.metaTitle,
    description: detail.metaDescription,
    path: `/projects/${project.slug}`,
    image: `${SITE_URL}/projects/${project.slug}/opengraph-image`,
    noindex: project.status !== "live",
    absoluteTitle: true,
  });
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = siteContent.projects.find((p) => p.slug === slug);
  const detail = getProjectDetailBySlug(slug);

  if (!project || !detail) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/projects/${project.slug}`;

  const primarySchema =
    detail.schemaType === "SoftwareApplication"
      ? {
          "@type": "SoftwareApplication",
          "@id": `${pageUrl}#software`,
          name: detail.schemaName,
          applicationCategory: detail.applicationCategory || "BusinessApplication",
          operatingSystem: "Web Browser",
          description: detail.schemaDescription,
          url: pageUrl,
        }
      : {
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          name: detail.schemaName,
          serviceType: project.badge,
          description: detail.schemaDescription,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "Country", name: "India" },
          url: pageUrl,
        };

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: detail.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [primarySchema, faqSchema],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailPageLayout project={project} detail={detail} />
    </>
  );
}
