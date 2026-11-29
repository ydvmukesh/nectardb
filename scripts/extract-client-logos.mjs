import fs from "node:fs";
import path from "node:path";

const html = fs.readFileSync(
  path.join("reference", "index.html"),
  "utf8",
);
const start = html.indexOf("swiper-client-logos");
const slice = html.slice(start, start + 8000);
const imgRe = /<img[^>]+>/g;
const items = [];
let match;
while ((match = imgRe.exec(slice))) {
  const tag = match[0];
  const src = tag.match(/src="([^"]+)"/)?.[1];
  const alt = tag.match(/alt="([^"]*)"/)?.[1] ?? "";
  const width = Number(tag.match(/width="(\d+)"/)?.[1] ?? 120);
  const height = Number(tag.match(/height="(\d+)"/)?.[1] ?? 60);
  if (!src || !src.includes("/clients/") && !src.includes("gmr-group")) {
    if (!src?.includes("gmr-group")) continue;
  }
  const basename = src.split("/").pop().replace(/\?.*$/, "");
  const id = basename.replace(/\.[^.]+$/, "").replace(/\./g, "-");
  items.push({
    id,
    src: src.includes("gmr-group")
      ? "/assets/img/gmr-group.png"
      : `/assets/img/clients/${basename}`,
    alt,
    width,
    height,
  });
  if (items.length >= 20) break;
}

const out = {
  slider: {
    loop: true,
    autoplayDelayMs: 2000,
    spaceBetween: 0,
    slidesPerView: {
      default: 2,
      sm: 2,
      md: 4,
      lg: 6,
      xl: 7,
    },
  },
  items,
};

const dest = path.join("src", "data", "en", "home", "client-logos.json");
fs.writeFileSync(dest, JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote ${items.length} logos to ${dest}`);