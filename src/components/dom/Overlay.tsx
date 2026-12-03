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
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    let initialized = false;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let revealObserver: IntersectionObserver | null = null;
    let scrollSweep: (() => void) | null = null;
    const scroller = document.getElementById("scroll-container");

    const initAnimations = () => {
      if (cancelled || initialized) return;
      initialized = true;
      cleanupListeners();

      import("gsap").then(({ default: gsap }) => {
        if (cancelled) return;

        const sections = Array.from(
          document.querySelectorAll<HTMLElement>(".chapter-section")
        ).slice(1);

        const revealSection = (section: HTMLElement) => {
          if (section.dataset.revealed === "1") return;
          section.dataset.revealed = "1";
          const els = section.querySelectorAll(".reveal-text");
          if (els.length === 0) return;
          gsap.to(els, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.42,
            stagger: 0.04,
            ease: "power3.out",
            overwrite: true,
          });
          revealObserver?.unobserve(section);
        };

        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96) {
            section.dataset.revealed = "1";
            return;
          }
          const texts = section.querySelectorAll(".reveal-text");
          if (texts.length > 0) {
            gsap.set(texts, { y: 18, opacity: 0.52, scale: 0.992 });
          }
        });

        if (typeof IntersectionObserver !== "undefined") {
          revealObserver = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
                  revealSection(entry.target as HTMLElement);
                }
              });
            },
            { root: scroller, threshold: 0.02 }
          );
          sections.forEach((section) => {
            if (section.dataset.revealed !== "1") {
              revealObserver?.observe(section);
            }
          });
        }

        scrollSweep = () => {
          const vh = window.innerHeight;
          sections.forEach((section) => {
            if (section.dataset.revealed === "1") return;
            const rect = section.getBoundingClientRect();
            if (rect.top < vh * 0.96) {
              revealSection(section);
            }
          });
        };
        scroller?.addEventListener("scroll", scrollSweep, { passive: true });
      });
    };

    const onFirstScrollOrInteract = () => {
      initAnimations();
    };

    const cleanupListeners = () => {
      scroller?.removeEventListener("scroll", onFirstScrollOrInteract);
      window.removeEventListener("wheel", onFirstScrollOrInteract);
      window.removeEventListener("touchstart", onFirstScrollOrInteract);
      window.removeEventListener("keydown", onFirstScrollOrInteract);
      if (idleTimer) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
    };

    if (scroller && scroller.scrollTop > 0) {
      initAnimations();
    } else {
      scroller?.addEventListener("scroll", onFirstScrollOrInteract, { passive: true, once: true });
      window.addEventListener("wheel", onFirstScrollOrInteract, { passive: true, once: true });
      window.addEventListener("touchstart", onFirstScrollOrInteract, { passive: true, once: true });
      window.addEventListener("keydown", onFirstScrollOrInteract, { passive: true, once: true });
      idleTimer = setTimeout(initAnimations, 900);
    }

    return () => {
      cancelled = true;
      revealObserver?.disconnect();
      if (scrollSweep) {
        scroller?.removeEventListener("scroll", scrollSweep);
      }
      cleanupListeners();
    };
  }, []);

  return (
    <div id="overlay-container" ref={containerRef} className="w-full relative z-10 pointer-events-none">
      {/* Chapter 1 (y = 0): Original Hero */}
      <section
        data-scene-y="0"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-20 pb-24 sm:py-20"
      >
        <h1 className="hero-entrance max-w-full break-words text-[clamp(1.75rem,7vw,6.5rem)] font-bold tracking-tighter text-white mb-6 pointer-events-auto leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
          {siteContent.home.hero.headline}
        </h1>
        <p className="hero-entrance-delay mt-4 text-[#BFC7D5] max-w-2xl text-[clamp(1rem,1.2vw,1.125rem)] font-light tracking-wide pointer-events-auto mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {siteContent.home.hero.subHeadline}
        </p>
        <div className="hero-entrance-delay-2 mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center items-stretch sm:items-center pointer-events-auto w-full max-w-sm sm:max-w-none mx-auto">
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

      {/* Chapter 2 (y = -20): The ZYXEN Standard */}
      <section
        data-scene-y="-20"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-start justify-center px-4 sm:px-6 md:px-24 pt-20 pb-24 sm:py-20"
      >
        <div
          data-spotlight="true"
          className="max-w-2xl w-full pointer-events-auto precision-card luxury-card-sheen p-5 sm:p-8 md:p-10 rounded-2xl bg-gradient-to-br from-[#142246]/86 via-[#0c152e]/90 to-[#060a18]/94 md:from-white/[0.08] md:via-[#0e1c3a]/40 md:to-[#060b18]/50 backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),0_18px_48px_rgba(0,0,0,0.55)]"
        >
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

      {/* Chapter 3 (y = -40): Capabilities */}
      <section
        data-scene-y="-40"
        className="chapter-section w-full min-h-[100svh] flex flex-col justify-center px-4 sm:px-6 md:px-24 pt-20 pb-24 sm:py-20"
      >
        <div className="pointer-events-auto">
          <h2 className="reveal-text text-[clamp(1.75rem,5vw,3.75rem)] font-bold mb-8 sm:mb-10 text-[#6E5BFF] leading-tight">
            {siteContent.home.capabilities.heading}
          </h2>

          <div className="flex flex-col gap-5 sm:gap-6 max-w-3xl">
            {siteContent.home.capabilities.items.map((item, idx) => {
              const borderColors = ["border-[#00D9FF]", "border-[#6E5BFF]", "border-[#FF0055]"];
              const margins = ["", "ml-0 md:ml-8", "ml-0 md:ml-16"];
              return (
                <div
                  key={item.title}
                  data-spotlight="true"
                  className={`reveal-text precision-card luxury-card-sheen p-4 sm:p-6 rounded-2xl border border-white/15 border-l-4 ${borderColors[idx % borderColors.length]} bg-gradient-to-br from-[#121d3b]/86 via-[#0b1329]/90 to-[#060916]/94 md:from-white/[0.07] md:via-[#0d1834]/38 md:to-[#060a16]/48 backdrop-blur-xl ${margins[idx % margins.length]} shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_14px_36px_rgba(0,0,0,0.5)]`}
                >
                  <div className="font-mono text-xs text-[#00D9FF] tracking-widest uppercase mb-1">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-[#BFC7D5] text-[clamp(0.95rem,1.1vw,1.05rem)] leading-relaxed">
                    {item.description}
                  </p>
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

      {/* Chapter 4 (y = -60): Core Technical Offerings */}
      <section
        data-scene-y="-60"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-6 md:px-16 pt-20 pb-24 sm:py-20"
      >
        <div className="max-w-6xl w-full pointer-events-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="reveal-text text-xs text-[#00D9FF] uppercase tracking-[0.3em] font-mono font-bold mb-3">
              Disciplines &amp; Engineering
            </p>
            <h2 className="reveal-text text-[clamp(1.75rem,5vw,3.75rem)] font-bold text-white mb-4">
              Core Technical Offerings
            </h2>
            <p className="reveal-text text-[#BFC7D5] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Custom software development, scalable software solutions, and business automation tailored for growing organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {/* Card 1: Cloud Engineering */}
            <div
              data-spotlight="true"
              className="reveal-text precision-card luxury-card-sheen p-5 sm:p-8 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-[#0c2742]/88 via-[#0a1932]/90 to-[#050914]/94 md:from-[#00D9FF]/[0.10] md:via-[#0c1d38]/40 md:to-[#050914]/50 backdrop-blur-xl border border-[#00D9FF]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.5)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#00D9FF] tracking-wider uppercase">
                    01 / CLOUD
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30">
                    Infrastructure
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Cloud Engineering</h3>
                <p className="text-sm text-[#BFC7D5] leading-relaxed mb-6 font-light">
                  Reliable cloud engineering, website development hosting, automated backups, and high-availability environments built to keep web applications fast as traffic scales.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Fast Page Speeds
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Automated Backups
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    High Availability
                  </span>
                </div>
                <a
                  href="/services"
                  className="precision-link min-h-[44px] py-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00D9FF] hover:text-white transition-colors"
                >
                  <span>Explore Web Services</span>
                  <span className="link-arrow">&rarr;</span>
                </a>
              </div>
            </div>

            {/* Card 2: AI Development */}
            <div
              data-spotlight="true"
              className="reveal-text precision-card luxury-card-sheen p-5 sm:p-8 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-[#1b1544]/88 via-[#120e30]/90 to-[#070614]/94 md:from-[#6E5BFF]/[0.12] md:via-[#171238]/40 md:to-[#080616]/50 backdrop-blur-xl border border-[#6E5BFF]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.5)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#A78BFA] tracking-wider uppercase">
                    02 / AI
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#6E5BFF]/10 text-[#A78BFA] border border-[#6E5BFF]/30">
                    Intelligence
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">AI Development</h3>
                <p className="text-sm text-[#BFC7D5] leading-relaxed mb-6 font-light">
                  Practical AI development workflows, document intelligence, smart search, and assisted decision support integrated directly into your team&apos;s daily tools.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Smart Search
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Document AI
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Workflows
                  </span>
                </div>
                <a
                  href="/services"
                  className="precision-link min-h-[44px] py-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#A78BFA] hover:text-white transition-colors"
                >
                  <span>Explore AI Systems</span>
                  <span className="link-arrow">&rarr;</span>
                </a>
              </div>
            </div>

            {/* Card 3: Automation Systems */}
            <div
              data-spotlight="true"
              className="reveal-text precision-card luxury-card-sheen p-5 sm:p-8 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-[#0c2d27]/88 via-[#081d19]/90 to-[#040c0b]/94 md:from-[#00FFB2]/[0.09] md:via-[#0a221d]/40 md:to-[#040c0b]/50 backdrop-blur-xl border border-[#00FFB2]/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.5)]"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-[#00FFB2] tracking-wider uppercase">
                    03 / OPS
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#00FFB2]/10 text-[#00FFB2] border border-[#00FFB2]/30">
                    Workflows
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Automation Systems</h3>
                <p className="text-sm text-[#BFC7D5] leading-relaxed mb-6 font-light">
                  Business management software, ERP and operations software, examination and learning management systems, and automated invoicing built to replace manual spreadsheets.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Batch Trace
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Fee Ledgers
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10">
                    Exam Engines
                  </span>
                </div>
                <a
                  href="/services"
                  className="precision-link min-h-[44px] py-2 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00FFB2] hover:text-white transition-colors"
                >
                  <span>Explore Automation</span>
                  <span className="link-arrow">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4.5 (y = -80): PartnershipBridge — More Than A Vendor */}
      <section
        data-scene-y="-80"
        className="chapter-section w-full min-h-[95svh] flex flex-col items-center justify-center px-4 sm:px-6 md:px-16 pt-20 pb-24 sm:py-20"
      >
        <div
          data-spotlight="true"
          className="max-w-5xl w-full pointer-events-auto precision-card luxury-card-sheen rounded-3xl border border-[#6E5BFF]/40 bg-gradient-to-br from-[#131a3a]/88 via-[#0b1128]/90 to-[#050814]/94 md:from-[#101633]/72 md:via-[#0a1026]/65 md:to-[#050814]/78 backdrop-blur-xl p-5 sm:p-10 md:p-12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_20px_56px_rgba(0,0,0,0.6)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-7 border-b border-white/10">
            <p className="reveal-text inline-flex items-center gap-2 text-xs text-[#00D9FF] uppercase tracking-[0.3em] font-mono font-bold">
              <span className="zy-pulse-dot inline-block w-1.5 h-1.5 rounded-full bg-[#00D9FF]" />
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

      {/* Chapter 4.75 (y = -100): LuxuryHorizon — Industries & Systems We Engineer */}
      <section
        data-scene-y="-100"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-6 md:px-16 pt-20 pb-24 sm:pt-16 sm:pb-24"
      >
        <div className="max-w-6xl w-full pointer-events-auto">
          <div className="max-w-3xl mb-6 sm:mb-8">
            <p className="reveal-text text-xs text-[#00D9FF] uppercase tracking-[0.3em] font-mono font-bold mb-2">
              {siteContent.home.industries.tag}
            </p>
            <h2 className="reveal-text text-[clamp(1.55rem,3.4vw,2.65rem)] font-bold text-white leading-[1.12] mb-2">
              {siteContent.home.industries.heading}
            </h2>
            <p className="reveal-text text-[#BFC7D5] text-sm sm:text-[15px] leading-relaxed">
              {siteContent.home.industries.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {siteContent.home.industries.items.map((item, idx) => {
              const accents = [
                { badge: "text-[#00D9FF] border-[#00D9FF]/30 bg-[#00D9FF]/10", border: "border-[#00D9FF]/25", link: "text-[#00D9FF]" },
                { badge: "text-[#A78BFA] border-[#6E5BFF]/30 bg-[#6E5BFF]/10", border: "border-[#6E5BFF]/25", link: "text-[#A78BFA]" },
                { badge: "text-[#00FFB2] border-[#00FFB2]/30 bg-[#00FFB2]/10", border: "border-[#00FFB2]/25", link: "text-[#00FFB2]" },
                { badge: "text-[#00D9FF] border-[#00D9FF]/30 bg-[#00D9FF]/10", border: "border-white/20", link: "text-[#00D9FF]" },
              ];
              const style = accents[idx % accents.length];
              return (
                <div
                  key={item.code}
                  data-spotlight="true"
                  className={`reveal-text precision-card luxury-card-sheen p-5 sm:p-6 rounded-2xl flex flex-col justify-between bg-gradient-to-br from-[#131e3d]/86 via-[#0c1630]/90 to-[#050814]/94 md:from-white/[0.06] md:via-[#0c1830]/42 md:to-[#050814]/55 backdrop-blur-xl border ${style.border} shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_16px_42px_rgba(0,0,0,0.52)]`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className={`text-xs font-mono font-bold tracking-wider uppercase ${style.link}`}>
                        {item.code}
                      </span>
                      <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${style.badge}`}>
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#BFC7D5] leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/80 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={item.href}
                      className={`precision-link min-h-[36px] py-1 inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider ${style.link} hover:text-white transition-colors`}
                    >
                      <span>{item.linkLabel}</span>
                      <span className="link-arrow">&rarr;</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter 4.85 (y = -120): PrecisionChronometer — How ZYXEN Delivers */}
      <section
        data-scene-y="-120"
        className="chapter-section w-full min-h-[95svh] flex flex-col items-center justify-center px-4 sm:px-6 md:px-16 pt-20 pb-24 sm:py-20"
      >
        <div className="max-w-6xl w-full pointer-events-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <p className="reveal-text text-xs text-[#A78BFA] uppercase tracking-[0.3em] font-mono font-bold mb-3">
              {siteContent.home.delivery.tag}
            </p>
            <h2 className="reveal-text text-[clamp(1.6rem,4.4vw,3.35rem)] font-bold text-white leading-[1.1] mb-4">
              {siteContent.home.delivery.heading}
            </h2>
            <p className="reveal-text text-[#BFC7D5] text-sm sm:text-base leading-relaxed">
              {siteContent.home.delivery.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {siteContent.home.delivery.steps.map((step) => (
              <div
                key={step.number}
                data-spotlight="true"
                className="reveal-text precision-card luxury-card-sheen p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#131d3b]/86 via-[#0c1428]/90 to-[#050814]/94 md:from-white/[0.07] md:via-[#0c1428]/45 md:to-[#050814]/55 backdrop-blur-xl border border-white/15 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#A78BFA]">
                      {step.number}
                    </span>
                    <span className="h-[1px] flex-1 ml-4 bg-gradient-to-r from-[#00D9FF]/45 to-transparent" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5">{step.title}</h3>
                  <p className="text-sm text-[#BFC7D5] leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal-text mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {[
              ...siteContent.home.industries.principles.map((p) => p.title),
              ...siteContent.home.delivery.standards,
            ].map((item) => (
              <span
                key={item}
                className="text-xs font-mono text-[#D8DFEC] px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 4.95 (y = -140): AmbientLoom — Frequently Asked Questions */}
      <section
        data-scene-y="-140"
        className="chapter-section w-full min-h-[90svh] pt-20 pb-24 px-4 sm:px-6 md:px-16 flex flex-col items-center justify-center"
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

      {/* Chapter 5 (y = -160): Future Vision & Contact */}
      <section
        data-scene-y="-160"
        className="chapter-section w-full min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-24 sm:py-20"
      >
        <div
          data-spotlight="true"
          className="pointer-events-auto w-full text-center bg-gradient-to-br from-[#131e3d]/88 via-[#0c1834]/90 to-[#050814]/94 md:from-white/[0.08] md:via-[#0e1b38]/42 md:to-[#050814]/52 backdrop-blur-xl p-6 sm:p-12 md:p-14 rounded-3xl precision-card luxury-card-sheen border border-[#00D9FF]/30 max-w-3xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),0_20px_50px_rgba(0,0,0,0.55)]"
        >
          <p className="reveal-text text-xs text-[#00D9FF] uppercase tracking-[0.28em] font-mono font-bold mb-4">
            {siteContent.home.cta.eyebrow}
          </p>
          <h2 className="reveal-text text-[clamp(1.75rem,5vw,3.75rem)] font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D8DFEC] to-[#00D9FF] leading-tight">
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
