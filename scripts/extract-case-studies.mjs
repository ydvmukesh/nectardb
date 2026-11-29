/**
 * Fills case-studies.json from reference/index.html (stub only).
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<!--case-study-->([\s\S]*?)<div class="p-b-80 who-we-work-with">/,
);
if (!blockMatch) {
  throw new Error("case-study block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(/<p class="mb-4 desc"[^>]*>([^<]+)</);
const ctaMatch =
  block.match(
    /<a[^>]*href="([^"]*\/case-study)"[^>]*class="d-inline-flex a-btn[^"]*"[^>]*>/,
  ) ??
  block.match(
    /<a[^>]*class="d-inline-flex a-btn[^"]*"[^>]*href="([^"]*\/case-study)"[^>]*>/,
  );

const ctaLabelMatch = block.match(
  /case-study"[^>]*>[\s\S]*?arrow\.svg"[^>]*>\s*([^<]+)\s*</,
);

const swiperStart = block.indexOf('<div class="swiper swiper-case-study">');
const swiperEnd = block.indexOf('case-study-swiper-button-prev');
if (swiperStart < 0 || swiperEnd < 0) {
  throw new Error("case-study swiper bounds not found");
}
const swiperBody = block.slice(swiperStart, swiperEnd);

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const parts = swiperBody.split('<div class="swiper-slide">').slice(1);

const parseSlide = (chunk) => {
  const href = chunk.match(/^<a href="([^"]+)"/)?.[1];
  if (!href) return null;

  const logoMatch = chunk.match(
    /<img alt="([^"]*)" src="([^"]+)"[^>]*class="rounded-circle"/,
  );
  const titleMatch = chunk.match(/<h3[^>]*>([\s\S]*?)<\/h3>/);
  const bodyMatchSlide = chunk.match(
    /<p class="[^"]*desc[^"]*">([^<]*)<\/div>/,
  );

  const techBlockMatch = chunk.match(
    /<div class="d-flex position-absolute z-1 justify-content-between tech-icons">([\s\S]*?)<\/div><picture>/,
  );
  const technologies = [];
  const techRe =
    /<img alt="([^"]*)" width="[^"]*" height="[^"]*" src="([^"]+)"/g;
  let tm;
  const techBlock = techBlockMatch?.[1] ?? "";
  while ((tm = techRe.exec(techBlock)) !== null) {
    const src = toLocalSrc(tm[2]);
    technologies.push({
      id: `cs-tech-${path.basename(src).replace(/\W+/g, "-")}`,
      src,
      alt: tm[1].trim(),
      width: 30,
      height: 30,
    });
  }

  const pictureMatch = chunk.match(/<picture>([\s\S]*?)<\/picture>/);
  const picture = pictureMatch?.[1] ?? "";
  const desktopMatch = picture.match(
    /media="\(min-width:768px\)"[^>]*srcset="([^"]+)"/,
  );
  const mobileMatch = picture.match(
    /media="\(min-width:320px\)"[^>]*srcset="([^"]+)"/,
  );
  const imgMatch = picture.match(
    /<img[^>]*width="([^"]*)"[^>]*height="([^"]*)"[^>]*alt="([^"]*)"[^>]*src="([^"]+)"/,
  );
  const imageSrc = toLocalSrc(desktopMatch?.[1] ?? imgMatch?.[4] ?? "");
  const mobileSrc = toLocalSrc(mobileMatch?.[1] ?? imageSrc);
  const title = (titleMatch?.[1] ?? "").replace(/<br\s*\/?>/gi, "\n").trim();

  const textVariant = chunk.includes("c-black") ? "dark" : "light";

  return {
    title,
    body: bodyMatchSlide?.[1]?.trim() ?? "",
    href,
    textVariant,
    logo: {
      id: `cs-logo-${path.basename(toLocalSrc(logoMatch?.[2] ?? "")).replace(/\W+/g, "-")}`,
      src: toLocalSrc(logoMatch?.[2] ?? ""),
      alt: logoMatch?.[1]?.trim() || title.split("\n")[0],
      width: 70,
      height: 70,
    },
    technologies,
    image: {
      id: `cs-img-${path.basename(imageSrc).replace(/\W+/g, "-")}`,
      src: imageSrc,
      alt: imgMatch?.[3]?.trim() || logoMatch?.[1]?.trim() || title,
      width: Number(imgMatch?.[1]) || 1329,
      height: Number(imgMatch?.[2]) || 750,
    },
    imageMobile: {
      id: `cs-img-mobile-${path.basename(mobileSrc).replace(/\W+/g, "-")}`,
      src: mobileSrc,
      alt: imgMatch?.[3]?.trim() || logoMatch?.[1]?.trim() || title,
      width: 540,
      height: 750,
    },
  };
};

const items = parts
  .map((chunk, i) => {
    const parsed = parseSlide(chunk);
    if (!parsed) return null;
    return { id: `case-study-${i}`, ...parsed };
  })
  .filter(Boolean);

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: bodyMatch?.[1]?.trim() ?? "",
  cta:
    ctaMatch != null
      ? {
          id: "case-study-cta",
          label: (ctaLabelMatch?.[1] ?? "View All Case Studies").trim(),
          href: ctaMatch[1],
        }
      : null,
  ctaArrowSrc: "/assets/img/arrow.svg",
  prevArrowSrc: "/assets/img/arrow-left.svg",
  nextArrowSrc: "/assets/img/arrow.svg",
  nextCtaLabel: "Next",
  items,
};

const outPath = path.join(
  root,
  "src",
  "data",
  "en",
  "home",
  "case-studies.json",
);
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${items.length} items)`);