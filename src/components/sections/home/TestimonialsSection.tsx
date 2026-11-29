import { Container } from "@/components/ui/Container";
import type { HomeTestimonials } from "@/types/content/home";
import { TestimonialsSlider } from "./TestimonialsSlider";

type TestimonialsSectionProps = {
  content: HomeTestimonials;
};

/** Reference: `<!--What Our Clients Say-->` — `.clients-say-sect` inside `.p-b-80` */
export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  if (!content.heading && content.items.length === 0) {
    return null;
  }

  return (
    <section
      className="clients-say-section w-full min-w-0 overflow-x-visible p-b-80"
      aria-labelledby="clients-say-heading"
    >
      <div className="clients-say-sect">
        <Container className="min-w-0">
          <div className="grid grid-cols-12 justify-center gap-0">
            <div className="col-span-12 text-center lg:col-span-10 lg:col-start-2">
              <h2
                id="clients-say-heading"
                className="text-title-4 mb-0 font-semibold"
              >
                {content.heading}
              </h2>
              <span className="bottom-line-big my-3" aria-hidden />
              <p className="text-desc col-span-12 mx-auto mb-0 max-w-3xl lg:col-span-9">
                {content.body}
              </p>
            </div>
            <div className="col-span-12 mt-4 md:col-span-12">
              <TestimonialsSlider
                content={{
                  items: content.items,
                  ratingImageSrc: content.ratingImageSrc,
                  locationLabel: content.locationLabel,
                }}
              />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}