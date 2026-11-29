/**
 * Optional: regenerates process.json from reference/index.html.
 * Do not run if process.json was edited manually.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<div class="container p-tb-80 process-we-follow">([\s\S]*?)<!--Partnership Models-->/,
);
if (!blockMatch) {
  throw new Error("process-we-follow block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(/<p class="mb-0 desc">([^<]+)<\/p>/);

const stepRe =
  /<div class="swiper-slide ([^"]+)"><div class="d-flex card"><div class=align-self-center><span[^>]*>(\d+)<\/span><h3[^>]*>([^<]+)<\/h3><span class=bottom-line><\/span><p class="mb-0 desc">([^<]+)</g;

const themeToImage = {
  "requirement-gathering": "requirement-gathering.jpg",
  "ui-ux-design": "ui-ux-design.jpg",
  "app-prototype": "app-prototype.jpg",
  "dedicated-developments": "dedicated-developments.jpg",
  "quality-assurance": "quality-assurance.jpg",
  deployment: "deployment.jpg",
};

const steps = [];
let m;
let i = 0;
while ((m = stepRe.exec(block)) !== null) {
  const themeClass = m[1].trim();
  const file = themeToImage[themeClass];
  steps.push({
    id: `process-${i}`,
    number: m[2].padStart(2, "0"),
    title: m[3].trim(),
    body: m[4].trim(),
    themeClass,
    slideBackgroundSrc: file ? `/assets/img/${file}` : "",
  });
  i += 1;
}

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: bodyMatch?.[1]?.trim() ?? "",
  prevArrowSrc: "/assets/img/sn-prev-arrow.svg",
  nextArrowSrc: "/assets/img/sn-nxt-arrow.svg",
  steps,
};

const outPath = path.join(root, "src", "data", "en", "home", "process.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${steps.length} steps)`);