import fs from "fs";
import path from "path";
import { siteContent } from "@/content/site";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const filePath = path.join(process.cwd(), "public", "llms.txt");
  const baseContent = fs.readFileSync(filePath, "utf8").trimEnd();

  const liveProjects = siteContent.projects.filter((p) => p.status === "live");
  const liveProjectsBlock =
    liveProjects.length > 0
      ? `\n\n## Live Project Case Pages\n${liveProjects
          .map((p) => `- ${p.name}: ${SITE_URL}/projects/${p.slug}`)
          .join("\n")}`
      : "";

  const content = `${baseContent}${liveProjectsBlock}\n`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

