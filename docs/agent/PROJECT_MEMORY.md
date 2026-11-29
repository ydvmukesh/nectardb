# Persistent project memory

## User-confirmed requirements
- Project name: nectardb; Next.js App Router, strict TypeScript, Tailwind CSS v4.
- **High-fidelity** conversion (not pixel-perfect); minor visual differences acceptable; prefer Tailwind default scale.
- Section-wise localized JSON; `en`, `mn`, `bn-BD`; API-ready content boundary.
- Server Components by default; client only where needed.

## Verified implementation facts
| Date | Fact | Evidence | Implication |
|---|---|---|---|
| 2026-11-28 | Stack: `next@16.4.6`, React 19.3.0, Tailwind 4.3.3, `next-intl@4.16.2`, `swiper@^14.5.0` | `package.json` | — |
| 2026-11-28 | Foundation + global header/footer on `[locale]` layout | `layout.tsx`, `components/layout/*` | Hero on `page.tsx`; sections after hero still stub |
| 2026-11-28 | Phase 5 hero: video → 18s → Swiper (5 slides); header phase context | `HeroSection.tsx`, `hero.json`, `HeaderToneContext.tsx` | Particles omitted (D14) |
| 2026-11-28 | Phase 6 client logos after hero; 17 logos; autoplay 2s loop | `client-logos.json`, `ClientLogosSection.tsx` | Homepage `Suspense` required for build |
| 2026-11-29 | Fluid REM from 768px (device ref 1320px); container max **1320px** fixed px | `fluid-scale.css`, `tokens.css` | Viewport scaling ≠ container width |
| 2026-11-29 | Phase 7 company overview after client logos on homepage | `CompanyOverviewSection`, `about-intro.json`, `about-stats.json` | Content file names not `company-overview.json` (merged at loader) |
| 2026-11-28 | Reference: `reference/index.html`, `reference/style.css` only | `reference/` | No local assets or JS |
| 2026-11-28 | HTML does not link `style.css`; uses remote `home.css` + `home_pg.css` | `index.html` L26–27 | `style.css` is supporting extract, not runtime bundle |
| 2026-11-28 | ~461 unique absolute URLs in HTML; 3 relative `assets/img/*` paths missing locally | regex inventory | Asset mirror pass required before production |
| 2026-11-28 | Reference content is Hyperlink InfoSystem branding | `index.html` meta/title | Localize/rebrand via JSON for NectarDB when directed—do not invent copy |
| 2026-11-28 | Phase 1 analysis recorded | `docs/agent/SOURCE_ANALYSIS.md` | 24 homepage sections + header/footer/nav documented |
| 2026-11-28 | Phase 2: next-intl, `[locale]`, content repository, 72 stub JSON files | `src/` tree | Foundation page only—not homepage UI |
| 2026-11-28 | `next-intl@4.16.2`; proxy at `src/proxy.ts` | `package.json` | Messages at repo root `messages/` |
| 2026-11-28 | ~16 header-related files under `public/assets/img/` | `ASSETS.md` | Bulk remote assets still missing |
| 2026-11-28 | Build emits static `/en`, `/mn`, `/bn-BD` + PPR `/[locale]` | `npm run build` output | Content reads cached from disk |
| 2026-11-28 | Phase 3: typed `HomeNavigation` / megas; header wired with Suspense | `navigation.json`, `SiteHeaderLoader.tsx` | Services/Hire tab trees incomplete vs reference |

## Durable lessons / known pitfalls
- Successful `tsc`/build ≠ visual parity with reference.
- Do not reuse third-party analytics, newsletter POST URLs, reCAPTCHA, ipstack, or Zoho from reference.
- Mega menu + services tabs are large content trees—extract to JSON early to avoid hardcoded JSX.
- Swiper 11 (reference CDN) vs 14 (package): use installed v14 React API; match behavior/config, not CDN version.
- Tailwind Preflight vs Bootstrap-origin markup: reset headings/lists explicitly where needed.

## Update format
Date | verified fact or lesson | evidence path/command | implication. Replace stale facts rather than accumulating conflicting entries.