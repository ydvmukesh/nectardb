/**
 * Extract Services mega menu tabs from reference/index.html into navigation.json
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
  /class="p-0 dropdown-menu services-menu">([\s\S]*?)<\/div>\s*<\/div>\s*<li class="me-3">\s*<div class="dropdown"><span class="a-main-title[^>]*>Hire/s,
);
if (!menuMatch) {
  throw new Error("services-menu block not found");
}
const menuHtml = menuMatch[1];

const sidebarRegex =
  /href="([^"]*)"[^>]*onmouseover='openCity\(event, "([^"]+)"\)'[^>]*>\s*<span[^>]*>([^<]+)<\/span>/g;
const tabsMeta = [];
let m;
while ((m = sidebarRegex.exec(menuHtml)) !== null) {
  const href = m[1].replace(/javascript:void\(0\)/, "");
  tabsMeta.push({
    panelId: m[2],
    href: href.startsWith("http") ? href : href || undefined,
    label: m[3].trim(),
  });
}

function panelHtml(id) {
  const re = new RegExp(
    `<div class="tabcontent" id="${id}"[^>]*>([\\s\\S]*?)</div>\\s*(?=<div class="tabcontent"|</div>\\s*</div>\\s*<div class="col-12 col-md-4)`,
  );
  const hit = menuHtml.match(re);
  return hit?.[1] ?? "";
}

function parsePanel(block, meta) {
  const titleMatch = block.match(
    /<span\s+class="[^"]*title-h5[^"]*"[^>]*>([\s\S]*?)<\/span>/,
  );
  const descMatch = block.match(
    /<p class="mb-0 desc mt-1">([\s\S]*?)<\/p>/,
  );
  const title = titleMatch
    ? titleMatch[1].replace(/\s+/g, " ").trim()
    : meta.label.startsWith("Cloud")
      ? "Cloud Technologies"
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
      id: `svc-${meta.panelId}-${i++}`,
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
    title,
    description,
    href:
      meta.href && !meta.href.startsWith("javascript")
        ? meta.href
        : links[0]?.href ?? "https://www.hyperlinkinfosystem.com/services.html",
    links,
  };
}

const tabs = tabsMeta.map((meta) => parsePanel(panelHtml(meta.panelId), meta));

const nav = JSON.parse(fs.readFileSync(navPath, "utf8"));
const servicesIdx = nav.items.findIndex((i) => i.id === "services");
if (servicesIdx === -1) {
  throw new Error("services item missing");
}

nav.items[servicesIdx].mega = {
  type: "tabs",
  bannerHref: "https://www.hyperlinkinfosystem.com/contact.html",
  bannerImage: "/assets/img/header-right-banner.jpg",
  tabs,
};

nav.items[servicesIdx].children = tabs.map((tab) => ({
  id: `m-${tab.id}`,
  label: tab.label,
  href: tab.href,
  children: tab.links.map((l) => ({
    id: `m-${l.id}`,
    label: l.label,
    href: l.href,
  })),
}));

const order = ["about", "ai", "services", "hire", "industries", "case-study", "resources"];
nav.items.sort(
  (a, b) => order.indexOf(a.id) - order.indexOf(b.id) || a.id.localeCompare(b.id),
);

fs.writeFileSync(navPath, `${JSON.stringify(nav, null, 2)}\n`);

console.log(`Services tabs: ${tabs.length}`, tabs.map((t) => t.label).join(", "));