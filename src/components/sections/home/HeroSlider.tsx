"use client";

import { useCallback, useEffect, useState } from "react";
import { Autoplay, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import type { HeroSlide as HeroSlideContent, HomeHero } from "@/types/content/home";
import { HeroSlide } from "./HeroSlide";
import { HeroSliderControls } from "./HeroSliderControls";

type HeroSliderProps = {
  slides: HeroSlideContent[];
  slider: HomeHero["slider"];
  partnersLabel: string;
  partners: HomeHero["partners"];
  show: boolean;
};

export function HeroSlider({
  slides,
  slider,
  partnersLabel,
  partners,
  show,
}: HeroSliderProps) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const toggleAutoplay = useCallback(() => {
    if (!swiper?.autoplay) {
      return;
    }
    if (autoplayPaused) {
      swiper.autoplay.start();
      setAutoplayPaused(false);
    } else {
      swiper.autoplay.stop();
      setAutoplayPaused(true);
    }
  }, [autoplayPaused, swiper]);

  if (!show) {
    return null;
  }

  return (
    <div className="hero-slider-phase relative bg-surface">
      <Swiper
        modules={[Autoplay, A11y]}
        loop={slider.loop}
        autoplay={
          reduceMotion || autoplayPaused
            ? false
            : { delay: slider.autoplayDelayMs, disableOnInteraction: false }
        }
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        className="hero-swiper"
        a11y={{
          enabled: true,
          prevSlideMessage: "Previous hero slide",
          nextSlideMessage: "Next hero slide",
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <HeroSlide
              slide={slide}
              imagePriority={index === 0}
              partnersLabel={partnersLabel}
              partners={partners}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <HeroSliderControls
        activeIndex={activeIndex}
        total={slides.length}
        swiper={swiper}
        autoplayPaused={autoplayPaused}
        onToggleAutoplay={toggleAutoplay}
      />
    </div>
  );
}