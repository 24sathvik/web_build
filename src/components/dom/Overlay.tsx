"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { siteContent } from "@/content/site";
import { FaqAccordion } from "@/components/dom/FaqAccordion";

const ContactForm = dynamic(() => import("./ContactForm").then((m) => m.ContactForm), {
  ssr: false,
});

export function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    let initialized = false;
    let revealObserver: IntersectionObserver | null = null;
    const scroller = document.getElementById("scroll-container");

    const initAnimations = () => {
      if (cancelled || initialized) return;
      initialized = true;
      cleanupListeners();

      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ default: gsap }, { ScrollTrigger }]) => {
          if (cancelled) return;
          gsap.registerPlugin(ScrollTrigger);
          ScrollTrigger.config({ ignoreMobileResize: true });

          const sections = gsap.utils.toArray(".chapter-section") as HTMLElement[];
          sections.slice(1).forEach((section) => {
            if (section.getBoundingClientRect().top < window.innerHeight * 0.95) {
              return;
            }
            const texts = section.querySelectorAll(".reveal-text");
            if (texts.length === 0) return;
            gsap.fromTo(
              texts,
              { y: 18, opacity: 0.92 },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                stagger: 0.08,
                ease: "power2.out",
                overwrite: "auto",
                scrollTrigger: {
                  trigger: section,
                  scroller: "#scroll-container",
                  start: "top 95%",
                  once: true,
                },
              }
            );
          });

          if (typeof IntersectionObserver !== "undefined") {
            revealObserver = new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
                    const els = entry.target.querySelectorAll(".reveal-text");
                    if (els.length > 0) {
                      gsap.to(els, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out", overwrite: "auto" });
                    }
                    revealObserver?.unobserve(entry.target);
                  }
                });
              },
              { root: scroller, threshold: 0.02 }
            );
            sections.slice(1).forEach((section) => revealObserver?.observe(section));
          }
        }
      );
    };

    const onFirstScrollOrInteract = () => {
      initAnimations();
    };

    const cleanupListeners = () => {
      scroller?.removeEventListener("scroll", onFirstScrollOrInteract);
      window.removeEventListener("wheel", onFirstScrollOrInteract);
      window.removeEventListener("touchstart", onFirstScrollOrInteract);
      window.removeEventListener("keydown", onFirstScrollOrInteract);
    };

    if (scroller && scroller.scrollTop > 0) {
      initAnimations();
    } else {
      scroller?.addEventListener("scroll", onFirstScrollOrInteract, { passive: true, once: true });
      window.addEventListener("wheel", onFirstScrollOrInteract, { passive: true, once: true });
      window.addEventListener("touchstart", onFirstScrollOrInteract, { passive: true, once: true });
      window.addEventListener("keydown", onFirstScrollOrInteract, { passive: true, once: true });
    }

    return () => {
      cancelled = true;
      revealObserver?.disconnect();
      cleanupListeners();
    };
  }, []);

  return (
    <div id="overlay-container" ref={containerRef} className="w-full relative z-10 pointer-events-none">
      {/* Chapter 1: Arrival / Hero - server rendered HTML visible immediately with pure CSS entrance */}
      <section
        data-scene-y="0"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-center justify-center text-center px-4 py-20"
      >
        <h1 className="text-[clamp(2.25rem,6vw,6.5rem)] font-bold tracking-tighter text-white mb-6 pointer-events-auto leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
          {siteContent.home.hero.headline}
        </h1>
        <p className="mt-4 text-[#BFC7D5] max-w-2xl text-[clamp(1rem,1.2vw,1.125rem)] font-light tracking-wide pointer-events-auto mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {siteContent.home.hero.subHeadline}
        </p>
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center items-stretch sm:items-center pointer-events-auto w-full max-w-sm sm:max-w-none mx-auto">
          <button
            onClick={() => setIsContactOpen(true)}
            className="precision-button min-h-[44px] px-6 sm:px-8 py-3 bg-[#00D9FF] text-black font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:bg-white hover:scale-105 transition-all text-center justify-center inline-flex items-center shadow-[0_0_20px_rgba(0,217,255,0.35)]"
          >
            {siteContent.home.hero.primaryCta}
          </button>
          <a
            href="/aviation-academy-software"
            className="precision-button min-h-[44px] px-6 sm:px-8 py-3 bg-[#0c152a]/80 border border-[#00D9FF]/40 text-[#00D9FF] font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:bg-[#00D9FF]/20 hover:scale-105 transition-all inline-flex items-center justify-center text-center"
          >
            {siteContent.home.hero.aviationCta}
          </a>
          <a
            href="/projects"
            className="precision-button min-h-[44px] px-6 sm:px-8 py-3 bg-[#121626]/80 border border-white/20 text-white font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:bg-white/10 transition-all inline-flex items-center justify-center text-center"
          >
            {siteContent.home.hero.secondaryCta}
          </a>
        </div>
      </section>

      {/* Chapter 2: The ZYXEN Standard */}
      <section
        data-scene-y="-20"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-start justify-center px-6 md:px-24 py-20"
      >
        <div data-spotlight="true" className="max-w-2xl pointer-events-auto precision-card p-6 sm:p-8 md:p-10 rounded-2xl bg-gradient-to-br from-white/[0.08] via-[#0e1c3a]/40 to-[#060b18]/50 backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),0_18px_48px_rgba(0,0,0,0.55)]">
          <p className="reveal-text text-xs text-[#00D9FF] uppercase tracking-[0.3em] font-bold mb-4 font-mono">
            {siteContent.home.mission.tag}
          </p>
          <h2 className="reveal-text text-[clamp(1.65rem,3.5vw,2.65rem)] font-bold mb-5 leading-tight text-white">
            {siteContent.home.mission.heading}
          </h2>
          <div className="reveal-text space-y-4 text-[#BFC7D5] text-[clamp(1rem,1.15vw,1.1rem)] leading-relaxed">
            {siteContent.home.mission.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <p className="reveal-text mt-6 pt-5 border-t border-white/10 text-sm sm:text-base font-semibold tracking-tight text-white">
            {siteContent.home.mission.closingLine}
          </p>
        </div>
      </section>

      {/* Chapter 3: Core Capabilities */}
      <section
        data-scene-y="-40"
        className="chapter-section w-full min-h-[100svh] flex flex-col justify-center px-6 md:px-24 py-20"
      >
        <div className="pointer-events-auto">
          <h2 className="reveal-text text-[clamp(2rem,5vw,3.75rem)] font-bold mb-10 text-[#6E5BFF] leading-tight">
            {siteContent.home.capabilities.heading}
          </h2>

          <div className="flex flex-col gap-6 max-w-3xl">
            {siteContent.home.capabilities.items.map((item, idx) => {
              const borderColors = ["border-[#00D9FF]", "border-[#6E5BFF]", "border-[#FF0055]"];
              const margins = ["", "ml-0 md:ml-8", "ml-0 md:ml-16"];
              return (
                <div key={item.title} className={`reveal-text precision-card p-5 sm:p-6 rounded-2xl border border-white/15 border-l-4 ${borderColors[idx % borderColors.length]} bg-gradient-to-br from-white/[0.07] via-[#0d1834]/38 to-[#060a16]/48 backdrop-blur-xl ${margins[idx % margins.length]} shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_14px_36px_rgba(0,0,0,0.5)]`}>
                  <div className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase mb-1">0{idx + 1}</div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-[#BFC7D5] text-[clamp(0.95rem,1.1vw,1.05rem)] leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

          <div className="reveal-text mt-8">
            <a
              href="/aviation-academy-software"
              className="precision-link min-h-[44px] text-base font-semibold text-[#00D9FF] inline-flex items-center gap-1.5"
            >
              <span>{siteContent.home.capabilities.linkLabel}</span>
              <span className="link-arrow">&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Chapter 4: Service & Category Offerings */}
      <section
        data-scene-y="-60"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-center justify-center px-6 md:px-16 py-20"
      >
        <div className="max-w-6xl w-full pointer-events-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="reveal-text text-xs text-[#00D9FF] uppercase tracking-[0.3em] font-mono font-bold mb-3">
              Disciplines &amp; Engineering
            </p>
            <h2 className="reveal-text text-[clamp(2rem,5vw,3.75rem)] font-bold text-white mb-4">
              Core Technical Offerings
            </h2>
            <p className="reveal-text text-[#BFC7D5] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Custom software development, scalable software solutions, and business automation tailored for growing organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Cloud Engineering */}
            <div data-spotlight="true" className="reveal-text precision-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-[#00D9FF]/[0.10] via-[#0c1d38]/40 to-[#050914]/50 backdrop-blur-xl border border-[#00D9FF]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.5)]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#00D9FF] tracking-wider uppercase">01 / CLOUD</span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30">Infrastructure</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Cloud Engineering</h3>
                <p className="text-sm text-[#BFC7D5] leading-relaxed mb-6 font-light">
                  Reliable cloud engineering, website development hosting, automated backups, and high-availability environments built to keep web applications fast as traffic scales.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Fast Page Speeds</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Automated Backups</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">High Availability</span>
                </div>
                <a href="/services" className="precision-link min-h-[44px] py-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00D9FF] hover:text-white transition-colors">
                  <span>Explore Web Services</span>
                  <span className="link-arrow">&rarr;</span>
                </a>
              </div>
            </div>

            {/* Card 2: AI Development */}
            <div data-spotlight="true" className="reveal-text precision-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-[#6E5BFF]/[0.12] via-[#171238]/40 to-[#080616]/50 backdrop-blur-xl border border-[#6E5BFF]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.5)]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#A78BFA] tracking-wider uppercase">02 / AI</span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#6E5BFF]/10 text-[#A78BFA] border border-[#6E5BFF]/30">Intelligence</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">AI Development</h3>
                <p className="text-sm text-[#BFC7D5] leading-relaxed mb-6 font-light">
                  Practical AI development workflows, document intelligence, smart search, and assisted decision support integrated directly into your team&apos;s daily tools.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Smart Search</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Document AI</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Workflows</span>
                </div>
                <a href="/services" className="precision-link min-h-[44px] py-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#A78BFA] hover:text-white transition-colors">
                  <span>Explore AI Systems</span>
                  <span className="link-arrow">&rarr;</span>
                </a>
              </div>
            </div>

            {/* Card 3: Automation Systems */}
            <div data-spotlight="true" className="reveal-text precision-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-[#00FFB2]/[0.09] via-[#0a221d]/40 to-[#040c0b]/50 backdrop-blur-xl border border-[#00FFB2]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.5)]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#00FFB2] tracking-wider uppercase">03 / OPS</span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#00FFB2]/10 text-[#00FFB2] border border-[#00FFB2]/30">Workflows</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Automation Systems</h3>
                <p className="text-sm text-[#BFC7D5] leading-relaxed mb-6 font-light">
                  Business management software, ERP and operations software, examination and learning management systems, and automated invoicing built to replace manual spreadsheets.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Batch Trace</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Fee Ledgers</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">Exam Engines</span>
                </div>
                <a href="/services" className="precision-link min-h-[44px] py-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00FFB2] hover:text-white transition-colors">
                  <span>Explore Automation</span>
                  <span className="link-arrow">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4.25: Partnership / Extended Technology Team */}
      <section
        data-scene-y="-70"
        className="chapter-section w-full min-h-[85svh] flex flex-col items-center justify-center px-6 md:px-16 py-20"
      >
        <div
          data-spotlight="true"
          className="max-w-5xl w-full pointer-events-auto precision-card rounded-3xl border border-[#6E5BFF]/40 bg-gradient-to-br from-[#101633]/88 via-[#0a1026]/85 to-[#050814]/90 backdrop-blur-none md:backdrop-blur-xl p-7 sm:p-10 md:p-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_20px_56px_rgba(0,0,0,0.6)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-7 border-b border-white/10">
            <p className="reveal-text text-xs text-[#00D9FF] uppercase tracking-[0.3em] font-mono font-bold">
              {siteContent.home.partnership.tag}
            </p>
            <span className="reveal-text text-[11px] font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
              Extended Technology Partner
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="reveal-text text-[clamp(1.85rem,3.6vw,2.85rem)] font-bold tracking-tight text-white leading-[1.12]">
                {siteContent.home.partnership.heading}
              </h2>
              <blockquote className="reveal-text border-l-2 border-[#00D9FF] pl-4 text-white font-semibold text-base sm:text-lg leading-snug">
                {siteContent.home.partnership.closingStatement}
              </blockquote>
              <div className="reveal-text pt-1">
                <a
                  href="/about"
                  className="precision-link min-h-[44px] inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00D9FF] hover:text-white transition-colors"
                >
                  <span>See How We Work</span>
                  <span className="link-arrow">&rarr;</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-[#D8DFEC] text-base sm:text-lg leading-relaxed reveal-text">
              {siteContent.home.partnership.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4.5: Frequently Asked Questions */}
      <section
        data-scene-y="-76"
        className="w-full py-20 px-6 md:px-16 flex flex-col items-center justify-center"
      >
        <div className="max-w-4xl w-full pointer-events-auto">
          <FaqAccordion
            faqs={siteContent.home.faqs}
            eyebrow="Buyer Questions"
            heading="Frequently Asked Questions"
            subtitle="Straight answers about how ZYXEN plans, quotes, and builds web platforms and custom business systems from Hyderabad."
          />
        </div>
      </section>

      {/* Chapter 5: Future Vision & Contact */}
      <section
        data-scene-y="-80"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-center justify-center px-4 py-20"
      >
        <div data-spotlight="true" className="pointer-events-auto text-center bg-gradient-to-br from-white/[0.08] via-[#0e1b38]/42 to-[#050814]/52 backdrop-blur-xl p-8 sm:p-12 md:p-14 rounded-3xl precision-card border border-[#00D9FF]/30 max-w-3xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),0_20px_50px_rgba(0,0,0,0.55)]">
          <p className="reveal-text text-xs text-[#00D9FF] uppercase tracking-[0.28em] font-mono font-bold mb-4">
            {siteContent.home.cta.eyebrow}
          </p>
          <h2 className="reveal-text text-[clamp(2rem,5vw,3.75rem)] font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D8DFEC] to-[#00D9FF] leading-tight">
            {siteContent.home.cta.heading}
          </h2>
          <p className="reveal-text text-[#BFC7D5] text-[clamp(1rem,1.2vw,1.125rem)] mb-10 leading-relaxed max-w-2xl mx-auto">
            {siteContent.home.cta.description}
          </p>
          <div className="reveal-text flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsContactOpen(true)}
              className="precision-button min-h-[44px] px-8 py-3.5 bg-[#FFFFFF] text-[#050505] font-bold tracking-widest uppercase text-sm rounded-full hover:bg-[#BFC7D5] hover:scale-105 transition-all duration-300 shadow-xl"
            >
              {siteContent.home.cta.primaryButton}
            </button>
            <a
              href="/services"
              className="precision-button min-h-[44px] px-8 py-3.5 border border-white/25 bg-white/5 text-white font-bold tracking-widest uppercase text-sm rounded-full hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center"
            >
              {siteContent.home.cta.secondaryButton}
            </a>
          </div>
        </div>
      </section>

      {isContactOpen && (
        <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      )}
    </div>
  );
}
