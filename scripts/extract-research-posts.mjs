/**
 * Fills research-posts.json from reference/index.html (Research block).
 * Pass --mirror to download thumb images.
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
  /<!--Research-->([\s\S]*?)<!--Our Latest Podcast-->/,
);
if (!blockMatch) {
  throw new Error("Research block not found");
}
const block = blockMatch[1];

const introMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="desc mb-4 pb-2"[^>]*>([^<]+)<\/p>/,
);
const ctaMatch = block.match(
  /<a href="([^"]*research\.html)"[^>]*class="[^"]*a-btn/,
);
const ctaLabelMatch = block.match(/<span class="ms-3">([^<]+)<\/span>/);

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const swiperBlock =
  block.match(
    /<div class="swiper swiper-blogs-list">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/,
  )?.[1] ?? block;

const slideChunks = swiperBlock
  .split('<div class="swiper-slide">')
  .slice(1);

const parseSlide = (chunk, index) => {
  const href = chunk.match(/^[\s\S]*?<a href="([^"]+)"/)?.[1];
  if (!href) return null;

  const imgTag = chunk.match(/<img[^>]+>/)?.[0] ?? "";
  const imgSrcRaw = imgTag.match(/src="([^"]+)"/)?.[1];
  const imgAlt = imgTag.match(/alt="([^"]*)"/)?.[1];
  const imgTitle = imgTag.match(/title="([^"]*)"/)?.[1];
  const imgW = Number(imgTag.match(/width="(\d+)"/)?.[1] ?? 376);
  const imgH = Number(imgTag.match(/height="(\d+)"/)?.[1] ?? 526);
  const category = chunk.match(
    /<small class="c-red[^"]*">([^<]+)<\/small>/,
  )?.[1];
  const title = chunk.match(/<h3 class="title-h6[^"]*">([^<]+)<\/h3>/)?.[1];
  const excerptMatch = chunk.match(
    /<p class="desc mb-0">([\s\S]*?)<\/p>/,
  );
  const author = chunk.match(
    /<small class="[^"]*\bauthor\b[^"]*">([^<]+)<\/small>/,
  )?.[1];
  const readTime = chunk.match(
    /<small class="align-self-center c-gray">([^<]+)<\/small>/,
  )?.[1];

  const excerpt = (excerptMatch?.[1] ?? "").replace(/\s+/g, " ").trim();
  const imgSrc = toLocalSrc(imgSrcRaw ?? "");
  const slug = href.split("/").pop() || `research-${index}`;

  return {
    id: `research-${slug.replace(/\W+/g, "-")}`,
    title: (title ?? imgTitle ?? "").trim(),
    href,
    image: {
      id: `research-img-${slug.replace(/\W+/g, "-")}`,
      src: imgSrc,
      alt: (imgAlt ?? title ?? "").trim(),
      width: imgW,
      height: imgH,
    },
    category: category?.trim() ?? "",
    excerpt,
    author: (author ?? "").trim(),
    readTime: (readTime ?? "").trim(),
  };
};

const items = slideChunks
  .map((chunk, i) => parseSlide(chunk, i))
  .filter(Boolean);

const out = {
  heading: introMatch?.[1]?.trim() ?? "Research",
  body:
    bodyMatch?.[1]?.trim() ??
    "Our team of dedicated developers has provided well-researched articles that help to build future-ready organizations using technology innovation.",
  cta:
    ctaMatch != null
      ? {
          id: "research-posts-cta",
          label: (ctaLabelMatch?.[1] ?? "Get All Insights").trim(),
          href: ctaMatch[1],
        }
      : null,
  ctaArrowSrc: "/assets/img/arrow.svg",
  items,
};

const outPath = path.join(
  root,
  "src",
  "data",
  "en",
  "home",
  "research-posts.json",
);
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${items.length} items)`);

const mirror = process.argv.includes("--mirror");
if (!mirror) {
  console.log("Run with --mirror to download images");
  process.exit(0);
}

const base = "https://www.hyperlinkinfosystem.com";
const paths = new Set(items.map((item) => item.image.src).filter(Boolean));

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