import type { HomeHireDevelopers } from "@/types/content/home";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";

type HireDevelopersSectionProps = {
  content: HomeHireDevelopers;
};

/**
 * Reference: `.about-us .about-counter` inside `container-fluid about-us`
 * (paired with CMMI banner in the row below stats — not a standalone homepage block).
 */
export function HireDevelopersSection({ content }: HireDevelopersSectionProps) {
  const headingId = "hire-dedicated-developers-heading";

  return (
    <div className="about-counter h-full" aria-labelledby={headingId}>
      <div className="p-6 md:p-12">
        <span className="text-white">{content.eyebrow}</span>
        <h2
          id={headingId}
          className="mt-3 mb-4 text-title-5 font-semibold text-white"
        >
          {content.heading}
        </h2>
        <p className="mb-4 text-desc text-white">{content.body}</p>
        <div>
          <ArrowPillCta
            label={content.cta.label}
            href={content.cta.href}
            arrowSrc={content.ctaArrowSrc}
            variant="white"
            className="capitalize"
          />
        </div>
      </div>
    </div>
  );
}