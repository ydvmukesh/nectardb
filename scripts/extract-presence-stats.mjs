/**
 * Fills presence-stats.json from reference/index.html.
 * Pass --mirror to download icons and background to public/.
 */
import fs from "node:fs";
import path from "node:path";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<!--Glimpse Of Our Work And Presence-->([\s\S]*?)<!--blog-->/,
);
if (!blockMatch) {
  throw new Error("work-and-presence block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="desc col-12[^"]*"[^>]*>([^<]+)<\/p>/,
);

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const cardParts = block.split('<div class="col-6 col-md-6 col-xl-3 my-3">').slice(1);

const stats = cardParts
  .map((chunk, index) => {
    const iconMatch = chunk.match(
      /<img[^>]*src="([^"]+)"[^>]*width="55px"[^>]*alt="([^"]*)"/,
    );
    const valueMatch = chunk.match(
      /<h3 class="font-w-600 title-h4 mb-0">([^<]+)<\/h3>/,
    );
    const labelMatch = chunk.match(/<p class="desc mb-0">([^<]+)<\/p>/);
    if (!valueMatch || !labelMatch) return null;
    const iconSrc = iconMatch ? toLocalSrc(iconMatch[1]) : "";
    const idBase = path.basename(iconSrc).replace(/\W+/g, "-") || `stat-${index}`;
    return {
      id: `presence-${idBase}`,
      value: valueMatch[1].trim(),
      label: labelMatch[1].trim(),
      iconSrc,
      iconAlt: iconMatch?.[2]?.trim() || labelMatch[1].trim(),
    };
  })
  .filter(Boolean);

const out = {
  heading:
    headingMatch?.[1]?.trim() ??
    "Hyperlink InfoSystem Bring Transformation For Global Businesses",
  body:
    bodyMatch?.[1]?.trim() ??
    "",
  backgroundSrc: "/assets/img/work-and-presence-bg.jpg",
  stats,
};

const outPath = path.join(
  root,
  "src",
  "data",
  "en",
  "home",
  "presence-stats.json",
);
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${stats.length} stats)`);

const mirror = process.argv.includes("--mirror");
if (!mirror) {
  console.log("Run with --mirror to download assets");
  process.exit(0);
}

const base = "https://www.hyperlinkinfosystem.com";
const paths = new Set([
  out.backgroundSrc,
  ...stats.map((s) => s.iconSrc).filter(Boolean),
]);

async function downloadFile(relativePath) {
  const url = `${base}${relativePath}`;
  const dest = path.join(root, "public", relativePath.replace(/^\//, ""));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (fs.existsSync(dest)) return;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`Skip ${url}: ${res.status}`);
    return;
  }
  const body = res.body;
  if (!body) throw new Error(`Empty body: ${url}`);
  await pipeline(Readable.fromWeb(body), createWriteStream(dest));
  console.log(`Mirrored ${relativePath}`);
}

for (const p of paths) {
  await downloadFile(p);
}