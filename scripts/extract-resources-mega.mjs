/**
 * Extract Resources mega menu from reference/index.html
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(
  path.join(root, "..", "reference", "index.html"),
  "utf8",
);
const navPath = path.join(root, "..", "src", "data", "en", "home", "navigation.json");

const menuOpen = '<div class="p-0 dropdown-menu resources-menu">';
const menuStart = html.indexOf(menuOpen);
if (menuStart === -1) {
  throw new Error("resources-menu block not found");
}
const contactLi = html.indexOf(
  '<li><a href="https://www.hyperlinkinfosystem.com/contact.html" class="a-main-title me-3">Contact Us</a>',
  menuStart,
);
if (contactLi === -1) {
  throw new Error("Contact Us nav anchor not found after resources menu");
}
const menuHtml = html.slice(menuStart + menuOpen.length, contactLi);

const introTitleMatch = menuHtml.match(
  /<span class="font-w-600 mb-2 title-h5">([\s\S]*?)<\/span>/,
);
const introBodyMatch = menuHtml.match(
  /<p class="mb-0 desc mt-0">([\s\S]*?)(?:<\/p>|<div class="h-100)/,
);

const introTitle = introTitleMatch
  ? introTitleMatch[1].replace(/\s+/g, " ").trim()
  : "Explore More";
let introBody = introBodyMatch
  ? introBodyMatch[1].replace(/\s+/g, " ").trim()
  : "";
introBody = introBody.replace(/\s*<\/div>\s*$/i, "").trim();

const linkRe =
  /<a\s+href="([^"]+)"[^>]*>[\s\S]*?<span[^>]*class="font-w-600"[^>]*>([^<]+)<\/span>[\s\S]*?<p class="desc[^"]*">([\s\S]*?)<\/p>[\s\S]*?<\/a>/g;

const links = [];
let m;
while ((m = linkRe.exec(menuHtml)) !== null) {
  const slug = m[2].trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
  links.push({
    id: `res-${slug}`,
    label: m[2].trim(),
    href: m[1],
    description: m[3].replace(/\s+/g, " ").trim(),
  });
}

const nav = JSON.parse(fs.readFileSync(navPath, "utf8"));
const idx = nav.items.findIndex((item) => item.id === "resources");
if (idx === -1) {
  throw new Error("resources item missing");
}

nav.items[idx].mega = {
  type: "grid",
  introTitle,
  introBody,
  bannerHref: "https://www.hyperlinkinfosystem.com/contact.html",
  bannerImage: "/assets/img/header-right-banner.jpg",
  links,
};

nav.items[idx].children = links.map((link) => ({
  id: link.id,
  label: link.label,
  href: link.href,
}));

fs.writeFileSync(navPath, `${JSON.stringify(nav, null, 2)}\n`);

console.log(`Resources links: ${links.length}`);