"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { bindSwiperExternalPagination } from "./bind-external-pagination";

/** Callback ref + effect to bind external dash pagination after Swiper and DOM mount. */
export function useExternalSwiperPagination(swiper: SwiperType | null) {
  const paginationRef = useRef<HTMLDivElement | null>(null);

  const setPaginationRef = useCallback(
    (node: HTMLDivElement | null) => {
      paginationRef.current = node;
      if (swiper && node) {
        bindSwiperExternalPagination(swiper, node);
      }
    },
    [swiper],
  );

  useEffect(() => {
    if (!swiper || !paginationRef.current) return;
    bindSwiperExternalPagination(swiper, paginationRef.current);
  }, [swiper]);

  return setPaginationRef;
}

/** Class names for an external pagination container (horizontal carousels). */
export const EXTERNAL_PAGINATION_CLASS =
  "swiper-pagination swiper-pagination-horizontal ref-dash-pagination";