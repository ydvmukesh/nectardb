/**
 * Fills media-coverage.json from reference/index.html.
 * Pass --mirror to download logo assets to public/.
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
  /<!--Media Coverage-->([\s\S]*?)<!--Glimpse Of Our Work And Presence-->/,
);
if (!blockMatch) {
  throw new Error("media-coverage block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="desc mb-0[^"]*"[^>]*>([^<]+)<\/p>/,
);
const ctaMatch = block.match(
  /<a href="([^"]*media-coverage[^"]*)"[^>]*class="[^"]*a-btn[^"]*"[^>]*>/,
);
const ctaLabelMatch = block.match(
  /media-coverage[^>]*>[\s\S]*?arrow\.svg"[^>]*>\s*([^<]+)\s*</,
);

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const logoMatches = [
  ...block.matchAll(
    /<img width="180" height="80" src="([^"]+)"[^>]*alt="([^"]*)"/g,
  ),
];

const logos = logoMatches.map((match, index) => {
  const src = toLocalSrc(match[1]);
  const base = path.basename(src).replace(/\W+/g, "-");
  return {
    id: `media-logo-${base || index}`,
    src,
    alt: match[2].trim() || "Media outlet logo",
    width: 180,
    height: 80,
  };
});

const out = {
  heading: headingMatch?.[1]?.trim() ?? "Media Coverage",
  body:
    bodyMatch?.[1]?.trim() ??
    "Captured, covered, and reflected our proud moments in their stories.",
  cta:
    ctaMatch != null
      ? {
          id: "media-coverage-cta",
          label: (ctaLabelMatch?.[1] ?? "Explore").trim(),
          href: ctaMatch[1],
        }
      : null,
  ctaArrowSrc: "/assets/img/arrow.svg",
  logos,
};

const outPath = path.join(root, "src", "data", "en", "home", "media-coverage.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${logos.length} logos)`);

const mirror = process.argv.includes("--mirror");
if (!mirror) {
  console.log("Run with --mirror to download assets");
  process.exit(0);
}

const base = "https://www.hyperlinkinfosystem.com";
const paths = new Set(logos.map((logo) => logo.src));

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