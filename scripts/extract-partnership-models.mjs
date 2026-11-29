/**
 * Optional: regenerates partnership-models.json from reference/index.html.
 * Do not run if partnership-models.json was edited manually.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<div class="p-tb-80 partnership-models">([\s\S]*?)<!--Industries We Serve-->/,
);
if (!blockMatch) {
  throw new Error("partnership-models block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(/<p class="desc mb-0">([^<]+)<\/p>/);

const cardRe =
  /<div class="[^"]*color-stip-(\d)"><\/div><div><h3[^>]*>([\s\S]*?)<\/h3><span[^>]*><\/span><p class="desc mb-5">([^<]+)<\/p><\/div><a[^>]*href="([^"]+)"/g;

const cards = [];
let m;
let i = 0;
while ((m = cardRe.exec(block)) !== null) {
  const title = m[2].replace(/<br\s*\/?>/gi, "\n").trim();
  cards.push({
    id: `partnership-card-${i}`,
    title,
    body: m[3].trim(),
    href: m[4],
    stripeClass: `color-stip-${m[1]}`,
  });
  i += 1;
}

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: bodyMatch?.[1]?.trim() ?? "",
  exploreIconSrc: "/assets/img/explore-icon.svg",
  dotsPatternSrc: "/assets/img/dots-pattern.svg",
  cards,
};

const outPath = path.join(
  root,
  "src",
  "data",
  "en",
  "home",
  "partnership-models.json",
);
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${cards.length} cards)`);