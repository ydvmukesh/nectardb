# Phase 1 — Source analysis (verified 2026-11-28)

Read-only review of `reference/index.html`, `reference/style.css`, and current Next.js scaffold. No UI implementation in this phase.

## Reference bundle inventory

| Asset | Path | Notes |
|---|---|---|
| Homepage HTML | `reference/index.html` | ~3,386 lines; saved from Hyperlink InfoSystem homepage; brand/links still point to `hyperlinkinfosystem.com` |
| Extracted CSS | `reference/style.css` | ~2,896 lines; **not linked** by `index.html` (HTML loads remote `home.css` + `home_pg.css` instead) |
| Local JS | — | None; behavior is inline `<script>` + remote `custom.js` |
| Local images | — | None; **3** broken relative paths `assets/img/*`; **~461** unique absolute URLs in HTML |

## Design tokens (from `style.css`)

**Typography:** Poppins (weights 300–700); scale classes `title-h1`…`title-h6` (72px → 22px); body `desc` 16px / line-height 32px.

**Colors (map to Tailwind `@theme`):**

| Token | Hex | Role |
|---|---|---|
| primary / brand blue | `#4842a8` | `.c-blue`, `.bg-blue`, accents |
| text | `#191919` | body, headings |
| accent red | `#dc2e3d` | `.c-red`, CTAs, underline accent |
| dark blue | `#032d60` | `.c-d-blue` |
| gray | `#585858`, `#999`, `#ececec` | borders, muted text |
| light surfaces | `#fcfcfc`, `#f6f8ff`, `#f6f6f6` | sections, cards |
| footer | `#000` / `#1f1f1f` | `.bg-black` footer |

**Spacing:** Section rhythm `.p-tb-80` / `.p-b-80` / `.p-t-80` → prefer `py-20` (80px) in Tailwind scale. Custom `.cust-p-5` etc. → nearest `p-*` utilities.

**Decorative:** `.bottom-line` red accent bar; `.blue-btn` / `.a-btn` button families; hero gradients and banner backgrounds in CSS.

## Responsive breakpoints (reference `style.css`)

Primary desktop nav threshold: **1200px** (`min-width: 1200` vs `max-width: 1199`). Additional bands: 992–1199, 768–991, 576–767, 320–575, plus large desktop 1441+, 1750+, 1921+.

**Tailwind mapping (high-fidelity):** use default `sm/md/lg/xl/2xl`; treat **`lg` (1024)** / **`xl` (1280)** as the practical split for header/mega-menu (±1–2px vs 1200px acceptable per requirements).

## Bootstrap → Tailwind

HTML uses **Bootstrap 5.3.2 JS** (CDN) and grid/utilities throughout (`container`, `row`, `col-*`, `d-flex`, `nav-tabs`, `data-bs-toggle="tab"`, `dropdown`, `card`). **Bootstrap CSS is not inlined**; assumed inside remote `home.css`.

Conversion approach:

- Layout: `container` → `mx-auto max-w-* px-*`; grid → `grid` / `flex` + responsive columns.
- Utilities: map spacing/display/flex to Tailwind equivalents (default scale).
- **Client-only:** Bootstrap tabs (services section), mega-menu hover, mobile slide-nav (`cd-primary-nav` pattern).
- Do **not** ship Bootstrap CSS/JS in the Next app.

## Third-party — do not reuse

| Category | Examples in reference |
|---|---|
| Analytics / ads | GTM `GTM-T55VHCC`, gtag `UA-53856822-1`, Taboola pixel |
| Forms / backend | `POST …/inquiry/subscribe`, `…/inquiry/cs`, reCAPTCHA v3, Parsley validation |
| Tracking APIs | ipstack (key embedded in HTML — do not copy) |
| Chat | Zoho SalesIQ widget |
| Legacy stack | jQuery, jQuery UI (sliders on contact—not on homepage), Parsley |

**Newsletter footer:** UI may be reproduced; submission must use a **new** API or placeholder action defined by NectarDB—never the original endpoints.

## Legacy JS → React (homepage scope)

| Behavior | Reference mechanism | Planned React approach |
|---|---|---|
| Sticky header / hide top bar on scroll | `headerStuff()` jQuery scroll | Client `useEffect` + class toggle |
| Desktop mega menus | Bootstrap `dropdown` + hover CSS | Server markup + client submenu state / CSS `group` |
| Services mega tabs | `openCity` + `onmouseover` | Client tab state |
| Hire mega tabs | `openHire` | Client tab state |
| Mobile nav | Minified `cd-nav` jQuery | Dedicated client `MobileNav` |
| Hero rotating words | `.animate-txt` CSS keyframes | CSS animation or small client interval |
| Hero video | `<video autoplay loop muted>` | Server `<video>` + `next/image` poster |
| Hero carousel (alt) | `swiper-hero-section` hidden | Optional; primary hero is video block |
| Particles | `particles.js` on `#particles-js` | Optional client lib or static background (decide in implementation) |
| Swipers (×10+) | Swiper 11 CDN | `swiper` package (already in `package.json` @14.x) + client wrappers |
| Scroll-to-top | `.scrollup` fade/click | Client button |
| Podcast audio | Green Audio Player + jQuery | Native `<audio>` controls or minimal client player |
| AOS scroll animations | `aos` CDN + `data-aos` | CSS `@keyframes` + `IntersectionObserver` or defer motion |
| Cookie banner | jQuery + cookies | Optional; no third-party consent cookies unless product requires |

Configs for `swiper-digital-transform`, `swiper-process-we-follow`, `swiper-industries-we-serve`, `swiper-case-study` likely live in remote **`custom.js`** (not in repo)—reconstruct from DOM + partial inits in HTML.

## Homepage sections (document order)

1. **Header** — `ContactHeader` (phones, Press Release, Book A Call)
2. **SiteHeader** — logo, desktop mega nav, mobile `cd-primary-nav`
3. **Hero** — video hero + partners + rotating category line; hidden alternate `swiper-hero-section` (5 slides); `particles-js`
4. **ClientLogos** — marquee swiper
5. **AboutIntro** — `insight-block` copy
6. **AboutUs** — stats grid, CMMI banner, image column
7. **Services** — tabbed “All Services” (8 categories)
8. **DeliverProducts** — AI tools grid
9. **Awards** — `awards-and-recognition` banner + AWS image block
10. **DigitalTransform** — values swiper
11. **ProcessWeFollow** — lifecycle swiper
12. **PartnershipModels** — 3 cards
13. **Industries** — intro + industries swiper (10 slides)
14. **CaseStudies** — swiper with responsive images
15. **WhoWeWorkWith** — CTA card + 4 audience rows
16. **Testimonials** — clients swiper (+ unused thumbs swiper ref in JS)
17. **MediaCoverage** — logo grid
18. **WorkPresence** — 8 stat cards
19. **Blog** — `swiper-blogs-list`
20. **Research** — second `swiper-blogs-list` instance
21. **Podcasts** — 2 items + audio
22. **CtaBanner** — dark CTA box
23. **Footer** — link columns, offices, newsletter form, copyright
24. **ScrollToTop** — floating control

## Desktop mega menu top-level

About Us, AI, Services (8 tab panels), Hire (tab panels), Industries, Case Study (link), Resources, Contact Us, Get A Free Quote CTA.

Mobile nav mirrors nested structure under `cd-primary-nav`.

## Swiper instances (class names)

`swiper-hero-section`, `swiper-client-logos`, `swiper-our-services`, `swiper-digital-transform`, `swiper-process-we-follow`, `swiper-industries-we-serve`, `swiper-case-study`, `swiper-what-our-clients-say`, `swiper-our-clients-say-thunb-img`, `swiper-blogs-list` (×2).

## Proposed content JSON (per locale)

Under `src/data/<locale>/home/` (filenames stable across locales):

| File | Content |
|---|---|
| `meta.json` | title, description, canonical pattern |
| `contact-bar.json` | phones, utility CTAs |
| `navigation.json` | nested menu tree (ids, labels, hrefs, optional children) |
| `hero.json` | headline, rotating lines, CTA, partners[], video sources |
| `client-logos.json` | `{ id, alt, image }[]` |
| `about-intro.json` | heading, body, CTA |
| `about-stats.json` | stats[], banner, hire CTA |
| `services-section.json` | intro + tabs[] with links[] |
| `deliver-products.json` | heading + tool cards[] |
| `awards.json` | copy + award tiles + aws banner |
| `digital-transform.json` | intro + slides[] |
| `process.json` | intro + steps[] |
| `partnership-models.json` | cards[] |
| `industries.json` | intro + slides[] |
| `case-studies.json` | intro + items[] (responsive images) |
| `who-we-work-with.json` | intro, contact card, segments[] |
| `testimonials.json` | items[] |
| `media-coverage.json` | intro + logos[] |
| `presence-stats.json` | heading + stats[] |
| `blog-posts.json` | items[] |
| `research-posts.json` | items[] |
| `podcasts.json` | items[] (audio URLs) |
| `cta.json` | banner copy + CTA |
| `footer.json` | columns[], offices[], social[], newsletter labels, legal |

**Types:** `src/types/content/home.ts` — one interface per file + `HomePageContent` aggregate. **Loader:** `lib/content/local.ts` reads JSON; `lib/content/repository.ts` exposes `getHomePage(locale)` for future API swap.

**i18n UI chrome:** next-intl message files for locale switcher, a11y labels, form validation strings—not duplicated in section JSON.

## Asset strategy (blocker resolution)

1. Mirror required assets from authorized CDN into `public/assets/` preserving paths where possible.
2. Fix relative references (`assets/img/arrow.svg`, `about-us-2.jpg`, `quality-deliverance.jpg`).
3. Do not hotlink production Hyperlink URLs in the shipped app unless explicitly approved.

## Validation (this phase)

- `npx tsc --noEmit` — pass (scaffold unchanged).
- No visual, locale, or Playwright runs (no UI yet).