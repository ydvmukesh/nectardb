import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<div class="container edt-section">([\s\S]*?)<!--Process We Follow-->/,
);
if (!blockMatch) {
  throw new Error("edt-section block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="desc me-0 me-md-4"[^>]*>([^<]+)<\/p>/,
);

const slideRe =
  /<img width="326" height="216" alt="([^"]*)"[^>]*src="([^"]*)"[^>]*class="banner-img[^"]*"[^>]*><h3[^>]*>([^<]+)<\/h3><span class="bottom-line"><\/span><p class="desc mb-0">([^<]+)</g;

const toLocalSrc = (src) => {
  if (src.startsWith("assets/")) {
    return `/${src}`;
  }
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const slides = [];
let m;
let i = 0;
while ((m = slideRe.exec(block)) !== null) {
  const src = toLocalSrc(m[2]);
  const base = path.basename(src).replace(/\W+/g, "-");
  slides.push({
    id: `edt-slide-${i}`,
    title: m[3].trim(),
    body: m[4].trim(),
    image: {
      id: `edt-img-${base}`,
      src,
      alt: m[1].trim(),
      width: 326,
      height: 216,
    },
  });
  i += 1;
}

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: bodyMatch?.[1]?.trim() ?? "",
  backgroundSrc: "/assets/img/emp-digital-trans.png",
  prevArrowSrc: "/assets/img/arrow-left.svg",
  nextArrowSrc: "/assets/img/arrow.svg",
  nextCtaLabel: "Next",
  slides,
};

const outPath = path.join(
  root,
  "src",
  "data",
  "en",
  "home",
  "digital-transform.json",
);
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${slides.length} slides)`);