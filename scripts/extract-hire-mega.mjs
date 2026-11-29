/**
 * Extract Hire Resources mega menu from reference/index.html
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

const menuMatch = html.match(
  /class="p-0 dropdown-menu hire-res-menu">([\s\S]*?)<\/div>\s*<\/div>\s*<li class="me-3">\s*<div class="dropdown"><span[^>]*>Industries/s,
);
if (!menuMatch) {
  throw new Error("hire-res-menu block not found");
}
const menuHtml = menuMatch[1];

const sidebarRegex =
  /href="([^"]+)"[^>]*onmouseover='openHire\(event, "([^"]+)"\)'[^>]*>\s*<span[^>]*>([^<]+)<\/span>\s*<p class="desc[^"]*">([\s\S]*?)<\/p>/g;

const tabsMeta = [];
let m;
while ((m = sidebarRegex.exec(menuHtml)) !== null) {
  tabsMeta.push({
    panelId: m[2],
    href: m[1],
    label: m[3].replace(/\s+/g, " ").trim(),
    sidebarDescription: m[4].replace(/\s+/g, " ").trim(),
  });
}

function panelHtml(id) {
  const re = new RegExp(
    `<div class="tabcontent2" id="${id}"[^>]*>([\\s\\S]*?)</div>\\s*(?=<div class="tabcontent2"|</div>\\s*</div>\\s*<div class="col-12 col-md-4)`,
  );
  return menuHtml.match(re)?.[1] ?? "";
}

function parsePanel(block, meta) {
  const titleMatch = block.match(
    /<span\s+class="[^"]*title-h5[^"]*"[^>]*>([\s\S]*?)<\/span>/,
  );
  const descMatch = block.match(/<p class="mb-0 desc mt-1">([\s\S]*?)<\/p>/);
  const title = titleMatch
    ? titleMatch[1].replace(/\s+/g, " ").trim()
    : meta.label;
  const description = descMatch
    ? descMatch[1].replace(/\s+/g, " ").trim()
    : "";

  const links = [];
  const linkRe = /<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let lm;
  let i = 0;
  while ((lm = linkRe.exec(block)) !== null) {
    const label = lm[2].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (!label) continue;
    links.push({
      id: `hire-${meta.panelId}-${i++}`,
      label,
      href: lm[1],
    });
  }

  const id = meta.panelId
    .replace(/tab$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    id: id || meta.panelId.toLowerCase(),
    label: meta.label,
    sidebarDescription: meta.sidebarDescription,
    title,
    description,
    href: meta.href,
    links,
  };
}

const tabs = tabsMeta.map((meta) => parsePanel(panelHtml(meta.panelId), meta));

const nav = JSON.parse(fs.readFileSync(navPath, "utf8"));
const hireIdx = nav.items.findIndex((i) => i.id === "hire");
if (hireIdx === -1) {
  throw new Error("hire item missing");
}

nav.items[hireIdx].mega = {
  type: "tabs",
  bannerHref: "https://www.hyperlinkinfosystem.com/contact.html",
  bannerImage: "/assets/img/header-right-banner.jpg",
  tabs,
};

nav.items[hireIdx].children = tabs.map((tab) => ({
  id: `m-${tab.id}`,
  label: tab.label,
  href: tab.href,
  children: tab.links.map((l) => ({
    id: `m-${l.id}`,
    label: l.label,
    href: l.href,
  })),
}));

fs.writeFileSync(navPath, `${JSON.stringify(nav, null, 2)}\n`);

console.log(`Hire tabs: ${tabs.length}`, tabs.map((t) => t.label).join(", "));