"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Autoplay, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import type { HomeClientLogos } from "@/types/content/home";

type ClientLogosSliderProps = {
  content: HomeClientLogos;
};

export function ClientLogosSlider({ content }: ClientLogosSliderProps) {
  const { items, slider } = content;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canLoop = slider.loop && items.length > 1;

  return (
    <Swiper
      modules={[Autoplay, A11y]}
      loop={canLoop}
      spaceBetween={slider.spaceBetween}
      slidesPerView={slider.slidesPerView.default}
      autoplay={
        reduceMotion || !canLoop
          ? false
          : {
              delay: slider.autoplayDelayMs,
              disableOnInteraction: false,
            }
      }
      breakpoints={{
        640: { slidesPerView: slider.slidesPerView.sm },
        768: { slidesPerView: slider.slidesPerView.md },
        1024: { slidesPerView: slider.slidesPerView.lg },
        1900: { slidesPerView: slider.slidesPerView.xl },
      }}
      className="client-logos-swiper"
      a11y={{ enabled: true }}
    >
      {items.map((logo) => (
        <SwiperSlide key={logo.id} className="flex items-center justify-center px-2 py-2">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width ?? 160}
            height={logo.height ?? 80}
            className="mx-auto h-auto max-h-16 w-auto max-w-60 object-contain sm:max-h-[4.5rem] sm:max-w-64"
            sizes="(max-width: 640px) 45vw, 16rem"
            loading="lazy"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}