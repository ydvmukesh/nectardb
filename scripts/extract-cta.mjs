/**
 * Fills cta.json from reference/index.html (homepage CTA block).
 * Pass --mirror to download cta-img.jpg.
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

const blockMatch = html.match(/<!-- CTA Section -->([\s\S]*?)<\/main>/);
if (!blockMatch) {
  throw new Error("CTA block not found");
}
const block = blockMatch[1];

const eyebrowMatch = block.match(/<label class="[^"]*lbl-box[^"]*">([^<]+)<\/label>/);
const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="desc[^"]*"[^>]*>([^<]+)<\/p>/,
);
const ctaMatch = block.match(
  /<a href="([^"]+)"[^>]*class="[^"]*a-btn a-btn-white/,
);
const ctaLabelMatch = block.match(
  /arrow-white\.svg"[^>]*>\s*([^<]+)\s*</,
);

const out = {
  eyebrow: eyebrowMatch?.[1]?.trim() ?? "2000+ Businesses",
  heading: headingMatch?.[1]?.trim() ?? "Let's Create Big Stories Together!",
  body:
    bodyMatch?.[1]?.trim() ??
    "Share your project details to build your path toward success.",
  cta:
    ctaMatch != null
      ? {
          id: "home-cta",
          label: (ctaLabelMatch?.[1] ?? "Get A Quote").trim(),
          href: ctaMatch[1],
        }
      : null,
  ctaArrowSrc: "/assets/img/arrow-white.svg",
  backgroundSrc: "/assets/img/cta-img.jpg",
};

const outPath = path.join(root, "src", "data", "en", "home", "cta.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath}`);

const mirror = process.argv.includes("--mirror");
if (!mirror) {
  console.log("Run with --mirror to download cta-img.jpg");
  process.exit(0);
}

const base = "https://www.hyperlinkinfosystem.com";
const paths = [out.backgroundSrc];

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