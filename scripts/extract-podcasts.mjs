/**
 * Fills podcasts.json from reference/index.html (Our Latest Podcast block).
 * Pass --mirror to download banner images, audio, play button, and section BG.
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
  /<!--Our Latest Podcast-->([\s\S]*?)<!-- CTA Section -->/,
);
if (!blockMatch) {
  throw new Error("podcast block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="desc desc-cust[^"]*"[^>]*>([^<]+)<\/p>/,
);
const ctaMatch = block.match(
  /<a href="([^"]*\/podcast)"[^>]*class="[^"]*a-btn/,
);
const ctaLabelMatch = block.match(/<span class="ms-3">([^<]+)<\/span>/);

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const colChunks = block
  .split(/<div class="col-12 col-sm-10 col-md-6 col-xxl-6/)
  .slice(1);

const parseItem = (chunk, index) => {
  const imgTag = chunk.match(/<img[^>]+width="383"[^>]*>/)?.[0] ?? "";
  const bannerTag =
    imgTag || chunk.match(/<img[^>]+class="img-fluid"[^>]*>/)?.[0] || "";
  const imgSrcRaw = bannerTag.match(/src="([^"]+)"/)?.[1];
  const imgAlt = bannerTag.match(/alt="([^"]*)"/)?.[1];
  const imgTitle = bannerTag.match(/title="([^"]*)"/)?.[1];
  const imgW = Number(bannerTag.match(/width="(\d+)"/)?.[1] ?? 383);
  const imgH = Number(bannerTag.match(/height="(\d+)"/)?.[1] ?? 214);

  const category = chunk.match(
    /<span class="c-blue[^"]*">([^<]+)<\/span>/,
  )?.[1];
  const titleHref = chunk.match(
    /<h3 class="title-h6[^"]*">[\s\S]*?<a[^>]*href="([^"]+)"/,
  )?.[1];
  const title = chunk.match(
    /<h3 class="title-h6[^"]*">[\s\S]*?<a[^>]*>([^<]+)/,
  )?.[1];
  const bodyMatchItem = chunk.match(/<p class="desc mb-0">([^<]+)/);
  const audioSrc = chunk.match(
    /<source[^>]*src="([^"]+\.mp3)"/,
  )?.[1];

  if (!titleHref || !imgSrcRaw) return null;

  const imgSrc = toLocalSrc(imgSrcRaw);
  const audioLocal = audioSrc ? toLocalSrc(audioSrc) : "";
  const slug = titleHref.split("/").pop() || `podcast-${index}`;

  return {
    id: `podcast-${slug.replace(/\W+/g, "-")}`,
    category: (category ?? "").trim(),
    title: (title ?? imgTitle ?? "").trim(),
    body: (bodyMatchItem?.[1] ?? "").trim(),
    href: titleHref,
    image: {
      id: `podcast-img-${slug.replace(/\W+/g, "-")}`,
      src: imgSrc,
      alt: (imgAlt ?? title ?? "").trim(),
      width: imgW,
      height: imgH,
    },
    audioSrc: audioLocal,
  };
};

const items = colChunks.map((chunk, i) => parseItem(chunk, i)).filter(Boolean);

const out = {
  heading: headingMatch?.[1]?.trim() ?? "Our Latest Podcast",
  body:
    bodyMatch?.[1]?.trim() ??
    "Listen to the latest tech news and trends we have discovered.",
  cta:
    ctaMatch != null
      ? {
          id: "podcasts-cta",
          label: (ctaLabelMatch?.[1] ?? "Listen Podcasts").trim(),
          href: ctaMatch[1],
        }
      : null,
  ctaArrowSrc: "/assets/img/arrow.svg",
  playBtnSrc: "/assets/img/podcast/play-btn.svg",
  backgroundSrc: "/assets/img/pod-bg.jpg",
  items,
};

const outPath = path.join(root, "src", "data", "en", "home", "podcasts.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${items.length} items)`);

const mirror = process.argv.includes("--mirror");
if (!mirror) {
  console.log("Run with --mirror to download assets");
  process.exit(0);
}

const base = "https://www.hyperlinkinfosystem.com";
const paths = new Set(
  [
    out.playBtnSrc,
    out.backgroundSrc,
    ...items.map((item) => item.image.src),
    ...items.map((item) => item.audioSrc),
  ].filter(Boolean),
);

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