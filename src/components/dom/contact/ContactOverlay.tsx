"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { siteContent } from "@/content/site";
import { Breadcrumbs } from "@/components/dom/Breadcrumbs";
import { FaqAccordion } from "@/components/dom/FaqAccordion";

function ContactFormSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-hidden="true">
      <div>
        <div className="h-8 w-48 bg-white/10 rounded mb-2" />
        <div className="h-4 w-72 bg-white/5 rounded" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <div className="h-11 bg-white/5 rounded-lg" />
        <div className="h-11 bg-white/5 rounded-lg" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="h-11 bg-white/5 rounded-lg" />
        <div className="h-11 bg-white/5 rounded-lg" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="h-11 bg-white/5 rounded-lg" />
        <div className="h-11 bg-white/5 rounded-lg" />
      </div>
      <div className="h-20 bg-white/5 rounded-lg" />
      <div className="h-11 bg-white/15 rounded-lg" />
    </div>
  );
}

const ContactFormView = dynamic(
  () => import("./ContactFormView").then((m) => m.ContactFormView),
  {
    ssr: false,
    loading: () => <ContactFormSkeleton />,
  }
);

export function ContactOverlay() {
  return (
    <div id="overlay-container-contact" className="w-full pointer-events-none">
      {/* Main Split Contact Hero & Quote Form */}
      <div className="w-full min-h-[100svh] flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 lg:px-24 pb-16 pt-24 lg:pt-16 gap-10">
        {/* Left side text */}
        <div className="w-full lg:w-1/2 mb-6 lg:mb-0">
          <div className="hero-entrance pointer-events-auto mb-4">
            <Breadcrumbs items={[{ label: "Contact" }]} />
          </div>
          <p className="hero-entrance text-xs md:text-sm text-[#00D9FF] uppercase tracking-[0.25em] font-mono font-bold mb-3 pointer-events-auto">
            Direct Engineering Inquiry
          </p>
          <h1 className="hero-entrance-delay text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-[#FFFFFF] mb-6 pointer-events-auto leading-tight">
            CONTACT ZYXEN{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#6E5BFF]">
              HYDERABAD
            </span>
          </h1>
          <p className="hero-entrance-delay-2 text-base md:text-lg text-[#BFC7D5] max-w-lg mb-8 pointer-events-auto leading-relaxed">
            Reach out to get a software quote or discuss your academy exam portal, student billing system, manufacturing tracking tool, or business website. We review every brief directly in Hyderabad.
          </p>

          <div className="hero-entrance-delay-2 pointer-events-auto space-y-5 border-t border-white/10 pt-6">
            <div>
              <p className="text-xs text-[#00D9FF] tracking-widest uppercase mb-1 font-mono">Email</p>
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="min-h-[44px] inline-flex items-center text-lg md:text-xl text-white hover:text-[#00D9FF] transition-colors font-medium"
              >
                {siteContent.contact.email}
              </a>
            </div>
            <div>
              <p className="text-xs text-[#00D9FF] tracking-widest uppercase mb-1 font-mono">Phone</p>
              <div className="flex flex-col gap-1.5">
                {siteContent.contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="min-h-[44px] inline-flex items-center text-lg md:text-xl text-white hover:text-[#00D9FF] transition-colors font-medium w-fit"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-[#00D9FF] tracking-widest uppercase mb-1 font-mono">Location</p>
              <p className="text-base text-[#BFC7D5]">
                {siteContent.contact.address}
              </p>
            </div>
          </div>
        </div>

        {/* Right side form */}
        <div className="w-full lg:w-1/2 flex justify-end items-center pointer-events-auto">
          <div className="hero-entrance-delay-2 w-full max-w-lg precision-card p-6 md:p-8 rounded-3xl border border-[#00D9FF]/30 bg-gradient-to-br from-[#131d3d]/88 via-[#0c1630]/92 to-[#050814]/95 md:from-white/[0.08] md:via-[#0e1a36]/45 md:to-[#050814]/55 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_20px_50px_rgba(0,0,0,0.6)]">
            <ContactFormView />
          </div>
        </div>
      </div>

      {/* Quote & Consultation Workflow */}
      <section className="w-full px-6 md:px-16 lg:px-24 py-16">
        <div className="max-w-6xl mx-auto pointer-events-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF] mb-2">
              How We Respond
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              {siteContent.contactPage.stepsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteContent.contactPage.steps.map((step) => (
              <div key={step.number} data-spotlight="true" className="precision-card p-6 sm:p-7">
                <div className="text-2xl font-mono font-bold text-[#00D9FF] mb-2">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-[#BFC7D5] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact FAQs */}
      <section className="w-full px-6 md:px-16 lg:px-24 py-16 pb-28">
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <FaqAccordion
            faqs={siteContent.contactPage.faqs}
            eyebrow="Before You Message Us"
            heading="Frequently Asked Questions"
          />
          <div className="mt-10 text-center">
            <Link
              href="/aviation-academy-software"
              className="precision-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-mono text-[#00D9FF] hover:text-white transition-colors"
            >
              <span>Looking for flight school or DGCA exam software? View Aviation Solutions</span>
              <span className="link-arrow">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
