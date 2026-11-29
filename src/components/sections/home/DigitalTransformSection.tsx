import { Container } from "@/components/ui/Container";
import type { HomeDigitalTransform } from "@/types/content/home";
import { DigitalTransformSlider } from "./DigitalTransformSlider";

type DigitalTransformSectionProps = {
  content: HomeDigitalTransform;
};

/** Reference: `<!--Empowering Digital Transformation-->` — `.container.edt-section` */
export function DigitalTransformSection({
  content,
}: DigitalTransformSectionProps) {
  if (!content.heading && content.slides.length === 0) {
    return null;
  }

  return (
    <section
      className="w-full min-w-0 overflow-x-clip"
      aria-labelledby="digital-transform-heading"
    >
      <Container
        className="edt-section min-w-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${content.backgroundSrc})` }}
      >
        <div className="grid grid-cols-12 gap-0">
          <div className="col-span-12 xl:col-span-4 2xl:col-span-3">
            <h2
              id="digital-transform-heading"
              className="text-title-4 mt-0 font-semibold md:mt-5"
            >
              {content.heading}
            </h2>
            <span className="bottom-line-big my-3" aria-hidden />
            <p className="text-desc mb-0 me-0 text-ink md:me-4">
              {content.body}
            </p>
          </div>
          <div className="col-span-12 xl:col-span-8 2xl:col-span-9">
            <DigitalTransformSlider
              content={{
                slides: content.slides,
                prevArrowSrc: content.prevArrowSrc,
                nextArrowSrc: content.nextArrowSrc,
                nextCtaLabel: content.nextCtaLabel,
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}