import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import type { HomePodcasts } from "@/types/content/home";
import { PodcastsGrid } from "./PodcastsGrid";

type PodcastsSectionProps = {
  content: HomePodcasts;
};

/** Reference: `<!--Our Latest Podcast-->` — `.p-tb-80.our-latest-podcast` */
export function PodcastsSection({ content }: PodcastsSectionProps) {
  if (!content.heading && content.items.length === 0) {
    return null;
  }

  return (
    <section
      className="our-latest-podcast relative w-full min-w-0 overflow-x-clip bg-surface p-tb-80"
      style={
        {
          "--podcast-bg-image": `url(${content.backgroundSrc})`,
        } as CSSProperties
      }
      aria-labelledby="podcasts-heading"
    >
      <Container className="relative z-10 min-w-0">
        <div className="grid grid-cols-12 items-start justify-center gap-0 xl:items-center">
          <div className="col-span-12 sm:col-span-10 md:col-span-12 xl:col-span-4 xl:self-start">
            <div className="mx-0 mb-4 px-0">
              <h2
                id="podcasts-heading"
                className="text-title-4 mb-0 font-semibold"
              >
                {content.heading}
              </h2>
              <span className="bottom-line-big my-3" aria-hidden />
              <p className="text-desc desc-cust mb-4 max-w-md pb-2 md:max-w-none">
                {content.body}
              </p>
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
          <div className="col-span-12 md:col-span-12 lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-auto 2xl:col-span-7">
            <div className="mx-0 2xl:mx-4">
              <PodcastsGrid
                items={content.items}
                playBtnSrc={content.playBtnSrc}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}