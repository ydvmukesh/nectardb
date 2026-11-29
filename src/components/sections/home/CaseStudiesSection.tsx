import { Container } from "@/components/ui/Container";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import type { HomeCaseStudies } from "@/types/content/home";
import { CaseStudiesSlider } from "./CaseStudiesSlider";

type CaseStudiesSectionProps = {
  content: HomeCaseStudies;
};

/** Reference: `<!--case-study-->` — `.case-study.overflow-hidden.p-b-80` > `.container` */
export function CaseStudiesSection({ content }: CaseStudiesSectionProps) {
  if (!content.heading && content.items.length === 0) {
    return null;
  }

  return (
    <section
      className="case-study w-full min-w-0 overflow-x-clip p-b-80"
      aria-labelledby="case-study-heading"
    >
      <Container className="min-w-0">
        <div className="grid grid-cols-12 items-center justify-between gap-0">
          <div className="col-span-12 self-center xl:col-span-5">
            <h2
              id="case-study-heading"
              className="text-title-4 mb-0 font-semibold capitalize"
            >
              {content.heading}
            </h2>
            <span className="bottom-line-big my-3" aria-hidden />
          </div>
          <div className="cs-content-det col-span-12 self-center xl:col-span-5">
            <p className="text-desc mb-4">{content.body}</p>
            {content.cta ? (
              <ArrowPillCta
                label={content.cta.label}
                href={content.cta.href}
                arrowSrc={content.ctaArrowSrc}
                variant="dark"
              />
            ) : null}
          </div>
        </div>
        <CaseStudiesSlider
          content={{
            items: content.items,
            prevArrowSrc: content.prevArrowSrc,
            nextArrowSrc: content.nextArrowSrc,
            nextCtaLabel: content.nextCtaLabel,
          }}
        />
      </Container>
    </section>
  );
}