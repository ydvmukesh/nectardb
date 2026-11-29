/**
 * Fills industries.json from reference/index.html (only if not hand-edited).
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const introMatch = html.match(
  /<div class="industries-we-serve p-t-80 pb-5">([\s\S]*?)<\/div>\s*<\/div>\s*<div class="p-b-80"><div class="swiper swiper-industries-we-serve">/,
);
if (!introMatch) {
  throw new Error("industries intro not found");
}
const intro = introMatch[1];

const headingMatch = intro.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = intro.match(/<p class="desc mb-4[^"]*"[^>]*>([^<]+)</);
const ctaMatch =
  intro.match(
    /<a[^>]*class="a-btn[^"]*"[^>]*href="([^"]+)"[^>]*>[\s\S]*?Industries We Serve\s*<\/a>/,
  ) ??
  intro.match(
    /<a[^>]*href="([^"]+)"[^>]*class="a-btn[^"]*"[^>]*>[\s\S]*?Industries We Serve\s*<\/a>/,
  );

const swiperMatch = html.match(
  /<div class="p-b-80"><div class="swiper swiper-industries-we-serve">([\s\S]*?)<\/div>\s*<\/div>\s*<!--case-study-->/,
);
if (!swiperMatch) {
  throw new Error("industries swiper not found");
}
const swiper = swiperMatch[1];

const slideRe =
  /<div class="swiper-slide"><div class="content-box position-relative"><div class="d-flex content-inner flex-column position-absolute"><a href="([^"]+)"><h3[^>]*>([\s\S]*?)<\/h3><\/a><span class="bottom-line[^"]*"><\/span><p class="c-white desc">([^<]*)<\/div><img[^>]*alt="([^"]*)"[^>]*src="([^"]+)"/g;

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const slides = [];
let m;
let i = 0;
while ((m = slideRe.exec(swiper)) !== null) {
  const title = m[2].replace(/<br\s*\/?>/gi, "\n").trim();
  const src = toLocalSrc(m[5]);
  const base = path.basename(src).replace(/\W+/g, "-");
  slides.push({
    id: `industry-${i}`,
    title,
    body: m[3].trim(),
    href: m[1],
    image: {
      id: `industry-img-${base}`,
      src,
      alt: m[4].trim(),
      width: 461,
      height: 697,
    },
  });
  i += 1;
}

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: bodyMatch?.[1]?.trim() ?? "",
  cta:
    ctaMatch != null
      ? {
          id: "industries-we-serve-cta",
          label: "Industries We Serve",
          href: ctaMatch[1],
        }
      : null,
  ctaArrowSrc: "/assets/img/arrow.svg",
  slides,
};

const outPath = path.join(root, "src", "data", "en", "home", "industries.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${slides.length} slides)`);