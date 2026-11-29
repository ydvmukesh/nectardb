import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { HomeHero } from "@/types/content/home";
import { HeroCta } from "./HeroCta";
import { HeroPartners } from "./HeroPartners";
import { HeroRotatingCategories } from "./HeroRotatingCategories";

type HeroVideoIntroProps = {
  hero: HomeHero;
  show: boolean;
};

/** Reference: `row h-100vh` — copy col `p-t-80 mt-5` xl-6; partners row `mt-4 mb-5` xl-5/xxl-4. */
export function HeroVideoIntro({ hero, show }: HeroVideoIntroProps) {
  if (!show) {
    return null;
  }

  return (
    <div className="hero-video-phase relative z-[1] min-h-[100svh] overflow-hidden">
      <HeroVideoBackground
        poster={hero.video.poster}
        mp4={hero.video.mp4}
        webm={hero.video.webm}
      />
      <Container
        padding="header"
        className="relative z-[1] flex min-h-[100svh] flex-col pl-4 xl:px-3"
      >
        <div className="flex flex-1 flex-col justify-center pt-20">
          <div className="mt-5 w-full text-left xl:max-w-1/2">
            <h1 className="text-balance mb-0 pt-3 text-[2.375rem] font-semibold capitalize leading-tight text-white min-[768px]:text-5xl min-[1200px]:max-[1399px]:text-[2.625rem] min-[1400px]:text-[3.5rem]">
              {hero.headline}
            </h1>
            <p className="my-3 flex max-w-xl font-medium text-white min-[1400px]:mb-12 min-[1400px]:max-w-[75%]">
              <span className="shrink-0 self-center text-[2.375rem] font-semibold leading-tight min-[768px]:text-5xl min-[1200px]:max-[1399px]:text-[2.625rem] min-[1400px]:text-[3.5rem]">
                #1
              </span>
              <span className="ms-3 flex flex-col self-center">
                <HeroRotatingCategories categories={hero.rotatingCategories} />
                <span className="text-[1.375rem] font-normal leading-normal">
                  {hero.categorySubline}
                </span>
              </span>
            </p>
            <HeroCta
              cta={hero.cta}
              arrowSrc={hero.ctaArrowSrc}
              variant="white"
            />
          </div>
        </div>
        <div className="mb-5 mt-4 w-full text-left min-[1400px]:mt-0 min-[768px]:max-w-2/3 min-[992px]:max-w-1/2 min-[1200px]:max-w-5/12 min-[1400px]:max-w-1/3">
          <HeroPartners
            label={hero.partnersLabel}
            partners={hero.partners}
            lightText
          />
        </div>
      </Container>
    </div>
  );
}

function HeroVideoBackground({
  poster,
  mp4,
  webm,
}: {
  poster: string;
  mp4: string;
  webm: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <Image
        src={poster}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster={poster}
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      <div className="hero-video-overlay absolute inset-0" aria-hidden />
    </div>
  );
}