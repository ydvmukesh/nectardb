"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import type { HomeBlogPosts } from "@/types/content/home";

type BlogPostsSliderProps = {
  items: HomeBlogPosts["items"];
};

export function BlogPostsSlider({ items }: BlogPostsSliderProps) {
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
              className="blog-post-link flex h-full flex-col text-inherit no-underline"
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width ?? 376}
                height={item.image.height ?? 188}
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
                      {item.publishedAt ? (
                        <small className="text-sm font-medium uppercase text-ink-muted">
                          {item.publishedAt}
                        </small>
                      ) : null}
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
                  {item.readTime || item.views ? (
                    <div className="mt-4 flex justify-between pt-2">
                      {item.readTime ? (
                        <small className="self-center text-ink-muted">
                          {item.readTime}
                        </small>
                      ) : (
                        <span />
                      )}
                      {item.views ? (
                        <small className="self-center text-ink-muted">
                          {item.views}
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