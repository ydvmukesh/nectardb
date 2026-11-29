# Architecture

**Status (verified 2026-11-28):** Phase 3 header + Phase 4 footer on locale layout. English-only `src/data/en`. Homepage body sections not built.

## As-implemented

```
src/
  app/layout.tsx                 # passes through children
  app/[locale]/layout.tsx        # Poppins, HeaderToneProvider, ViewportScaleShell, header/footer Suspense
  app/[locale]/page.tsx          # HeroSection + ClientLogosSection
  app/globals.css                # Tailwind v4 @theme bridge
  styles/tokens.css              # colors, shadows, radii (see COLOR_TOKENS.md)
  proxy.ts                       # next-intl middleware (Next.js 16)
  i18n/{routing,request,navigation}.ts
  lib/content/{sections,local,repository,validate}.ts
  types/content/home.ts          # NavItem, MegaPanel, HomeNavigation, HomeContactBar
  data/<locale>/home/*.json      # 24 section files × 3 locales
  components/ui/{LocaleSwitcher,LanguageSwitcher}.tsx
  components/layout/
    SiteHeaderLoader.tsx         # async server: loads home contactBar + navigation
    SiteHeader.tsx, Header.tsx   # sticky header shell (client)
    ContactBar.tsx               # server-friendly presentational
    DesktopNavigation.tsx        # client: hover megas (xl+)
    MegaMenu.tsx                 # client: about | grid | tabs | simple panels
    MobileNavigation.tsx         # client: drawer, stack, scroll lock
    ViewportScaleShell.tsx       # client: scale vw/1320 when viewport < 1320px
    Footer.tsx, FooterLinks, FooterContact, SocialLinks, NewsletterForm, FooterBottom
    SiteFooterLoader.tsx         # async server: footer from home.footer
messages/en.json
messages/en.json
@heroicons/react (UI chrome icons; see `.cursor/rules/heroicons.mdc`)
public/assets/img/               # partial (header-critical subset)
reference/                       # read-only
scripts/extract-header-content.mjs
```

**Routing:** `localePrefix: "always"` — `/en`, `/mn`, `/bn-BD`. Language switch preserves pathname + query (`LocaleSwitcher` / mobile drawer).

**Header data flow:** `contact-bar.json` + `navigation.json` per locale → `getHomePage` → `SiteHeaderLoader` → client `Header`. `overlayTone` reserved for future hero-over-header homepage; foundation uses solid sticky header.



## Localization

- Header/nav copy: `src/data/<locale>/home/{contact-bar,navigation}.json`.
- UI chrome: `messages/<locale>.json` (foundation strings, switcher labels).

## Styling

Design tokens in `globals.css` `@theme inline`. Desktop navigation breakpoint: Tailwind `xl` (1280px)—reference Bootstrap `xl` is 1200px (documented visual delta). Sticky header after `scrollY > 50`; contact bar hidden when sticky.

## Target component map

**Footer data:** `src/data/en/home/footer.json` (extracted via `scripts/extract-footer.mjs`; offices manual fallback in extractor). Newsletter client validation only—no POST to reference endpoint.

24 homepage sections per `SOURCE_ANALYSIS.md`—not implemented (footer excluded).