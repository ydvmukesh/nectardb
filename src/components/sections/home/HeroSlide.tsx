import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type {
  ContentImage,
  HeroSlide as HeroSlideContent,
} from "@/types/content/home";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import { HeroPartners } from "./HeroPartners";

const accentByTheme: Record<HeroSlideContent["theme"], string> = {
  metaverse: "text-[#ce6fbb]",
  "mobile-app": "text-[#00c9ff]",
  web: "text-[#ff7676]",
  blockchain: "text-[#faa036]",
  ai: "text-ink",
};

type HeroSlideProps = {
  slide: HeroSlideContent;
  imagePriority?: boolean;
  partnersLabel: string;
  partners: ContentImage[];
};

export function HeroSlide({
  slide,
  imagePriority = false,
  partnersLabel,
  partners,
}: HeroSlideProps) {
  const accent = accentByTheme[slide.theme];

  return (
    <div
      className="hero-slide-shell relative min-h-[100svh] overflow-hidden"
      data-theme={slide.theme}
    >
      <Container padding="header" className="relative z-[1]">
        <div className="grid min-h-[100svh] gap-8 pt-20 md:grid-cols-2">
          <div className="flex min-h-[calc(100svh-5rem)] flex-col justify-center pb-3 pt-8 text-left 2xl:pb-4">
            <h2 className="leading-[0.9]">
              <span
                className={[
                  "block w-full text-4xl font-semibold capitalize sm:text-5xl xl:text-6xl",
                  accent,
                ].join(" ")}
              >
                {slide.titleAccent}
              </span>
              <span className="mt-1 block text-title-6 font-normal">
                {slide.titleSuffix}
              </span>
            </h2>
            <p className="my-4 flex max-w-xl items-center py-2 font-medium xl:my-4">
              <span className="text-title-4 font-semibold text-accent">#1</span>
              <span
                className="mx-5 hidden h-8 w-px shrink-0 bg-[#ccc] sm:block"
                aria-hidden
              />
              <span className="max-w-[18.75rem] text-desc font-normal text-ink">
                {slide.rankLine.before}
                <span className="font-semibold text-accent">
                  {slide.rankLine.emphasis}
                </span>
                {slide.rankLine.after}
              </span>
            </p>
            <ArrowPillCta
              label={slide.cta.label}
              href={slide.cta.href}
              arrowSrc="/assets/img/arrow.svg"
              variant="dark"
            />
            <HeroPartners
              label={partnersLabel}
              partners={partners}
              className="mt-6 max-w-md md:mt-14"
            />
          </div>
          <div className="self-center pb-8 text-center md:pb-0">
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              width={slide.image.width ?? 560}
              height={slide.image.height ?? 600}
              className="mx-auto h-auto w-full max-w-lg object-contain"
              priority={imagePriority}
              loading={imagePriority ? undefined : "lazy"}
              sizes="(max-width: 768px) 90vw, 45vw"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}