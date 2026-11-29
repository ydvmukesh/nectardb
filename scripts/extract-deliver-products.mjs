import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<div class="container p-b-80 deliver-products">([\s\S]*?)<\/div>\s*\n\s*<!--awards-->/,
);
if (!blockMatch) {
  throw new Error("deliver-products block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(
  /<h2[^>]*>([^<]+)<\/h2>/,
);
const subMatch = block.match(
  /<p class="mb-0 desc">([^<]+)<\/p>/,
);

const awsMatch = block.match(
  /<img[^>]*certified_by_aws\.jpg"[^>]*alt="([^"]*)"[^>]*width="(\d+)"/,
);
const awsWebpMatch = block.match(
  /certified_by_aws\.webp/,
);

const categoryRe =
  /<div class="section-block">([\s\S]*?)<div class="corner-num">(\d+)<\/div>\s*<\/div>/g;

const categories = [];
let cm;
while ((cm = categoryRe.exec(block)) !== null) {
  const inner = cm[1];
  const cornerNumber = cm[2];
  const catNumMatch = inner.match(/<p class="cat-num">([^<]+)<\/p>/);
  const catTitleMatch = inner.match(
    /<p class="cat-title">([\s\S]*?)<\/p>/,
  );
  const title = (catTitleMatch?.[1] ?? "")
    .replace(/<br\s*\/?>/gi, "\n")
    .trim();
  const id = `category-${cornerNumber}`;

  const toolRe =
    /<div class="tool-row">[\s\S]*?src="([^"]+)"[^>]*alt="([^"]*)"[\s\S]*?<div class="t-name">([^<]+)<\/div><div class="t-tag">([^<]+)<\/div>[\s\S]*?data-pct="(\d+)"/g;
  const tools = [];
  let tm;
  let ti = 0;
  while ((tm = toolRe.exec(inner)) !== null) {
    const src = tm[1].replace(
      /^https:\/\/www\.hyperlinkinfosystem\.com/,
      "",
    );
    tools.push({
      id: `${id}-tool-${ti}`,
      name: tm[3].trim(),
      tag: tm[4].trim(),
      logoSrc: src.startsWith("/") ? src : `/${src}`,
      scorePercent: Number(tm[5], 10),
    });
    ti += 1;
  }

  categories.push({
    id,
    number: catNumMatch?.[1]?.trim() ?? "",
    title,
    cornerNumber,
    tools,
  });
}

const out = {
  heading: headingMatch?.[1]?.trim() ?? "",
  subheading: subMatch?.[1]?.trim() ?? "",
  categories,
  awsBanner: awsMatch
    ? {
        id: "aws-certified-banner",
        src: "/assets/img/certified_by_aws.jpg",
        alt: awsMatch[1],
        width: Number(awsMatch[2], 10),
        ...(awsWebpMatch
          ? { srcWebp: "/assets/img/certified_by_aws.webp" }
          : {}),
      }
    : null,
};

const outPath = path.join(root, "src", "data", "en", "home", "deliver-products.json");
fs.writeFileSync(outPath, `${JSON.stringify(out, null, 2)}\n`);
console.log(`Wrote ${outPath} (${categories.length} categories)`);