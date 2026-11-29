/**
 * Extract Industries mega menu from reference/index.html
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

const industriesMarker = "Rendering Industry Specific Solutions";
const markerPos = html.indexOf(industriesMarker);
if (markerPos === -1) {
  throw new Error("Industries intro title not found in reference HTML");
}
const menuOpen = '<div class="p-0 dropdown-menu industries-menu">';
const menuStart = html.lastIndexOf(menuOpen, markerPos);
if (menuStart === -1) {
  throw new Error("industries-menu block not found");
}
const caseStudyLi = html.indexOf(
  '<li><a href="https://www.hyperlinkinfosystem.com/case-study"',
  menuStart,
);
if (caseStudyLi === -1) {
  throw new Error("case-study nav anchor not found after industries menu");
}
const menuHtml = html.slice(menuStart + menuOpen.length, caseStudyLi);

const introTitleMatch = menuHtml.match(
  /<span class="font-w-600 mb-2 title-h5">([\s\S]*?)<\/span>/,
);
const introBodyMatch = menuHtml.match(
  /<p class="mb-0 desc mt-0">([\s\S]*?)(?:<\/p>|<div class="h-100)/,
);

const introTitle = introTitleMatch
  ? introTitleMatch[1].replace(/\s+/g, " ").trim()
  : "Top IT Company Rendering Industry Specific Solutions";
let introBody = introBodyMatch
  ? introBodyMatch[1].replace(/\s+/g, " ").trim()
  : "";
introBody = introBody.replace(/\s*<\/div>\s*$/i, "").trim();

const linkRe =
  /<a\s+href="([^"]+)"[^>]*>[\s\S]*?<span[^>]*class="font-w-600"[^>]*>([^<]+)<\/span>[\s\S]*?<p class="desc[^"]*">([\s\S]*?)<\/p>[\s\S]*?<\/a>/g;

const links = [];
let m;
let i = 0;
while ((m = linkRe.exec(menuHtml)) !== null) {
  links.push({
    id: `ind-${i++}`,
    label: m[2].trim(),
    href: m[1],
    description: m[3].replace(/\s+/g, " ").trim(),
  });
}

const nav = JSON.parse(fs.readFileSync(navPath, "utf8"));
const idx = nav.items.findIndex((item) => item.id === "industries");
if (idx === -1) {
  throw new Error("industries item missing");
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
  id: `m-${link.id}`,
  label: link.label,
  href: link.href,
}));

fs.writeFileSync(navPath, `${JSON.stringify(nav, null, 2)}\n`);

console.log(`Industries links: ${links.length}`);