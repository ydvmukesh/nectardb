import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import type { HomeCta } from "@/types/content/home";

type HomeCtaSectionProps = {
  content: HomeCta;
};

/** Reference: `<!-- CTA Section -->` — `.p-tb-80.cta-section` / `.cta-box` */
export function HomeCtaSection({ content }: HomeCtaSectionProps) {
  if (!content.heading && !content.cta) {
    return null;
  }

  const boxStyle = {
    "--cta-box-bg": `url(${content.backgroundSrc})`,
  } as CSSProperties;

  return (
    <section
      className="cta-section w-full min-w-0 overflow-x-clip p-tb-80"
      aria-labelledby="home-cta-heading"
    >
      <Container className="min-w-0">
        <div
          className="cta-box w-full p-6 md:p-12"
          style={boxStyle}
        >
          {content.eyebrow ? (
            <span className="cta-lbl-box mb-4 inline-block font-medium">
              {content.eyebrow}
            </span>
          ) : null}
          <h2
            id="home-cta-heading"
            className="text-title-4 mb-0 font-semibold text-white"
          >
            {content.heading}
          </h2>
          <span className="cta-bottom-line my-4" aria-hidden />
          <p className="text-desc mb-4 max-w-3xl pb-2 text-white md:max-w-[58%]">
            {content.body}
          </p>
          {content.cta ? (
            <ArrowPillCta
              label={content.cta.label}
              href={content.cta.href}
              arrowSrc={content.ctaArrowSrc}
              variant="white"
            />
          ) : null}
        </div>
      </Container>
    </section>
  );
}