"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import type { SiteContent } from "@/content/site";
import { Breadcrumbs } from "@/components/dom/Breadcrumbs";
import { FaqAccordion } from "@/components/dom/FaqAccordion";

export function AboutOverlay({
  about,
  foundersSlot,
}: {
  about: SiteContent["about"];
  foundersSlot?: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    let initialized = false;
    let revealObserver: IntersectionObserver | null = null;
    const scroller = document.getElementById("scroll-container-about");

    const initAnimations = () => {
      if (cancelled || initialized) return;
      initialized = true;
      cleanupListeners();

      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ default: gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          ScrollTrigger.config({ ignoreMobileResize: true });

          const sections = gsap.utils.toArray(".about-section") as HTMLElement[];
          sections.slice(1).forEach((section) => {
            if (section.getBoundingClientRect().top < window.innerHeight * 0.92) {
              return;
            }
            const texts = section.querySelectorAll(".reveal-text");
            if (texts.length === 0) return;
            gsap.fromTo(
              texts,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.08,
                ease: "power3.out",
                overwrite: "auto",
                scrollTrigger: {
                  trigger: section,
                  scroller: "#scroll-container-about",
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });

          if (typeof IntersectionObserver !== "undefined") {
            revealObserver = new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting) {
                    const target = entry.target as HTMLElement;
                    gsap.to(target, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", overwrite: "auto" });
                    revealObserver?.unobserve(target);
                  }
                });
              },
              { root: scroller, threshold: 0.02 }
            );
            sections.slice(1).forEach((section) => {
              section.querySelectorAll(".reveal-text").forEach((el) => revealObserver?.observe(el));
            });
          }
        }
      );
    };

    const cleanupListeners = () => {
      scroller?.removeEventListener("scroll", initAnimations);
      window.removeEventListener("wheel", initAnimations);
      window.removeEventListener("touchstart", initAnimations);
      window.removeEventListener("keydown", initAnimations);
    };

    if (scroller && scroller.scrollTop > 0) {
      initAnimations();
    } else {
      scroller?.addEventListener("scroll", initAnimations, { passive: true, once: true });
      window.addEventListener("wheel", initAnimations, { passive: true, once: true });
      window.addEventListener("touchstart", initAnimations, { passive: true, once: true });
      window.addEventListener("keydown", initAnimations, { passive: true, once: true });
    }

    return () => {
      cancelled = true;
      revealObserver?.disconnect();
      cleanupListeners();
    };
  }, []);

  const borderColors = [
    "hover:border-[#00D9FF]/45 border-white/15",
    "hover:border-[#6E5BFF]/45 border-white/15",
    "hover:border-[#00FFB2]/45 border-white/15",
    "hover:border-[#FFB300]/45 border-white/15",
  ];
  const textColors = ["text-[#00D9FF]", "text-[#6E5BFF]", "text-[#00FFB2]", "text-[#FFB300]"];

  return (
    <div id="overlay-container-about" ref={containerRef} className="w-full relative z-10 pointer-events-none">
      {/* Chapter 1: Hero Introduction */}
      <section className="about-section w-full min-h-[100svh] flex flex-col items-center justify-center text-center px-4 sm:px-6 py-20">
        <div className="hero-entrance pointer-events-auto mb-6">
          <Breadcrumbs items={[{ label: "About" }]} />
        </div>
        <p className="hero-entrance text-xs sm:text-sm md:text-base text-[#00D9FF] uppercase tracking-[0.25em] font-mono font-bold mb-4 pointer-events-auto">
          {about.tag}
        </p>
        <h1 className="hero-entrance-delay text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter text-[#FFFFFF] mb-6 pointer-events-auto">
          {about.headline}
        </h1>
        <p className="hero-entrance-delay-2 text-base md:text-xl text-[#BFC7D5] max-w-2xl font-light leading-relaxed pointer-events-auto">
          {about.intro}
        </p>
      </section>

      {/* Section 01: Who ZYXEN Is */}
      <section className="about-section content-visibility-auto w-full px-4 sm:px-6 md:px-20 py-16 sm:py-20 flex flex-col items-center">
        <div
          data-spotlight="true"
          className="precision-card max-w-5xl w-full p-7 sm:p-10 md:p-12 pointer-events-auto"
        >
          <p className="reveal-text text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF] mb-2">
            01 / Our Story
          </p>
          <h2 className="reveal-text text-2xl sm:text-4xl font-bold tracking-tight text-white mb-6 border-l-4 border-[#00D9FF] pl-4">
            {about.whoWeAreTitle}
          </h2>
          <div className="reveal-text space-y-4 text-[#BFC7D5] text-base sm:text-lg leading-relaxed">
            {about.whoWeAreParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <blockquote className="reveal-text mt-8 border-l-2 border-[#6E5BFF] pl-4 text-white text-lg sm:text-xl font-semibold tracking-tight">
            {about.quote}
          </blockquote>
        </div>
      </section>

      {/* The Founders Blueprint Interlude */}
      {foundersSlot}

      {/* Section 02: What We Build & For Whom */}
      <section className="about-section content-visibility-auto w-full px-4 sm:px-6 md:px-20 py-16 sm:py-20 flex flex-col items-center">
        <div className="max-w-6xl w-full pointer-events-auto">
          <div className="text-center mb-12">
            <p className="reveal-text text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF] mb-2">
              02 / Industries &amp; Focus
            </p>
            <h2 className="reveal-text text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              {about.audiencesTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {about.audiences.map((aud, idx) => (
              <div
                key={aud.index}
                data-spotlight="true"
                className={`reveal-text precision-card p-6 sm:p-8 flex flex-col justify-between border ${borderColors[idx % borderColors.length]}`}
              >
                <div>
                  <span className={`font-mono text-xs font-bold uppercase tracking-widest ${textColors[idx % textColors.length]}`}>
                    {aud.index} / Focus Area
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-2 mb-3">
                    {aud.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#BFC7D5] leading-relaxed mb-6">
                    {aud.description}
                  </p>
                </div>
                <Link
                  href={aud.href}
                  prefetch={false}
                  className="precision-link inline-flex min-h-[44px] items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00D9FF] hover:text-white transition-colors"
                >
                  <span>{aud.linkLabel}</span>
                  <span className="link-arrow">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03: How a Project Works */}
      <section className="about-section content-visibility-auto w-full px-4 sm:px-6 md:px-20 py-16 sm:py-20 flex flex-col items-center">
        <div className="max-w-6xl w-full pointer-events-auto">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <p className="reveal-text text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF] mb-2">
              03 / Delivery Workflow
            </p>
            <h2 className="reveal-text text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {about.storyTitle}
            </h2>
            <p className="reveal-text text-[#BFC7D5] text-sm sm:text-base leading-relaxed">
              {about.storyBody}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.processSteps.map((step, idx) => (
              <div
                key={step.number}
                data-spotlight="true"
                className="reveal-text precision-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className={`text-2xl font-mono font-bold mb-3 ${textColors[idx % textColors.length]}`}>
                    {step.number}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#BFC7D5] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: Why Teams Choose Us */}
      <section className="about-section content-visibility-auto w-full px-4 sm:px-6 md:px-20 py-16 sm:py-20 flex flex-col items-center">
        <div className="max-w-6xl w-full pointer-events-auto">
          <div className="text-center mb-12">
            <p className="reveal-text text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF] mb-2">
              04 / By Design
            </p>
            <h2 className="reveal-text text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              {about.pillarsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {about.pillars.map((pillar, idx) => (
              <div
                key={pillar.number}
                data-spotlight="true"
                className={`reveal-text precision-card p-6 sm:p-8 text-left border ${borderColors[idx % borderColors.length]}`}
              >
                <div className={`text-3xl font-mono font-bold ${textColors[idx % textColors.length]} mb-3`}>
                  {pillar.number}
                </div>
                <h3 className="text-xl font-bold text-[#FFFFFF] mb-2">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-[#BFC7D5] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Areas Served & What We Do Not Do */}
      <section className="about-section content-visibility-auto w-full px-4 sm:px-6 md:px-20 py-16 sm:py-20 flex flex-col items-center">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-6 pointer-events-auto">
          <div data-spotlight="true" className="reveal-text precision-card p-7 sm:p-9 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF]">
              05A / Coverage
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {about.areasTitle}
            </h2>
            {about.areasBody.map((text, idx) => (
              <p key={idx} className="text-sm sm:text-base text-[#BFC7D5] leading-relaxed">
                {text}
              </p>
            ))}
          </div>

          <div data-spotlight="true" className="reveal-text precision-card p-7 sm:p-9 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#6E5BFF]">
              05B / Honest Boundaries
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {about.exclusionsTitle}
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#BFC7D5] leading-relaxed">
              {about.exclusionsList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#00D9FF] font-mono mt-0.5">&times;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 06: About Page FAQs */}
      <section className="about-section content-visibility-auto w-full px-4 sm:px-6 md:px-20 py-16 flex flex-col items-center">
        <div className="max-w-4xl w-full pointer-events-auto">
          <FaqAccordion
            faqs={about.faqs}
            eyebrow="06 / Common Questions"
            heading="Frequently Asked Questions"
          />
        </div>
      </section>

      {/* Section 07: Call to Action */}
      <section className="about-section content-visibility-auto w-full px-4 sm:px-6 md:px-20 py-16 sm:py-24 flex flex-col items-center text-center">
        <div data-spotlight="true" className="precision-card max-w-3xl w-full p-8 sm:p-12 pointer-events-auto">
          <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF] mb-3">
            07 / Start a Conversation
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
            Discuss Your Software or Website Scope With ZYXEN
          </h2>
          <p className="text-[#BFC7D5] text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Share your operational goals or browse our portfolio before requesting a written INR estimate.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="precision-button inline-flex min-h-[44px] items-center gap-2 px-8 py-3 rounded-full bg-[#00D9FF] text-black font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-colors"
            >
              Get a Software Quote &rarr;
            </Link>
            <Link
              href="/services"
              className="precision-button inline-flex min-h-[44px] items-center gap-2 px-7 py-3 rounded-full border border-white/20 text-white font-semibold uppercase tracking-wider text-xs sm:text-sm hover:bg-white/10 transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
