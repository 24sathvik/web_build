import type { SiteContent } from "@/content/site";
import { Founders3DStage } from "./Founders3DStage";

type FoundersData = SiteContent["about"]["founders"];

function renderVisionWithHighlights(vision: string) {
  const phrases = [
    "Born in Hyderabad",
    "thoughtful engineering",
    "ready to scale",
    "possibilities greater",
  ];

  // Split text cleanly into highlighted and plain segments without duplicating copy
  const regex = new RegExp(`(${phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  const parts = vision.split(regex);

  return parts.map((part, idx) =>
    phrases.includes(part) ? (
      <span key={idx} className="founder-highlight-phrase sm:whitespace-nowrap text-white font-normal">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export function AboutFoundersSection({ founders }: { founders: FoundersData }) {
  return (
    <section
      id="the-founders"
      aria-labelledby="founders-heading"
      className="founders-blueprint-section relative w-full overflow-x-clip border-y border-white/10 bg-[#05060b]/[0.94] py-20 sm:py-28 px-3 sm:px-6 md:px-10 lg:px-8 xl:px-14 pointer-events-auto"
    >
      {/* Faint architectural blueprint grid */}
      <div className="founders-blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Four outer blueprint crosshair reticles */}
      <span className="founders-crosshair top-5 left-5 sm:top-8 sm:left-8" aria-hidden="true" />
      <span className="founders-crosshair top-5 right-5 sm:top-8 sm:right-8" aria-hidden="true" />
      <span className="founders-crosshair bottom-5 left-5 sm:bottom-8 sm:left-8" aria-hidden="true" />
      <span className="founders-crosshair bottom-5 right-5 sm:bottom-8 sm:right-8" aria-hidden="true" />

      <div className="relative z-10 max-w-[1380px] mx-auto">
        {/* Eyebrow + Main H2 Heading */}
        <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.28em] text-[#00D9FF] mb-3">
            {founders.eyebrow}
          </p>
          <h2
            id="founders-heading"
            className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.15]"
          >
            {founders.heading}
          </h2>
        </div>

        {/* Founder Plates + Interactive 3D Founders Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_380px_minmax(0,1fr)] gap-6 lg:gap-4 items-center">
          {/* Founder Plate 01 */}
          <div className="relative">
            <span
              className="founder-initials-ghost -top-8 -right-2 sm:-top-10 sm:right-4"
              aria-hidden="true"
            >
              {founders.items[0].initials}
            </span>
            <div
              data-spotlight="true"
              data-founder-plate="nishanth"
              className="precision-card founder-plate group/plate relative p-5 sm:p-7 lg:p-6 xl:p-8 border border-white/15 bg-[#070913]/90 hover:-translate-y-1 active:scale-[0.985] transition-transform duration-300"
            >
              <span className="founder-corner top-0 left-0 border-t border-l" aria-hidden="true" />
              <span className="founder-corner top-0 right-0 border-t border-r" aria-hidden="true" />
              <span className="founder-corner bottom-0 left-0 border-b border-l" aria-hidden="true" />
              <span className="founder-corner bottom-0 right-0 border-b border-r" aria-hidden="true" />

              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#00D9FF] mb-4">
                {founders.items[0].label}
              </p>

              <h3
                data-text={founders.items[0].name}
                className="founder-name select-text relative font-extrabold tracking-[-0.025em] leading-[1.02] text-white"
              >
                {founders.items[0].name}
              </h3>

              {(founders.items[0].role || founders.items[0].focus) && (
                <div className="mt-4 pt-4 border-t border-white/10 space-y-1 text-sm text-[#BFC7D5]">
                  {founders.items[0].role && (
                    <p className="font-mono text-xs uppercase tracking-wider text-white/80">
                      {founders.items[0].role}
                    </p>
                  )}
                  {founders.items[0].focus && <p>{founders.items[0].focus}</p>}
                </div>
              )}
            </div>
          </div>

          {/* Interactive 3D Founders Stage & Architectural Connector */}
          <div className="flex flex-col items-center justify-center relative py-2 lg:py-0">
            <Founders3DStage coordinatesLabel={founders.coordinatesLabel} />
          </div>

          {/* Founder Plate 02 */}
          <div className="relative">
            <span
              className="founder-initials-ghost -top-8 -right-2 sm:-top-10 sm:right-4"
              aria-hidden="true"
            >
              {founders.items[1].initials}
            </span>
            <div
              data-spotlight="true"
              data-founder-plate="sathvik"
              className="precision-card founder-plate group/plate relative p-5 sm:p-7 lg:p-6 xl:p-8 border border-white/15 bg-[#070913]/90 hover:-translate-y-1 active:scale-[0.985] transition-transform duration-300"
            >
              <span className="founder-corner top-0 left-0 border-t border-l" aria-hidden="true" />
              <span className="founder-corner top-0 right-0 border-t border-r" aria-hidden="true" />
              <span className="founder-corner bottom-0 left-0 border-b border-l" aria-hidden="true" />
              <span className="founder-corner bottom-0 right-0 border-b border-r" aria-hidden="true" />

              <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#A78BFA] mb-4">
                {founders.items[1].label}
              </p>

              <h3
                data-text={founders.items[1].name}
                className="founder-name select-text relative font-extrabold tracking-[-0.025em] leading-[1.02] text-white"
              >
                {founders.items[1].name}
              </h3>

              {(founders.items[1].role || founders.items[1].focus) && (
                <div className="mt-4 pt-4 border-t border-white/10 space-y-1 text-sm text-[#BFC7D5]">
                  {founders.items[1].role && (
                    <p className="font-mono text-xs uppercase tracking-wider text-white/80">
                      {founders.items[1].role}
                    </p>
                  )}
                  {founders.items[1].focus && <p>{founders.items[1].focus}</p>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Large Editorial Heading & Positioning Copy with Animated Underlines */}
        <div className="mt-16 sm:mt-20 max-w-5xl mx-auto text-center">
          <h3 className="founder-vision text-white font-semibold leading-[1.2] tracking-tight mb-6">
            {founders.statementTitle}
          </h3>
          <div className="max-w-4xl mx-auto space-y-4 text-[#D8DFEC] text-base sm:text-xl md:text-2xl font-light leading-[1.55] tracking-tight">
            {founders.visionParagraphs.map((paragraph, idx) => (
              <p key={idx}>{renderVisionWithHighlights(paragraph)}</p>
            ))}
          </div>
        </div>

        {/* Three Operating Principles with Index Numbers and Hairline Dividers */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 border-y border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {founders.principles.map((item) => (
            <div key={item.number} className="py-6 md:px-6 lg:px-8 first:md:pl-0 last:md:pr-0 space-y-2">
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#00D9FF]">
                {item.number}
              </span>
              <p className="text-base sm:text-lg text-[#E5EBF5] leading-relaxed">
                <span className="font-bold text-white">{item.title}: </span>
                <span className="text-[#BFC7D5]">{item.description}</span>
              </p>
            </div>
          ))}
        </div>

        {/* Closing Line with Slow Shine Sweep */}
        <div className="mt-12 text-center">
          <p className="founder-closing-shine inline-block relative overflow-hidden font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.16em] sm:tracking-[0.22em] leading-relaxed font-bold text-white max-w-4xl">
            <span>{founders.closingLine}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
