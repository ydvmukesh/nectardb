import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import type { HomeMediaCoverage } from "@/types/content/home";

type MediaCoverageSectionProps = {
  content: HomeMediaCoverage;
};

/** Reference: `<!--Media Coverage-->` — `.p-tb-80.media-coverage.bg-light` */
export function MediaCoverageSection({ content }: MediaCoverageSectionProps) {
  if (!content.heading && content.logos.length === 0) {
    return null;
  }

  return (
    <section
      className="media-coverage w-full min-w-0 overflow-x-clip bg-surface-muted p-tb-80"
      aria-labelledby="media-coverage-heading"
    >
      <Container className="min-w-0">
        <div className="grid grid-cols-12 items-center justify-center gap-3">
          <div className="col-span-12 mb-4 self-center md:mb-0 lg:col-span-4">
            <h2
              id="media-coverage-heading"
              className="text-title-4 mb-0 font-semibold"
            >
              {content.heading}
            </h2>
            <span className="bottom-line-big my-3" aria-hidden />
            <p className="text-desc col-span-12 mb-0 max-w-md md:col-span-9">
              {content.body}
            </p>
            {content.cta ? (
              <div className="pt-4">
                <ArrowPillCta
                  label={content.cta.label}
                  href={content.cta.href}
                  arrowSrc={content.ctaArrowSrc}
                  variant="dark"
                  className="capitalize"
                />
              </div>
            ) : null}
          </div>
          <div className="col-span-12 lg:col-span-8">
            <div className="grid grid-cols-12 gap-0">
              {content.logos.map((logo) => (
                <div
                  key={logo.id}
                  className="col-span-6 my-3 flex items-center justify-center text-center md:col-span-4 lg:col-span-3"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width ?? 180}
                    height={logo.height ?? 80}
                    className="img-fluid mx-auto h-auto w-full max-w-44 object-contain"
                    sizes="(max-width: 768px) 45vw, 11rem"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}