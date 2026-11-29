"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import type { HomeResearchPosts } from "@/types/content/home";

type ResearchPostsSliderProps = {
  items: HomeResearchPosts["items"];
};

/** Reference: `.research .swiper-blogs-list` — same breakpoints as blog carousel */
export function ResearchPostsSlider({ items }: ResearchPostsSliderProps) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canLoop = items.length > 1 && !reduceMotion;

  if (items.length === 0) {
    return null;
  }

  return (
    <Swiper
      modules={[A11y]}
      className="swiper-blogs-list min-w-0 py-2 xl:py-5"
      spaceBetween={0}
      loop={canLoop}
      breakpoints={{
        320: { slidesPerView: 1, spaceBetween: 0 },
        640: { slidesPerView: 1, spaceBetween: 0 },
        768: { slidesPerView: 2, spaceBetween: 0 },
        992: { slidesPerView: 3, spaceBetween: 20 },
        1200: { slidesPerView: 2, spaceBetween: 20 },
        1400: { slidesPerView: 3, spaceBetween: 0 },
        1600: { slidesPerView: 3, spaceBetween: 0 },
      }}
      a11y={{ enabled: true }}
    >
      {items.map((item) => (
        <SwiperSlide key={item.id} className="!h-auto">
          <div className="h-full px-3 sm:px-0 xl:px-2">
            <Link
              href={item.href}
              className="flex h-full flex-col text-inherit no-underline"
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width ?? 376}
                height={item.image.height ?? 526}
                className="img-fluid block h-auto w-full"
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 376px"
                loading="lazy"
              />
              <div className="blog-post-card card flex h-full flex-col bg-white">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-4 flex justify-between gap-2">
                      {item.category ? (
                        <small className="text-accent text-sm font-medium uppercase">
                          {item.category}
                        </small>
                      ) : (
                        <span />
                      )}
                    </div>
                    <h3 className="text-title-6 font-semibold text-ink">
                      {item.title}
                    </h3>
                    <span className="bottom-line-big my-3" aria-hidden />
                    {item.excerpt ? (
                      <p className="text-desc mb-0 line-clamp-3">
                        {item.excerpt}
                      </p>
                    ) : null}
                  </div>
                  {item.author || item.readTime ? (
                    <div className="mt-4 flex justify-between pt-2">
                      {item.author ? (
                        <small className="mb-1 self-center font-semibold text-ink md:mb-0">
                          {item.author}
                        </small>
                      ) : (
                        <span />
                      )}
                      {item.readTime ? (
                        <small className="self-center text-ink-muted">
                          {item.readTime}
                        </small>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </Link>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}