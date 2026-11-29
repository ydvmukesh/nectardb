# Decision log

| ID | Status | Decision | Reason / condition |
|---|---|---|---|
| D01 | User requirement | Next.js App Router, TypeScript, Tailwind v4 | Requested stack |
| D02 | User requirement | Section-wise local JSON, three languages, future API readiness | Requested content architecture |
| D03 | Recommended baseline | next-intl; en/mn/bn-BD prefixes; English default | Maintainable routing |
| D04 | Recommended baseline | Server-first rendering and minimal client boundaries | Reduce client JS |
| D05 | Recommended baseline | Typed server-side content loader | Decouple UI from source |
| D06 | Updated 2026-11-28 | Playwright / manual checks for layout + interaction parity | High-fidelity QA, not pixel diff |
| D07 | Pending confirmation | Mongolian Cyrillic; missing translation fallback | Await user copy/locale guidance |
| D08 | Verified fact | Installed stack: Next 16.4.6, React 19.3.0, Tailwind 4.3.3 | `package.json` pins |
| D09 | Done 2026-11-28 | `next-intl@4.16.2` + `src/proxy.ts` | Phase 2 |
| D15 | Done 2026-11-28 | `localePrefix: "always"`; `/` → `/en` | Explicit three locale URLs |
| D16 | Done 2026-11-28 | Home JSON one file per section; loader merges keys | Matches `HOME_SECTION_FILES` |
| D17 | Done 2026-11-28 | `loadHomePageFromDisk` uses `"use cache"` + `cacheLife("max")` | Next 16 PPR + `cacheComponents` |
| D10 | User requirement 2026-11-28 | High-fidelity Tailwind conversion; default spacing scale; limited arbitrary values | Supersedes pixel-perfect intent in early memory |
| D11 | Phase 1 | Use npm `swiper@14` + client wrappers; no Swiper 11 CDN | Already in dependencies |
| D12 | Phase 1 | No jQuery/Bootstrap/Parsley/AOS in production bundle | Replace with React + CSS |
| D13 | Phase 1 | Newsletter UI without original `inquiry/subscribe` endpoint | Legal/ops boundary |
| D14 | Done 2026-11-28 | Hero: omit `particles.js` overlay; CSS gradients + poster/video only | Performance / no new dependency; reference had decorative particles |
| D26 | Done 2026-11-28 | `HeaderToneProvider` + hero phase drives header (`video` light nav, `slider` solid) | Mirrors `slider-active-bg` after 18s |
| D27 | Done 2026-11-28 | Hero content in `src/data/en/home/hero.json`; `HomeHero` typed slides + video phase timer | English-only; API-ready shape |
| D28 | Done 2026-11-28 | Swiper 14 `Autoplay` + `loop`; pause control for a11y (reference had no visible controls) | `prefers-reduced-motion` skips video phase |
| D29 | Done 2026-11-28 | Client logos: server `ClientLogosSection` + client `ClientLogosSlider`; `Suspense` on homepage for PPR | Matches reference `swiper-client-logos` config |
| D31 | Done 2026-11-29 | Fluid REM from 768px (`100vw/82.5`, device ref 1320px); container fixed `--layout-max-width: 1320px`; px `@theme` breakpoints; no `transform: scale` / `zoom` | 1300/1320 user notes = viewport/device, not container width |
| D32 | Done 2026-11-29 | Company overview = `insight-block` + `about-us` stats/banner; content in `about-intro` + `about-stats` JSON | Reference copy/stats in JSON; English-only `en` |
| D33 | Done 2026-11-29 | Phase 8 hire card: `HireDevelopersSection` + `hire-developers.json`; composed inside `CompanyAboutUsSection` (reference has no standalone homepage block) | Matches `about-counter` in `reference/index.html` ~L1988–1996; CTA href = reference external URL |
| D34 | Done 2026-11-29 | Phase 9 services: `ServicesSection` + client `ServicesTabs`; `services-section.json` from `extract-services-section.mjs`; tab/panel CSS in `reference-parity.css` | Reference `our-services` / Bootstrap tabs → React state; assets under `public/assets/img/services/` |
| D35 | Done 2026-11-29 | Phase 10 deliver products: `DeliverProductsSection` + client `DeliverProductsRings` (IntersectionObserver score rings); styles from `home_pg.css` in `reference-parity.css`; `extract-deliver-products.mjs` | Reference `.deliver-products` after services; AI logos + AWS banner mirrored locally |
| D36 | Done 2026-11-29 | Phase 11 awards: featured + badge tile union in `HomeAwards`; `AwardsSection`; `backgroundSrc`; AWS banner stays on deliver products only (`awards.awsBanner` null) | Reference `awards-and-recognition` grid; cust borders scoped in `reference-parity.css` |
| D37 | Done 2026-11-29 | Phase 12 EDT: `DigitalTransformSlider` with Swiper 14 (breakpoints/loop from reference `custom.js`); next control is button not link; `extract-digital-transform.mjs` available but JSON committed manually to avoid overwriting edits | Reference `.edt-section` / `swiper-digital-transform` |
| D38 | Done 2026-11-29 | Phase 13 process: `swiper-slide-next` highlight via CSS + per-slide `--process-slide-bg`; Swiper breakpoints from `custom.js`; `process.json` hand-authored | Reference `.process-we-follow` / `swiper-process-we-follow` |
| D39 | Done 2026-11-29 | Phase 14 partnership: server `PartnershipModelsSection`; hover via `::before` dots + `::after` fill in `reference-parity.css`; `partnership-models.json` hand-authored | Reference `.partnership-models` three cards; content inside `Container` |
| D18 | Done 2026-11-28 | Header client boundary in `Header.tsx`; data via async `SiteHeaderLoader` | Sticky scroll, mobile drawer, hover megas |
| D19 | Done 2026-11-28 | Desktop nav at Tailwind `xl` (1280px); mobile below | Differs from reference 1200px xl |
| D20 | Done 2026-11-28 | `LanguageSwitcher` = `LocaleSwitcher`; mobile drawer + foundation page | Query preserved on locale change |
| D21 | Done 2026-11-28 | Mega panel types: `about` \| `grid` \| `tabs` \| `simple` | Mirrors reference menu patterns |
| D22 | Done 2026-11-28 | `navigation.json` shared between desktop/mobile via `children` | Single source for repeated items |
| D23 | Done 2026-11-28 | UI icons via `@heroicons/react` (`24/outline`); brand/content imagery unchanged | `.cursor/rules/heroicons.mdc`, `AGENTS.md` |
| D24 | Done 2026-11-28 | **English-only** content; `locales: ["en"]`, `localePrefix: "as-needed"`; removed mn/bn-BD data + switcher | User request 2026-11-28 |
| D25 | Done 2026-11-28 | Footer from `footer.json`; layout components server + `NewsletterForm` client; no subscribe POST | Phase 4; D13 reinforced |
| D40 | Done 2026-11-29 | Phase 18 testimonials: `TestimonialsSlider` (Swiper 14 autoplay 2500ms, breakpoints from reference `custom.js`); pagination bullets brand-styled; `extract-testimonials.mjs`; thumbs swiper omitted | Reference `.swiper-what-our-clients-say`; JSON hand-filled via extract |
| D41 | Done 2026-11-29 | Bootstrap padding map in `.cursor/rules/bootstrap-grid-tailwind.mdc`: reference `p-4` → `p-6`, `p-5` / `p-md-5` → `p-12` / `md:p-12` (no custom `@theme` spacers) | Default Tailwind `p-4`/`p-5` are 16px/20px; CTA, awards, hire, services panel updated |
| D42 | Done 2026-11-29 | Shared brand logo paths in `src/data/brand-assets.json`; `withBrandLogo()` in loader; `scripts/lib/brand-assets.mjs` for extracts | Header/footer logo `src`/`width`/`height` single edit point |
| D43 | Done 2026-11-29 | Rebrand primary `--brand` → `#f07601`; `--brand-dark` → `#c45f01`; parity CSS + quote SVG use token/hex | `src/styles/tokens.css` single source |

New entries: date, ID, status, decision, alternatives, reason, affected files, evidence. Mark superseded decisions rather than silently deleting them.