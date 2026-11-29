"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import type { HomeCaseStudies } from "@/types/content/home";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";

type CaseStudiesSliderProps = {
  content: Pick<
    HomeCaseStudies,
    "items" | "prevArrowSrc" | "nextArrowSrc" | "nextCtaLabel"
  >;
};

function SlideTitle({ title }: { title: string }) {
  const lines = title.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </>
  );
}

export function CaseStudiesSlider({ content }: CaseStudiesSliderProps) {
  const { items, prevArrowSrc, nextArrowSrc, nextCtaLabel } = content;
  const paginationRef = useRef<HTMLDivElement>(null);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const canLoop = items.length > 1;

  const bindPagination = (instance: SwiperType) => {
    const el = paginationRef.current;
    if (!el) return;
    const pagination = instance.params.pagination;
    if (typeof pagination === "boolean" || pagination == null) return;
    pagination.el = el;
    pagination.clickable = true;
    instance.pagination.destroy();
    instance.pagination.init();
    instance.pagination.render();
    instance.pagination.update();
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="case-study-slider-stage min-w-0">
      <Swiper
        modules={[Pagination, A11y]}
        className="swiper-case-study"
        slidesPerView="auto"
        spaceBetween={24}
        loop={canLoop}
        onSwiper={(instance) => {
          setSwiper(instance);
          bindPagination(instance);
        }}
        onBeforeInit={bindPagination}
        a11y={{ enabled: true }}
      >
        {items.map((item) => {
          const copyLight = item.textVariant === "light";
          return (
            <SwiperSlide key={item.id} className="!w-auto !h-auto">
              <Link href={item.href} className="block text-inherit no-underline">
                <div className="content-box relative overflow-hidden">
                  <div className="content-inner absolute z-[1] flex max-w-[90%] flex-col sm:max-w-md lg:max-w-lg xl:max-w-sm">
                    <Image
                      src={item.logo.src}
                      alt={item.logo.alt}
                      width={item.logo.width ?? 70}
                      height={item.logo.height ?? 70}
                      className="rounded-full"
                    />
                    <h3
                      className={[
                        "text-title-4 mb-0 mt-0 font-semibold capitalize",
                        copyLight ? "text-white" : "text-ink",
                      ].join(" ")}
                    >
                      <SlideTitle title={item.title} />
                    </h3>
                    <p
                      className={[
                        "text-desc mb-0 max-w-prose",
                        copyLight ? "text-white" : "text-ink",
                      ].join(" ")}
                    >
                      {item.body}
                    </p>
                  </div>
                  <div className="tech-icons absolute z-[1] flex items-center justify-between">
                    <span className="align-self-center shrink-0">Technologies</span>
                    <ul className="m-0 flex list-none ps-0">
                      {item.technologies.map((tech) => (
                        <li key={tech.id}>
                          <Image
                            src={tech.src}
                            alt={tech.alt}
                            width={tech.width ?? 30}
                            height={tech.height ?? 30}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <picture className="block leading-none">
                    <source
                      media="(min-width: 768px)"
                      srcSet={item.image.src}
                    />
                    <source
                      media="(min-width: 320px)"
                      srcSet={item.imageMobile.src}
                    />
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width ?? 1329}
                      height={item.image.height ?? 750}
                      className="img-fluid block h-auto w-auto max-w-none"
                      loading="lazy"
                    />
                  </picture>
                </div>
              </Link>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="mt-3 flex w-full items-center justify-between md:mt-5">
        <div
          ref={paginationRef}
          className="case-study-pag ref-dash-pagination inline-flex self-center"
          aria-label="Case studies carousel pagination"
        />
        <div className="me-5 inline-flex shrink-0">
          <button
            type="button"
            className="case-study-swiper-button-prev me-4 inline-flex cursor-pointer self-center border-0 bg-transparent p-0"
            aria-label="Previous case study"
            onClick={() => swiper?.slidePrev()}
          >
            <Image
              src={prevArrowSrc}
              alt=""
              width={40}
              height={40}
              className="h-auto w-auto"
            />
          </button>
          <ArrowPillCta
            as="button"
            onClick={() => swiper?.slideNext()}
            label={nextCtaLabel}
            href=""
            arrowSrc={nextArrowSrc}
            className="case-study-swiper-button-next capitalize"
          />
        </div>
      </div>
    </div>
  );
}