import Link from "next/link";

export interface FaqItem {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

/**
 * Renders plain-text FAQ answer while turning configured phrases into clickable internal Links.
 * Preserves exact plain-text equality with FAQPage JSON-LD acceptedAnswer.text when HTML tags are stripped.
 */
function renderAnswerWithLinks(
  answer: string,
  links?: { label: string; href: string }[]
) {
  if (!links || links.length === 0) {
    return answer;
  }

  let segments: (string | { label: string; href: string; key: string })[] = [answer];

  links.forEach((link, linkIdx) => {
    const nextSegments: typeof segments = [];
    let replaced = false;

    for (const seg of segments) {
      if (typeof seg !== "string" || replaced) {
        nextSegments.push(seg);
        continue;
      }
      const idx = seg.toLowerCase().indexOf(link.label.toLowerCase());
      if (idx === -1) {
        nextSegments.push(seg);
        continue;
      }
      replaced = true;
      const before = seg.slice(0, idx);
      const exactMatch = seg.slice(idx, idx + link.label.length);
      const after = seg.slice(idx + link.label.length);

      if (before) nextSegments.push(before);
      nextSegments.push({
        label: exactMatch,
        href: link.href,
        key: `${linkIdx}-${link.href}`,
      });
      if (after) nextSegments.push(after);
    }

    segments = nextSegments;
  });

  return segments.map((seg, i) =>
    typeof seg === "string" ? (
      <span key={`txt-${i}`}>{seg}</span>
    ) : (
      <Link
        key={seg.key}
        href={seg.href}
        prefetch={false}
        className="text-[#00D9FF] underline underline-offset-4 decoration-[#00D9FF]/50 hover:text-white hover:decoration-white transition-colors"
      >
        {seg.label}
      </Link>
    )
  );
}

export function FaqAccordion({
  faqs,
  eyebrow = "Frequently Asked Questions",
  heading = "Common Questions",
  subtitle,
  id = "faq",
  variant = "card",
}: {
  faqs: FaqItem[];
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  id?: string;
  variant?: "card" | "compact";
}) {
  return (
    <section id={id} className="w-full pointer-events-auto">
      <div className="mb-8 sm:mb-10 text-center">
        <p className="text-xs text-[#00D9FF] uppercase tracking-[0.25em] font-mono mb-2">
          {eyebrow}
        </p>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3">
          {heading}
        </h2>
        {subtitle && (
          <p className="text-[#BFC7D5] max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      <div className="space-y-3.5 sm:space-y-4">
        {faqs.map((faq, idx) => (
          <details
            key={faq.question}
            data-faq-item="true"
            className={`faq-item group precision-card ${
              variant === "compact" ? "p-5 sm:p-6" : "p-5 sm:p-7"
            } rounded-2xl border border-white/15 open:border-[#00D9FF]/45 transition-colors`}
          >
            <summary
              className="font-semibold text-base sm:text-lg text-white cursor-pointer list-none flex items-center justify-between gap-4 min-h-[44px]"
            >
              <span className="flex items-start gap-3 text-left">
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-[#00D9FF] border border-[#00D9FF]/40 rounded px-1.5 py-0.5 mt-1 shrink-0"
                >
                  Q{idx + 1}
                </span>
                <span data-faq-question="true">{faq.question}</span>
              </span>
              <span
                aria-hidden="true"
                className="faq-icon text-[#00D9FF] font-mono transition-transform duration-200 group-open:rotate-45 shrink-0 text-xl"
              >
                +
              </span>
            </summary>
            <div className="faq-answer mt-4 border-t border-white/10 pt-4">
              <p
                data-faq-answer="true"
                className="text-[#BFC7D5] text-sm sm:text-base leading-relaxed"
              >
                {renderAnswerWithLinks(faq.answer, faq.links)}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
