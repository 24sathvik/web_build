import type { CSSProperties } from "react";
import Link from "next/link";
import { Header } from "@/components/dom/Header";
import { CustomCursor } from "@/components/dom/CustomCursor";
import { SiteFooter } from "@/components/dom/SiteFooter";
import { Breadcrumbs } from "@/components/dom/Breadcrumbs";
import { FaqAccordion } from "@/components/dom/FaqAccordion";
import {
  MobileCollapsibleToc,
  TableOfContents,
} from "@/components/dom/blog/BlogReadingEnhancements";
import { siteContent, type ProjectItem } from "@/content/site";
import type { ProjectDetailConfig } from "@/content/projects-detail";
import type { TocHeadingItem } from "@/lib/blog";

interface ProjectDetailPageLayoutProps {
  project: ProjectItem;
  detail: ProjectDetailConfig;
}

const SECTION_HEADINGS: TocHeadingItem[] = [
  { id: "overview", text: "Overview", level: 2 },
  { id: "who-it-is-for", text: "Who It Is For", level: 2 },
  { id: "problem-solved", text: "The Problem It Solves", level: 2 },
  { id: "included", text: "What Is Included", level: 2 },
  { id: "workflow", text: "Day-to-Day Workflow", level: 2 },
  { id: "delivery", text: "How We Deliver It", level: 2 },
  { id: "faqs", text: "Frequently Asked Questions", level: 2 },
  { id: "related", text: "Related Systems & Next Steps", level: 2 },
];

export function ProjectDetailPageLayout({
  project,
  detail,
}: ProjectDetailPageLayoutProps) {
  const isAviation = project.group === "aviation";
  const accentColor = isAviation
    ? "#00D9FF"
    : project.id === "pharma-quotation-system"
      ? "#00FFB2"
      : "#A78BFA";

  const accentGradient = isAviation
    ? "radial-gradient(65% 65% at 50% 0%, rgba(0,217,255,0.14), transparent 75%)"
    : project.id === "pharma-quotation-system"
      ? "radial-gradient(65% 65% at 50% 0%, rgba(0,255,178,0.12), transparent 75%)"
      : "radial-gradient(65% 65% at 50% 0%, rgba(110,91,255,0.16), transparent 75%)";

  const relatedProjects = detail.relatedProjectIds
    .map((slug) => siteContent.projects.find((p) => p.slug === slug))
    .filter((p): p is ProjectItem => Boolean(p))
    .slice(0, 3);

  return (
    <main className="relative min-h-[100svh] w-full bg-[#050505] text-white cursor-none">
      {/* Lightweight CSS Poster Background (No 3D canvas for instant page paint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[65vh]"
        style={{ background: accentGradient }}
      />
      <CustomCursor />
      <Header />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 pt-28 md:pt-36 pb-16 md:pb-24">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Projects", href: "/projects" },
            { label: project.name },
          ]}
          className="mb-8"
        />

        {/* Hero Section */}
        <header className="space-y-4 max-w-4xl pb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-mono font-bold tracking-widest uppercase"
              style={{
                color: accentColor,
                borderColor: `${accentColor}45`,
                backgroundColor: `${accentColor}14`,
              }}
            >
              {detail.indexLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/60 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {project.badge}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-white leading-[1.12]">
            {project.name}
          </h1>

          <p className="max-w-3xl text-base sm:text-lg md:text-xl text-[#D8DFEC] leading-relaxed font-light">
            {project.tagline}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              data-cta="project_detail_hero_cta"
              className="precision-button inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#00D9FF] px-7 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-white transition-all"
            >
              Discuss Similar Build &rarr;
            </Link>
            <Link
              href={detail.matchingSolution.path}
              className="precision-button inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 transition-colors"
            >
              {detail.matchingSolution.label}
            </Link>
          </div>
        </header>

        {/* Mobile Sticky Jump Controls */}
        <div className="lg:hidden mt-6">
          <MobileCollapsibleToc headings={SECTION_HEADINGS} />
        </div>

        {/* Two-column Body + Sticky Desktop Table of Contents */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 xl:gap-14">
          <article className="w-full max-w-[760px] min-w-0 space-y-14">
            {/* 01. Overview */}
            <section id="overview" className="scroll-mt-28 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF]">
                01 / System Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                What ZYXEN Built
              </h2>
              <div className="space-y-4 text-[#BFC7D5] text-base sm:text-lg leading-relaxed">
                {detail.overview.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {project.id === "exam-portals" && (
                <p className="rounded-xl border border-[#00D9FF]/25 bg-[#00D9FF]/[0.05] px-4 py-3 text-xs sm:text-sm text-[#D8DFEC]">
                  Configured to follow the exam pattern and rules of DGCA (India), FAA (USA), EASA (Europe), and other authorities on request.
                </p>
              )}
            </section>

            {/* 02. Who It Is For */}
            <section
              id="who-it-is-for"
              className="scroll-mt-28 border-t border-white/10 pt-12 space-y-4"
            >
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF]">
                02 / Intended Users
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Who It Is For
              </h2>
              <div
                data-spotlight="true"
                className="precision-card reveal-on-scroll p-6 sm:p-7 space-y-4"
              >
                <p className="text-[#D8DFEC] text-base leading-relaxed">
                  {detail.whoItIsFor}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {detail.capabilityTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 03. The Problem It Solves */}
            <section
              id="problem-solved"
              className="scroll-mt-28 border-t border-white/10 pt-12 space-y-4"
            >
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-red-400">
                03 / Operational Bottleneck
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                The Problem It Solves
              </h2>
              <div className="space-y-4 text-[#BFC7D5] text-base leading-relaxed">
                {detail.problemSolved.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {/* 04. What Is Included */}
            <section
              id="included"
              className="scroll-mt-28 border-t border-white/10 pt-12 space-y-6"
            >
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF]">
                  04 / Implemented Features
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  What Is Included in the Build
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {detail.includedModules.map((mod, idx) => (
                  <div
                    key={mod.title}
                    data-spotlight="true"
                    style={{ "--i": idx } as CSSProperties}
                    className="precision-card reveal-on-scroll p-6 space-y-2.5"
                  >
                    <div className="text-xs font-mono font-bold text-[#00D9FF] uppercase tracking-wider">
                      Module {String(idx + 1).padStart(2, "0")}
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-[#BFC7D5] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 05. How It Typically Works Day to Day */}
            <section
              id="workflow"
              className="scroll-mt-28 border-t border-white/10 pt-12 space-y-6"
            >
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF]">
                  05 / Daily Operations
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  How It Typically Works Day to Day
                </h2>
              </div>

              <ol className="space-y-4">
                {detail.dayToDayWorkflow.map((step, idx) => (
                  <li
                    key={idx}
                    data-spotlight="true"
                    style={{ "--i": idx } as CSSProperties}
                    className="precision-card reveal-on-scroll flex items-start gap-4 p-5"
                  >
                    <span className="font-mono text-lg font-extrabold text-[#00D9FF] shrink-0 pt-0.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm sm:text-base text-[#D8DFEC] leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 06. How We Deliver It */}
            <section
              id="delivery"
              className="scroll-mt-28 border-t border-white/10 pt-12 space-y-6"
            >
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF]">
                  06 / Delivery Phases
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  How We Deliver It
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {detail.deliveryStages.map((stage, idx) => (
                  <div
                    key={stage.step}
                    data-spotlight="true"
                    style={{ "--i": idx } as CSSProperties}
                    className="precision-card reveal-on-scroll p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-white">
                        {stage.step}
                      </h3>
                      <span className="text-xs font-mono text-[#00D9FF]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-sm text-[#BFC7D5] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 07. 4 Visible FAQs */}
            <section id="faqs" className="scroll-mt-28 border-t border-white/10 pt-12">
              <FaqAccordion
                faqs={detail.faqs}
                eyebrow="07 / Project FAQs"
                heading="Frequently Asked Questions"
              />
            </section>

            {/* 08. Matching Solution Link + Related Projects + Contact CTA */}
            <section
              id="related"
              className="scroll-mt-28 border-t border-white/10 pt-12 space-y-10"
            >
              {/* Matching Solution Buyer Guide */}
              <div
                data-spotlight="true"
                className="precision-card reveal-on-scroll p-6 space-y-3"
              >
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#00D9FF]">
                  Matching Solution Guide
                </p>
                <h2 className="text-xl font-bold text-white">
                  {detail.matchingSolution.label}
                </h2>
                <p className="text-sm text-[#BFC7D5] leading-relaxed">
                  {detail.matchingSolution.summary}
                </p>
                <div className="pt-1">
                  <Link
                    href={detail.matchingSolution.path}
                    className="precision-link min-h-[44px] inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider"
                  >
                    <span>Read Buyer Guide</span>
                    <span className="link-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>

              {/* Related Projects (links to /projects/[slug] only when live; /projects#id while draft) */}
              {relatedProjects.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-white">
                    Related ZYXEN Systems
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {relatedProjects.map((rel) => {
                      const targetHref =
                        rel.status === "live"
                          ? `/projects/${rel.slug}`
                          : `/projects#${rel.id}`;
                      return (
                        <Link
                          key={rel.id}
                          href={targetHref}
                          data-spotlight="true"
                          className="precision-card p-4 flex flex-col justify-between gap-2 hover:border-[#00D9FF]/40 transition-colors"
                        >
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#00D9FF]">
                              {rel.badge}
                            </span>
                            <h3 className="text-sm font-bold text-white">
                              {rel.name}
                            </h3>
                          </div>
                          <span className="text-xs font-mono text-white/60">
                            {rel.status === "live"
                              ? "Read project details →"
                              : "View summary →"}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Contact Call-to-Action */}
              <div className="rounded-2xl border border-[#00D9FF]/35 bg-gradient-to-br from-[#00D9FF]/[0.08] via-white/[0.02] to-[#6E5BFF]/[0.06] p-7 sm:p-9 space-y-4">
                <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF]">
                  Scope Your System
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Need a custom build like {project.name}?
                </h2>
                <p className="text-sm sm:text-base text-[#BFC7D5] leading-relaxed">
                  Share your current workflow or spreadsheet structure with ZYXEN in Hyderabad for a focused walkthrough and itemized INR estimate.
                </p>
                <div className="pt-1 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    data-cta="project_detail_footer_cta"
                    className="precision-button inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#00D9FF] px-7 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-white transition-all"
                  >
                    Request Quote &rarr;
                  </Link>
                  <Link
                    href="/projects"
                    className="precision-button inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 transition-colors"
                  >
                    All Projects
                  </Link>
                </div>
              </div>
            </section>
          </article>

          {/* Desktop Sticky In-Page Navigation Sidebar */}
          <aside
            aria-label="In-page contents"
            className="hidden lg:block w-[270px] shrink-0 sticky top-[96px] self-start space-y-5 max-h-[calc(100vh-116px)] overflow-y-auto pr-1"
          >
            <div className="precision-card p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#00D9FF]">
                On This Page
              </p>
              <TableOfContents headings={SECTION_HEADINGS} />
            </div>

            <div className="precision-card p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-white/60">
                Project Consultation
              </p>
              <p className="text-xs text-[#BFC7D5] leading-relaxed">
                Want modules tailored around your rules? Book a direct scoping call with ZYXEN.
              </p>
              <Link
                href="/contact"
                className="inline-flex w-full min-h-[44px] items-center justify-center rounded-full bg-white text-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#00D9FF] transition-colors"
              >
                Get INR Estimate &rarr;
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
