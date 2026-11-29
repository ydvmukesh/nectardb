"use client";

import type { Swiper as SwiperType } from "swiper";

type HeroSliderControlsProps = {
  activeIndex: number;
  total: number;
  swiper: SwiperType | null;
  autoplayPaused: boolean;
  onToggleAutoplay: () => void;
};

/** Reference hero swiper has autoplay only; controls add SR feedback + pause for a11y. */
export function HeroSliderControls({
  activeIndex,
  total,
  autoplayPaused,
  onToggleAutoplay,
}: HeroSliderControlsProps) {
  return (
    <div className="absolute bottom-6 right-4 z-20 flex items-center gap-3 xl:right-8">
      <p className="sr-only" aria-live="polite">
        Hero slide {activeIndex + 1} of {total}
      </p>
      <button
        type="button"
        onClick={onToggleAutoplay}
        className="rounded-pill border border-border bg-surface/90 px-4 py-2 text-sm font-medium text-ink shadow-card-sm backdrop-blur-sm"
      >
        {autoplayPaused ? "Resume slides" : "Pause slides"}
      </button>
    </div>
  );
}