import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<!--awards-->([\s\S]*?)<!--Empowering Digital Transformation-->/,
);
if (!blockMatch) {
  throw new Error("awards block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(
  /<h2[^>]*>([^<]+)<\/h2>/,
);
const bodyMatch = block.match(
  /<p class="c-white mb-0 desc">([^<]+)<\/p>/,
);

const featuredMatch = block.match(
  /<h3 class="c-white[^"]*">([^<]+)<\/h3>\s*<p class="c-white mb-0 desc">([^<]+)<\/p>/,
);

const imgMatches = [
  ...block.matchAll(
    /<img width="120" height="120" alt="([^"]*)"[^>]*src="([^"]+)"/g,
  ),
];

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const fileName = (src) => path.basename(toLocalSrc(src));

const tiles = [];
if (featuredMatch) {
  tiles.push({
    id: "ranked-one",
    kind: "featured",
    title: featuredMatch[1].trim(),
    body: featuredMatch[2].trim(),
  });
}

imgMatches.forEach((m, i) => {
  const src = toLocalSrc(m[2]);
  tiles.push({
    id: `award-badge-${i + 1}`,
    kind: "badge",
    image: {
      id: `award-img-${fileName(m[2]).replace(/\W+/g, "-")}`,
      src,
      alt: m[1].trim(),
      width: 120,
      height: 120,
    },
  });
});

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: bodyMatch?.[1]?.trim() ?? "",
  backgroundSrc: "/assets/img/awards-and-recognition.jpg",
  tiles,
  awsBanner: null,
};

const outPath = path.join(root, "src", "data", "en", "home", "awards.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${tiles.length} tiles)`);