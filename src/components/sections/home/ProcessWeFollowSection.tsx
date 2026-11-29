import { Container } from "@/components/ui/Container";
import type { HomeProcess } from "@/types/content/home";
import { ProcessWeFollowSlider } from "./ProcessWeFollowSlider";

type ProcessWeFollowSectionProps = {
  content: HomeProcess;
};

/** Reference: `<!--Process We Follow-->` — `.container.p-tb-80.process-we-follow` */
export function ProcessWeFollowSection({
  content,
}: ProcessWeFollowSectionProps) {
  if (!content.heading && content.steps.length === 0) {
    return null;
  }

  return (
    <section
      className="w-full min-w-0 overflow-x-clip"
      aria-labelledby="process-we-follow-heading"
    >
      <Container className="process-we-follow p-tb-80 min-w-0">
        <div className="grid grid-cols-12 gap-0">
          <div className="col-span-12 mb-3 lg:col-span-9 lg:mb-5 xl:col-span-9">
            <h2
              id="process-we-follow-heading"
              className="text-title-4 font-semibold"
            >
              {content.heading}
            </h2>
            <span className="bottom-line-big my-3" aria-hidden />
            <p className="text-desc mb-0">{content.body}</p>
          </div>
          <div className="col-span-12">
            <div className="process-we-follow-stage relative">
              <ProcessWeFollowSlider
                content={{
                  steps: content.steps,
                  prevArrowSrc: content.prevArrowSrc,
                  nextArrowSrc: content.nextArrowSrc,
                }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}