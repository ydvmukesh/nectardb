# Validation and regression log

## 2026-11-29 — Phase 24 homepage CTA

| Check | Status | Evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` |
| Content extract | **Pass** | `node scripts/extract-cta.mjs --mirror` |
| Assets | **Pass** | `public/assets/img/cta-img.jpg` |
| Playwright / viewports | **Not run** | Manual QA deferred |

## 2026-11-29 — Phase 23 podcasts

| Check | Status | Evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| TypeScript | **Pass** | `npx tsc --noEmit` |
| Production build | **Pass** | `npm run build` |
| Content extract | **Pass** | `node scripts/extract-podcasts.mjs --mirror` → 2 episodes |
| Assets | **Pass** | `pod-bg.jpg`, play SVG, 2 banners, 2 MP3s |
| Playwright / viewports | **Not run** | Manual QA deferred |

**Notes:** Native `<audio controls>` instead of green-audio-player; play button toggles player and pauses other episodes.

## 2026-11-29 — Phase 22 research

| Check | Status | Evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| TypeScript | **Pass** | `npx tsc --noEmit` |
| Production build | **Pass** | `npm run build` |
| Content extract | **Pass** | `node scripts/extract-research-posts.mjs --mirror` → 5 slides |
| Assets | **Pass** | JPGs under `public/assets/upload/research/thumb/` |
| Playwright / viewports | **Not run** | Manual QA deferred |

**Notes:** Section uses `.research.blog` + top border; reuses blog card padding utilities.

## 2026-11-29 — Phase 21 latest blogs

| Check | Status | Evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| TypeScript | **Pass** | `npx tsc --noEmit` |
| Production build | **Pass** | `npm run build` |
| Content extract | **Pass** | `node scripts/extract-blog-posts.mjs --mirror` → 8 slides |
| Assets | **Pass** | 8 JPGs under `public/assets/upload/blog/` |
| Playwright / viewports | **Not run** | Manual QA deferred |

**Notes:** Intro column `p-tb-80` + border-end; card padding in `reference-parity.css`. No external pagination (matches reference).

## 2026-11-29 — Phase 9 all services

| Check | Status | Evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` |
| Content extract | **Pass** | `node scripts/extract-services-section.mjs` → 8 tabs + links |
| Assets | **Pass** | 19 files under `public/assets/img/services/` |
| Playwright / viewports | **Not run** | Manual QA deferred |

**Notes:** Client boundary only for tab switching (`ServicesTabs`). Panel bg uses single `panelBackgroundSrc` like reference default CSS (not per-tab swap).

## 2026-11-29 — Phase 8 hire dedicated developers

| Check | Status | Evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` |
| Reference boundary | **Verified** | Only `about-counter` card in `reference/index.html` (no separate homepage section; no category grid on page body) |
| Locales mn/bn-BD | **N/A** | English-only per D24 / `AGENTS.md` |
| Multi-viewport / Playwright | **Not run** | Manual pass deferred |
| Hire mega tabs | **Out of scope** | Header `hire-res-menu` only |

**Notes:** Content in `src/data/en/home/hire-developers.json`; CTA uses reference external URL (not invented internal route).

## 2026-11-29 — Phase 7 company overview

| Check | Status | Evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` (after extract script cleanup) |
| Production build | **Pass** | `npm run build` |
| Assets | **Pass** | `public/assets/img/about-us-2.jpg`, `cmmi-ml3-banner.jpg`, 6 SVG icons in `about/` |
| Locales mn/bn-BD | **N/A** | English-only (`routing.locales: ["en"]`) |
| Multi-viewport / Playwright | **Not run** | Manual pass deferred |
| AOS / counter animation | **Omitted** | Reference stats are static; no counter JS in slice |

**Notes:** Hire card split to Phase 8 (`hire-developers.json`). Copy/stats are reference extract — rebrand separately.

## 2026-11-29 — Global fluid REM scaling

Environment: Windows; Tailwind `4.3.3`, Next `16.4.6`.

| Check | Status | Command / evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` |
| Multi-viewport / browser zoom matrix | **Not run** | Manual + Playwright deferred; see D31 / `src/styles/fluid-scale.css` for zoom caveat |

**Notes:** Reference 1320px @ 16px via `100vw/82.5` from `768px`. Mobile `<768px` fixed `16px` root. Tailwind breakpoints pinned to px in `globals.css` `@theme`. Hero/footer arbitrary px converted to rem in touched components.

## 2026-11-28 — Phase 6 client logos

Environment: Windows; `swiper@14.5.0`; English-only (`src/data/en`).

| Check | Status | Command / evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` — `ClientLogosSection` wrapped in `Suspense` for PPR static shell |
| Content extract | **Pass** | `node scripts/extract-client-logos.mjs` — 17 logos, swiper breakpoints from reference L3119 |
| Assets | **Pass** | `public/assets/img/clients/*.png` (16) + `gmr-group.png` |
| Locales en/mn/bn-BD | **N/A** | Project English-only (`routing.locales: ["en"]`) |
| Playwright / multi-viewport | **Not run** | Manual checks deferred |

**Notes:** Swiper config: `loop`, `autoplay` 2000ms, `spaceBetween: 0`, breakpoints 2/2/4/6/7. `prefers-reduced-motion` disables autoplay. No heading in reference strip (logos only).

## 2026-11-28 — Phase 5 hero

Environment: Windows; `next@16.4.6`, `swiper@14.5.0`; English-only.

| Check | Status | Command / evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` — homepage PPR with `HeroSection` client boundary |
| Hero JSON shape | **Pass** | `assertHomePageShape` extended for `hero` + slides |
| Hero assets | **Pass** | Poster, partner PNGs, 5 `main-banner/*`, `hero-sect-video.{mp4,webm}` under `public/assets/img/` |
| Header phase wiring | **Implemented** | `HeaderToneContext` + `Header.tsx` solid bar on slider phase |
| Responsive / browser / Playwright | **Not run** | Manual multi-viewport and console checks deferred |
| Particles.js | **Omitted** | D14 — no particle overlay |

**Known visual gaps:** CTA hover pill width vs reference `.a-btn` animation approximate; no `particles-js`; short header flash before hero mounts (`phase` null → solid until `useLayoutEffect`).

## 2026-11-29 — Swiper external pagination DOMTokenList

| Issue | Root cause | Fix |
|---|---|---|
| `classList.add/remove('')` in `pagination.init()` | `clickable: true` without `clickableClass` in custom bind (Swiper 14.5 `pagination.mjs`) | `externalPaginationParams()` with full defaults incl. `swiper-pagination-clickable`; hook `useExternalSwiperPagination` |

**Checks:** `npm run lint`, `npx tsc --noEmit`, `npm run build` pass. Browser pagers on testimonials/case studies/industries: **not run** this session.

## 2026-11-29 — Hydration console errors (dev)

| Symptom | Root cause | App fix |
|---|---|---|
| `bis_skin_checked="1"` on internal Next.js `<div>` | Browser extension (e.g. Bitdefender / “Browser Security”) mutates DOM before React hydrates | Not fixable in app; test incognito or disable extension |
| `__processed_*` on `<body>` | Same class of extension / dev tooling injection | `suppressHydrationWarning` on `<html>`/`<body>` in `[locale]/layout.tsx` |
| Hero video vs slider mismatch | `useState(prefersReducedMotion())` differed SSR vs client | `HeroSection` — initial state `false`; read `matchMedia` in `useLayoutEffect` |

## 2026-11-29 — Phase 18 testimonials

Environment: Windows; `next@16.4.6`; English-only (`src/data/en`).

| Check | Status | Command / evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| TypeScript | **Pass** | `npx tsc --noEmit` |
| Production build | **Pass** | `npm run build` |
| Extract + assets | **Pass** | `node scripts/extract-testimonials.mjs --mirror` → 14 items; `public/assets/img/clients-say/*`, `rating.svg` |
| Browser / Playwright | **Not run** | — |

## 2026-11-28 — Phase 4 footer

Environment: Windows; `next@16.4.6`, `next-intl@4.16.2`; English-only (`src/data/en`).

| Check | Status | Command / evidence |
|---|---|---|
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` (footer in PPR layout via `SiteFooterLoader`) |
| Footer JSON extract | **Pass** | `node scripts/extract-footer.mjs` — 8 link columns, 7 quick links; offices patched manually |
| Footer assets | **Pass** | `public/assets/img/{fb,tw,in,insta,yt}.svg`, `india|usa|uk|canada-map.png` downloaded |
| Newsletter validation UI | **Implemented** | Client-only email required + format; no API submit |
| Responsive / a11y browser pass | **Not run** | No Playwright; manual multi-viewport deferred |
| Playwright / visual | **Not run** | — |

**Gaps:** `cyber-security-policy.pdf` linked from quick links but not mirrored under `public/`. Office card borders approximate Bootstrap `border-start` grid at `xl`.

## 2026-11-28 — Phase 3 header and navigation

Environment: Windows; `next@16.4.6`, `next-intl@4.16.2`.

| Check | Status | Command / evidence |
|---|---|---|
| TypeScript | **Pass** | `npx tsc --noEmit` |
| ESLint | **Pass** | `npm run lint` (0 errors; `extract-header-content.mjs` unused-vars fixed) |
| Production build | **Pass** | `npm run build` — partial prerender `/[locale]`; static `/en`, `/mn`, `/bn-BD` |
| Locale HTTP | **Pass** | `PORT=3001 npm run start`; `GET /en,/mn,/bn-BD` → 200 |
| PPR / Suspense | **Pass** | Build after `SiteHeaderLoader` + `Suspense`; `LocaleSwitcher` in mobile drawer wrapped in `Suspense` |
| Browser console / hydration | **Not run** | No Playwright; no multi-viewport manual pass in this session |
| Responsive widths (320–1920) | **Not run** | Manual checklist deferred; desktop nav gated at `xl` (1280px) vs reference ~1200px |
| Playwright / visual | **Not run** | No Playwright config in repo |
| Menu interactions (manual) | **Not run** | Implemented: hover megas, tab switch, mobile drawer/back/Escape, sticky >50px, body scroll lock |
| Locale JSON parity (header) | **Partial** | `contact-bar.json` + `navigation.json` present × 3 locales; mn/bn-BD = en copy |
| Missing assets | **Partial** | Header set under `public/assets/img/` (logo, flags, social, banners, arrows); bulk mirror still open |

**Fixes during phase:** React component naming (`MotionEmailRow`, `MobileSocial`); removed `setState`-in-effect on mobile close; layout bailout from `useSearchParams` resolved via Suspense boundaries.

## 2026-11-28 — Phase 2 foundation

Environment: Windows; `next@16.4.6`, `next-intl@4.16.2`.

| Check | Status | Command / evidence |
|---|---|---|
| TypeScript | **Pass** | `npx tsc --noEmit` |
| ESLint | **Pass** | `npm run lint` |
| Production build | **Pass** | `npm run build` |
| Locale HTTP | **Pass** | `GET /en,/mn,/bn-BD` → 200; `GET /` → 307 → `/en` |
| Browser console / hydration | **Not run** | IDE browser unavailable |
| Playwright / visual | **Not run** | — |
| Locale JSON parity | **Pass** | 24 files × 3 locales; loader shape check in `validate.ts` |

Record each future run with date, command, exit status, scope, and failures.