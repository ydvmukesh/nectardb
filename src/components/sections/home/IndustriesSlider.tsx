"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Autoplay, A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "@/components/ui/Container";
import type { HomeIndustries } from "@/types/content/home";

type IndustriesSliderProps = {
  slides: HomeIndustries["slides"];
};

function SlideTitle({ title }: { title: string }) {
  const lines = title.split("\n");
  return (
    <h3 className="text-title-5 mb-0 font-normal text-white">
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </h3>
  );
}

export function IndustriesSlider({ slides }: IndustriesSliderProps) {
  const paginationRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canLoop = slides.length > 1 && !reduceMotion;

  const bindPagination = (swiper: SwiperType) => {
    const el = paginationRef.current;
    if (!el) return;
    const pagination = swiper.params.pagination;
    if (typeof pagination === "boolean" || pagination == null) return;
    pagination.el = el;
    pagination.clickable = true;
    swiper.pagination.destroy();
    swiper.pagination.init();
    swiper.pagination.render();
    swiper.pagination.update();
  };

  if (slides.length === 0) {
    return null;
  }

  return (
    <div className="industries-slider-stage relative min-w-0">
      <Swiper
        modules={[Autoplay, Pagination, A11y]}
        className="swiper-industries-we-serve mx-auto w-full min-w-0"
        spaceBetween={20}
        loop={canLoop}
        autoplay={
          reduceMotion || !canLoop
            ? false
            : { delay: 3000, disableOnInteraction: false }
        }
        breakpoints={{
          320: { slidesPerView: 1 },
          500: { slidesPerView: 2 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
        pagination={{ clickable: true }}
        onBeforeInit={bindPagination}
        onSwiper={bindPagination}
        a11y={{ enabled: true }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="!h-auto">
            <div className="content-box relative overflow-hidden">
              <div className="content-inner absolute start-0 top-0 z-[1] flex max-w-full flex-col">
                <Link href={slide.href} className="text-white no-underline">
                  <SlideTitle title={slide.title} />
                </Link>
                <span
                  className="industries-slide-line bottom-line inline-flex"
                  aria-hidden
                />
                <p className="text-desc mb-0 text-white">{slide.body}</p>
              </div>
              <Image
                src={slide.image.src}
                alt={slide.image.alt}
                width={slide.image.width ?? 461}
                height={slide.image.height ?? 697}
                className="img-fluid block h-auto w-full"
                sizes="(max-width: 500px) 90vw, (max-width: 1200px) 45vw, 461px"
                loading="lazy"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <Container className="min-w-0">
        <div className="mt-4 flex justify-center">
          <div
            ref={paginationRef}
            className="industries-pag ref-dash-pagination"
            aria-label="Industries carousel pagination"
          />
        </div>
      </Container>
    </div>
  );
}