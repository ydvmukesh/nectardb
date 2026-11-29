/**
 * Fills testimonials.json from reference/index.html.
 * Pass --mirror to download assets referenced in the JSON to public/.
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
  /<!--What Our Clients Say-->([\s\S]*?)<!--Media Coverage-->/,
);
if (!blockMatch) {
  throw new Error("testimonials block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(/<h2[^>]*>([^<]+)<\/h2>/);
const bodyMatch = block.match(
  /<p class="desc mb-0[^"]*"[^>]*>([^<]+)<\/p>/,
);

const toLocalSrc = (src) => {
  const pathOnly = src.replace(/^https:\/\/www\.hyperlinkinfosystem\.com/, "");
  return pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
};

const slideParts = block
  .split('<div class="swiper-slide">')
  .slice(1)
  .map((chunk) => chunk.split("</div> </div> </div> </div>")[0] ?? chunk);

const parseSlide = (chunk, index) => {
  const avatarMatch = chunk.match(
    /<img src="([^"]+)" class="me-3" width="60px"[^>]*alt="([^"]*)"/,
  );
  const projectMatch = chunk.match(
    /<h3 class="title-h6[^"]*"[^>]*>([^<]+)<\/h3>/,
  );
  const ratingLabel = chunk.match(
    /<span class="align-self-center rating-txt">([^<]+)<\/span>/,
  )?.[1];
  const quoteMatch = chunk.match(
    /<p class="desc my-4[^"]* qoute-txt[^"]*">([^<]*)<\/p>/,
  );

  const footerRows = [...chunk.matchAll(/<div class="row">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g)];
  const footer = footerRows.at(-1)?.[1] ?? chunk;

  const authorName = footer.match(
    /<p class="desc font-w-600 mb-0">([^<]+)<\/p>/,
  )?.[1];
  const authorRole = footer.match(/<span class="font-w-300">([^<]+)<\/span>/)?.[1];
  const flagMatch = footer.match(
    /<img class="align-self-center me-1"[^>]*src="([^"]+)"[^>]*alt="([^"]*)"/,
  );
  const location = footer.match(
    /<div class="d-flex"><img[^>]+>\s*<span class="desc font-w-600">([^<]+)<\/span>/,
  )?.[1];

  if (!projectMatch || !quoteMatch) return null;

  const logoSrc = toLocalSrc(avatarMatch?.[1] ?? "");
  const idBase = path.basename(logoSrc).replace(/\W+/g, "-") || `testimonial-${index}`;

  return {
    id: `testimonial-${idBase}`,
    projectName: projectMatch[1].trim(),
    quote: quoteMatch[1].trim(),
    ratingLabel: ratingLabel?.trim() ?? "5.0 Ratings",
    authorName: authorName?.trim() ?? "",
    authorRole: authorRole?.trim() ?? "",
    location: location?.trim() ?? "",
    flagSrc: flagMatch ? toLocalSrc(flagMatch[1]) : "",
    avatarSrc: logoSrc,
  };
};

const items = slideParts
  .map((chunk, i) => parseSlide(chunk, i))
  .filter(Boolean);

const out = {
  heading: headingMatch?.[1]?.trim() ?? "What Our Clients Say",
  body:
    bodyMatch?.[1]?.trim() ??
    "Collection of responses we have got so far by delivering exceptional solutions.",
  ratingImageSrc: "/assets/img/rating.svg",
  locationLabel: "Country",
  items,
};

const outPath = path.join(root, "src", "data", "en", "home", "testimonials.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${items.length} items)`);

const mirror = process.argv.includes("--mirror");
if (!mirror) {
  console.log("Run with --mirror to download assets to public/");
  process.exit(0);
}

const base = "https://www.hyperlinkinfosystem.com";
const paths = new Set([
  out.ratingImageSrc,
  "/assets/img/clients-say/qoute.svg",
  ...items.flatMap((item) => [item.avatarSrc, item.flagSrc].filter(Boolean)),
]);

async function downloadFile(relativePath) {
  if (!relativePath) return;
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