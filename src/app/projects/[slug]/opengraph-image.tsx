import { siteContent } from "@/content/site";
import { getProjectDetailBySlug } from "@/content/projects-detail";
import { generateOgImage, ogContentType, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const runtime = "nodejs";
export const size = ogSize;
export const contentType = ogContentType;

export async function generateStaticParams() {
  return siteContent.projects.map((p) => ({ slug: p.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const project = siteContent.projects.find((p) => p.slug === slug);
  const detail = getProjectDetailBySlug(slug);

  return generateOgImage({
    title: project ? project.name : "ZYXEN Project",
    category: detail ? detail.indexLabel : "SOFTWARE PROJECT",
    description: project ? project.tagline : undefined,
  });
}
