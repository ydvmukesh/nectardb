import { Container } from "@/components/ui/Container";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import type { HomeIndustries } from "@/types/content/home";
import { IndustriesSlider } from "./IndustriesSlider";

type IndustriesSectionProps = {
  content: HomeIndustries;
};

/** Reference: industries intro in `.container`; swiper in sibling `.p-b-80` (full width). */
export function IndustriesSection({ content }: IndustriesSectionProps) {
  if (!content.heading && content.slides.length === 0) {
    return null;
  }

  return (
    <section
      className="industries-we-serve w-full min-w-0 overflow-x-clip"
      aria-labelledby="industries-we-serve-heading"
    >
      <div className="pt-ref-80 pb-5">
        <Container className="min-w-0">
          <div className="grid grid-cols-12 justify-center gap-0">
            <div className="col-span-12 xl:col-span-7 xl:col-start-4 2xl:col-span-7 2xl:col-start-4">
              <h2
                id="industries-we-serve-heading"
                className="text-title-4 mb-0 font-semibold"
              >
                {content.heading}
              </h2>
              <span className="bottom-line-big my-3" aria-hidden />
              <p className="text-desc mb-4 pb-0 md:mb-4">{content.body}</p>
              {content.cta ? (
                <div className="flex justify-between">
                  <ArrowPillCta
                    label={content.cta.label}
                    href={content.cta.href}
                    arrowSrc={content.ctaArrowSrc}
                    variant="dark"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </div>
      <div className="p-b-80 relative min-w-0">
        <IndustriesSlider slides={content.slides} />
      </div>
    </section>
  );
}