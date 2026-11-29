"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import type { HomeProcess } from "@/types/content/home";

type ProcessWeFollowSliderProps = {
  content: Pick<HomeProcess, "steps" | "prevArrowSrc" | "nextArrowSrc">;
};

export function ProcessWeFollowSlider({ content }: ProcessWeFollowSliderProps) {
  const { steps, prevArrowSrc, nextArrowSrc } = content;
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canLoop = steps.length > 1 && !reduceMotion;

  return (
    <div className="relative">
      <Swiper
        modules={[A11y]}
        className="swiper-process-we-follow"
        slidesPerView={1}
        spaceBetween={0}
        watchSlidesProgress
        loop={canLoop}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2, spaceBetween: 0 },
          1024: { slidesPerView: 3, spaceBetween: 0 },
        }}
        onSwiper={setSwiper}
        a11y={{ enabled: true }}
      >
        {steps.map((step) => (
          <SwiperSlide
            key={step.id}
            className={step.themeClass}
            style={
              {
                "--process-slide-bg": `url(${step.slideBackgroundSrc})`,
              } as CSSProperties
            }
          >
            <div className="card flex h-full">
              <div className="self-center">
                <span className="process-step-num text-title-6 font-semibold">
                  {step.number}
                </span>
                <h3 className="text-title-5 mb-0 mt-3 font-semibold">
                  {step.title}
                </h3>
                <span className="process-step-line bottom-line" aria-hidden />
                <p className="text-desc mb-0">{step.body}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="process-we-follow-nav-box pointer-events-none flex w-full items-center justify-between">
        <button
          type="button"
          className="proc-swiper-button-prev pointer-events-auto cursor-pointer border-0 bg-transparent p-0"
          aria-label="Previous process step"
          onClick={() => swiper?.slidePrev()}
        >
          <Image
            src={prevArrowSrc}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
        </button>
        <button
          type="button"
          className="proc-swiper-button-next pointer-events-auto cursor-pointer border-0 bg-transparent p-0"
          aria-label="Next process step"
          onClick={() => swiper?.slideNext()}
        >
          <Image
            src={nextArrowSrc}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
        </button>
      </div>
    </div>
  );
}