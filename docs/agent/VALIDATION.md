# Validation and regression log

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