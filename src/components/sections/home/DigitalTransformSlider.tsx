"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import type { HomeDigitalTransform } from "@/types/content/home";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";

type DigitalTransformSliderProps = {
  content: Pick<
    HomeDigitalTransform,
    "slides" | "prevArrowSrc" | "nextArrowSrc" | "nextCtaLabel"
  >;
};

export function DigitalTransformSlider({ content }: DigitalTransformSliderProps) {
  const { slides, prevArrowSrc, nextArrowSrc, nextCtaLabel } = content;
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const regionId = useId();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canLoop = slides.length > 1 && !reduceMotion;

  const goTo = (index: number) => {
    if (!swiper) return;
    if (canLoop) {
      swiper.slideToLoop(index);
    } else {
      swiper.slideTo(index);
    }
  };

  return (
    <div className="min-w-0" aria-labelledby={regionId}>
      <h2 id={regionId} className="sr-only">
        Core values carousel
      </h2>
      <Swiper
        modules={[A11y]}
        className="edt-swiper swiper-digital-transform"
        spaceBetween={24}
        loop={canLoop}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 2 },
          1300: { slidesPerView: 3 },
        }}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        a11y={{ enabled: true }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="!h-auto">
            <div className="card flex h-full flex-col justify-between">
              <div className="content-box relative">
                <Image
                  src={slide.image.src}
                  alt={slide.image.alt}
                  width={slide.image.width ?? 326}
                  height={slide.image.height ?? 216}
                  className="banner-img h-auto w-full"
                  sizes="(max-width: 768px) 90vw, 326px"
                />
                <h3 className="text-title-6 relative my-4 font-normal text-[#191919]">
                  {slide.title}
                </h3>
                <span className="bottom-line" aria-hidden />
                <p className="text-desc mb-0 text-ink">{slide.body}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-3 flex w-full justify-between md:mt-5">
        <div className="inline-flex items-center">
          <button
            type="button"
            className="edt-swiper-button-prev me-4 inline-flex cursor-pointer self-center border-0 bg-transparent p-0"
            aria-label="Previous slide"
            onClick={() => swiper?.slidePrev()}
          >
            <Image
              src={prevArrowSrc}
              alt=""
              width={40}
              height={16}
              className="h-auto w-auto"
            />
          </button>
          <ArrowPillCta
            as="button"
            onClick={() => swiper?.slideNext()}
            label={nextCtaLabel}
            href=""
            arrowSrc={nextArrowSrc}
            className="edt-swiper-button-next capitalize"
          />
        </div>
        <div
          className="edt-swiper-pagination hidden self-center md:inline-flex"
          role="tablist"
          aria-label="Slide pages"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to slide ${index + 1}`}
              className={[
                "edt-swiper-bullet mx-1 h-2.5 w-2.5 rounded-full border-0 p-0",
                index === activeIndex ? "bg-ink" : "bg-ink/25",
              ].join(" ")}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}