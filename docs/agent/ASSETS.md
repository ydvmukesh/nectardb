# Asset inventory (Phase 2)

**Policy:** Reference files under `reference/` are read-only. Runtime assets live in `public/assets/`.

## Mirrored locally (authorized CDN)

| Path | Source | Status |
|---|---|---|
| `public/assets/img/arrow.svg` | `hyperlinkinfosystem.com/assets/img/arrow.svg` | Downloaded Phase 2 |
| `public/assets/img/arrow-white.svg` | `…/arrow-white.svg` | Downloaded Phase 2 |
| `public/assets/img/up-arrow.svg` | `…/up-arrow.svg` | Downloaded Phase 2 |

## Referenced in HTML but not mirrored (sample — full set ~460 URLs)

| Path / pattern | Notes |
|---|---|
| `assets/img/about-us-2.jpg` | Relative in HTML; not in repo |
| `assets/img/quality-deliverance.jpg` | Relative in HTML; not in repo |
| `assets/img/logo.webp` | Header/footer brand mark (153×50); **path set in** `src/data/brand-assets.json` only |
| `assets/img/hero-sect-video.mp4` / `.webm` | Remote hero media |
| `assets/img/clients/*` | Client logo marquee |
| `assets/css/home.css`, `home_pg.css` | Not vendored (remote) |
| `assets/js/custom.js` | Not vendored (remote) |

## Next steps

Bulk mirror planned for Phase 3 before section UI. Do not hotlink production Hyperlink URLs in the shipping app without approval.