import type { Swiper as SwiperType } from "swiper";
import type { PaginationOptions } from "swiper/types";

const PFX = "swiper-pagination";

/** Swiper 14 default pagination classes — keep in sync with pagination.mjs. */
export function externalPaginationParams(el: HTMLElement): PaginationOptions {
  return {
    el,
    clickable: true,
    hideOnClick: false,
    type: "bullets",
    dynamicBullets: false,
    dynamicMainBullets: 1,
    bulletElement: "span",
    bulletClass: `${PFX}-bullet`,
    bulletActiveClass: `${PFX}-bullet-active`,
    modifierClass: `${PFX}-`,
    currentClass: `${PFX}-current`,
    totalClass: `${PFX}-total`,
    hiddenClass: `${PFX}-hidden`,
    progressbarFillClass: `${PFX}-progressbar-fill`,
    progressbarOppositeClass: `${PFX}-progressbar-opposite`,
    clickableClass: `${PFX}-clickable`,
    lockClass: `${PFX}-lock`,
    horizontalClass: `${PFX}-horizontal`,
    verticalClass: `${PFX}-vertical`,
    paginationDisabledClass: `${PFX}-disabled`,
  };
}

type PaginationModule = SwiperType["pagination"] & {
  initialized?: boolean;
};

/** Wire Swiper pagination to an external element (see globals `.ref-dash-pagination`). */
export function bindSwiperExternalPagination(
  swiper: SwiperType,
  el: HTMLElement | null,
): void {
  if (!el) {
    return;
  }

  const pag = swiper.pagination as PaginationModule | undefined;
  if (!pag) {
    return;
  }

  if (pag.el === el && pag.bullets && pag.bullets.length > 0) {
    pag.update();
    return;
  }

  swiper.params.pagination = externalPaginationParams(el);

  if (pag.initialized) {
    try {
      pag.destroy();
    } catch {
      /* half-init instance */
    }
  }

  pag.init();
  pag.render();
  pag.update();
}