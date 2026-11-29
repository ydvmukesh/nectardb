"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import type { HomeHero } from "@/types/content/home";
import { useSetHeaderTonePhase } from "@/components/layout/HeaderToneContext";
import { HeroSlider } from "./HeroSlider";
import { HeroVideoIntro } from "./HeroVideoIntro";

type HeroSectionProps = {
  hero: HomeHero;
};

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroSection({ hero }: HeroSectionProps) {
  const setPhase = useSetHeaderTonePhase();
  /** Always `false` on SSR + first client paint so markup matches before effects run. */
  const [sliderVisible, setSliderVisible] = useState(false);

  useLayoutEffect(() => {
    setPhase?.(sliderVisible ? "slider" : "video");
    return () => setPhase?.(null);
  }, [setPhase, sliderVisible]);

  useEffect(() => {
    const delay = prefersReducedMotion() ? 0 : hero.videoPhaseDurationMs;
    const id = window.setTimeout(() => setSliderVisible(true), delay);
    return () => window.clearTimeout(id);
  }, [hero.videoPhaseDurationMs]);

  return (
    <section
      className="hero-section relative -mt-28 min-h-[100svh] overflow-x-clip bg-[#191919] pt-28 xl:-mt-32 xl:pt-32"
      aria-label="Hero"
    >
      <HeroVideoIntro hero={hero} show={!sliderVisible} />
      <HeroSlider
        slides={hero.slides}
        slider={hero.slider}
        partnersLabel={hero.partnersLabel}
        partners={hero.partners}
        show={sliderVisible}
      />
    </section>
  );
}