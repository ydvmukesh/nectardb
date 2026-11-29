/**
 * Fills who-we-work-with.json from reference/index.html (stub only).
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<div class="p-b-80 who-we-work-with">([\s\S]*?)<div class="p-b-80/,
);
if (!blockMatch) {
  const m = html.match(/<div class="p-b-80 who-we-work-with">([\s\S]*?)<!--/);
  if (!m) throw new Error("who-we-work-with block not found");
  blockMatch = m;
}
const block = blockMatch[1] ?? blockMatch[0];

const headingMatch = block.match(/<h2 class="col-12[^"]*title-h4"[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="col-12 mb-0 col-md-11 desc[^"]*"[^>]*>([^<]+)</,
);

const cardMatch = block.match(
  /<div class="bg-l-blue card[^"]*">([\s\S]*?)<\/div><\/div><div class="col-12 col-md-12"><hr/,
);
const card = cardMatch?.[1] ?? "";
const eyebrowMatch = card.match(/<span class=c-red>([^<]+)<\/span>/);
const cardTitleMatch = card.match(/<h2 class="font-w-600 title-h5[^"]*">([^<]+)<\/h2>/);
const cardBodyMatch = card.match(/<p class="mb-5 desc">([^<]+)</);
const ctaHrefMatch = card.match(
  /<a[^>]*href="([^"]+)"[^>]*class="a-btn[^"]*"[^>]*>[\s\S]*?Drop Your Queries\s*<\/a>/,
);

const segmentRe =
  /<span class="font-w-600 title-h4 count[^"]*">(\d+)\.<\/span><h3 class="font-w-600[^"]*title-h5">([\s\S]*?)<\/h3><p class="mb-0 desc[^"]*">([^<]*)<\/div>/g;

const segments = [];
let sm;
let i = 0;
while ((sm = segmentRe.exec(block)) !== null) {
  segments.push({
    id: `who-segment-${i}`,
    number: `${sm[1]}.`,
    title: sm[2].replace(/<br\s*\/?>/gi, "\n").trim(),
    body: sm[3].trim(),
  });
  i += 1;
}

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: bodyMatch?.[1]?.trim() ?? "",
  backgroundSrc: "/assets/img/who-we-work-with-bg.jpg",
  contactCard: {
    eyebrow: eyebrowMatch?.[1]?.trim() ?? "",
    title: cardTitleMatch?.[1]?.trim() ?? "",
    body: cardBodyMatch?.[1]?.trim() ?? "",
    cta:
      ctaHrefMatch != null
        ? {
            id: "who-contact-cta",
            label: "Drop Your Queries",
            href: ctaHrefMatch[1],
          }
        : null,
    ctaArrowSrc: "/assets/img/arrow.svg",
  },
  segments,
};

const outPath = path.join(
  root,
  "src",
  "data",
  "en",
  "home",
  "who-we-work-with.json",
);
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${segments.length} segments)`);