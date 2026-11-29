"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Autoplay, A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import type { HomeTestimonials } from "@/types/content/home";

type TestimonialsSliderProps = {
  content: Pick<
    HomeTestimonials,
  "items" | "ratingImageSrc" | "locationLabel"
  >;
};

export function TestimonialsSlider({ content }: TestimonialsSliderProps) {
  const { items, ratingImageSrc, locationLabel } = content;
  const paginationRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const bindPagination = useCallback((instance: SwiperType) => {
    const el = paginationRef.current;
    if (!el) return;
    instance.params.pagination = {
      el,
      clickable: true,
      type: "bullets",
    };
    instance.pagination.destroy();
    instance.pagination.init();
    instance.pagination.render();
    instance.pagination.update();
  }, []);

  useEffect(() => {
    if (!swiper) return;
    bindPagination(swiper);
  }, [swiper, bindPagination]);

  const canLoop = items.length > 1 && !reduceMotion;

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="testimonials-slider-stage min-w-0">
      <Swiper
        modules={[Autoplay, Pagination, A11y]}
        className="swiper-what-our-clients-say p-1 lg:p-4"
        spaceBetween={30}
        loop={canLoop}
        autoplay={
          reduceMotion || !canLoop
            ? false
            : {
                delay: 2500,
                disableOnInteraction: false,
              }
        }
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 1 },
          992: { slidesPerView: 2 },
          1400: { slidesPerView: 3 },
        }}
        onSwiper={setSwiper}
        a11y={{ enabled: true }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id} className="clients-say-slide !h-auto">
            <div className="clients-say-card card flex h-full flex-col justify-between bg-white p-3 md:p-4">
              <div>
                <div className="flex">
                  <Image
                    src={item.avatarSrc}
                    alt={item.projectName}
                    width={60}
                    height={60}
                    className="me-3 shrink-0"
                  />
                  <div className="self-center">
                    <h3 className="text-title-6 mb-1 font-semibold">
                      {item.projectName}
                    </h3>
                    <div className="mt-0 flex">
                      <Image
                        src={ratingImageSrc}
                        alt=""
                        width={80}
                        height={20}
                        className="me-2"
                        aria-hidden
                      />
                      <span className="rating-txt self-center text-sm">
                        {item.ratingLabel}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="qoute-txt text-desc relative my-4 md:my-5">
                  {item.quote}
                </p>
              </div>
              <div className="grid grid-cols-12 gap-0">
                <div className="col-span-12 mb-4 md:col-span-6 md:mb-0">
                  <p className="text-desc mb-0 font-semibold">{item.authorName}</p>
                  <span className="font-light">{item.authorRole}</span>
                </div>
                <div className="col-span-12 md:col-span-6">
                  <div className="flex">
                    {item.flagSrc ? (
                      <Image
                        src={item.flagSrc}
                        alt=""
                        width={20}
                        height={20}
                        className="me-1 self-center"
                        aria-hidden
                      />
                    ) : null}
                    <span className="text-desc font-semibold">{item.location}</span>
                  </div>
                  <span className="font-light">{locationLabel}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="mt-5 flex flex-wrap justify-center gap-1">
        <div
          ref={paginationRef}
          className="ref-dash-pagination"
          aria-label="Testimonials carousel pagination"
        />
      </div>
    </div>
  );
}