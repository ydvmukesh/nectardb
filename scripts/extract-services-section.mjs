import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(
  path.join(root, "reference", "index.html"),
  "utf8",
);

const blockMatch = html.match(
  /<!--All Services -->([\s\S]*?)<div class="container p-b-80 deliver-products">/,
);
if (!blockMatch) {
  throw new Error("All Services block not found");
}
const block = blockMatch[1];

const headingMatch = block.match(
  /title-h4"[^>]*>([^<]+)<\/h2>/,
);
const introMatch = block.match(
  /<p class="desc mb-4"[^>]*>([^<]+)<\/p>/,
);
const ctaMatch = block.match(
  /services\.html"[^>]*>[\s\S]*?<img[^>]*src="([^"]+)"[^>]*>\s*([^<]+)</,
);

const tabPattern =
  /href=#([a-z0-9-]+-tab)\s+class="[^"]*\s+([a-z-]+-dev-tab|[a-z-]+-solutions-tab)"[\s\S]*?src="([^"]+)"[^>]*>\s*<span[^>]*>([^<]+)<\/span>\s*<span[^>]*>([^<]+)<\/span>/gi;

const tabs = [];
let m;
while ((m = tabPattern.exec(block)) !== null) {
  const panelId = m[1].replace(/-tab$/, "");
  const id = m[1];
  tabs.push({
    id,
    themeClass: m[2],
    titlePrimary: m[4].trim(),
    titleSecondary: m[5].trim(),
    iconSrc: m[3],
    panelId,
  });
}

function panelFor(id) {
  const paneRe = new RegExp(
    `tab-pane[^>]*\\bid=${id}\\b([\\s\\S]*?)(?=tab-pane|<div class="container p-b-80)`,
    "i",
  );
  const paneMatch = block.match(paneRe);
  if (!paneMatch) return null;
  const pane = paneMatch[1];
  const titleMatch = pane.match(/<h3[^>]*>([^<]+)<\/h3>/);
  const hrefMatch = pane.match(/<a href="([^"]+)">\s*<h3/);
  const bodyMatch = pane.match(/<p class=desc>([^<]+)</);
  const linkMatches = [...pane.matchAll(/<a href="([^"]+)"[^>]*class=desc>([^<]+)</g)];
  const links = linkMatches.map((lm, i) => ({
    id: `${id}-link-${i}`,
    label: lm[2].trim(),
    href: lm[1],
  }));
  const hasTwoCols = pane.includes('col-6 col-md-6');
  let linkColumns;
  if (hasTwoCols) {
    const mid = Math.ceil(links.length / 2);
    linkColumns = [links.slice(0, mid), links.slice(mid)];
  } else {
    linkColumns = [links];
  }
  return {
    panelTitle: titleMatch?.[1]?.trim() ?? "",
    panelHref: hrefMatch?.[1] ?? "",
    body: bodyMatch?.[1]?.trim() ?? "",
    linkColumns,
  };
}

const TAB_BG = {
  "mobile-app-dev-tab": "mobile-app-dev-tab.jpg",
  "web-dev-tab": "web-dev-tab.jpg",
  "ecommerce-dev-tab": "ecommerce-dev-tab.jpg",
  "blockchain-dev-tab": "blockchain-dev-tab.jpg",
  "game-dev-tab": "game-dev-tab.jpg",
  "salesforce-dev-tab": "salesforce-dev-tab.jpg",
  "ai-ml-dev-tab": "ai-ml-dev-tab.jpg",
  "iot-dev-tab": "iot-dev-tab.jpg",
};

const fullTabs = tabs.map((tab) => {
  const panel = panelFor(tab.id);
  const iconFile = path.basename(tab.iconSrc.replace(/\?.*$/, ""));
  return {
    id: tab.id,
    themeClass: tab.themeClass,
    titlePrimary: tab.titlePrimary,
    titleSecondary: tab.titleSecondary,
    icon: {
      id: `icon-${tab.id}`,
      src: `/assets/img/services/${iconFile}`,
      alt: tab.titlePrimary,
      width: 30,
      height: 30,
    },
    tabBackgroundSrc: `/assets/img/services/${TAB_BG[tab.themeClass] ?? "mobile-app-dev-tab.jpg"}`,
    panelTitle: panel?.panelTitle ?? "",
    panelHref: panel?.panelHref ?? "",
    body: panel?.body ?? "",
    linkColumns: panel?.linkColumns ?? [[]],
  };
});

const output = {
  heading: headingMatch?.[1]?.trim() ?? "",
  body: introMatch?.[1]?.trim() ?? "",
  cta: ctaMatch
    ? {
        id: "explore-services",
        label: ctaMatch[2].trim(),
        href: "https://www.hyperlinkinfosystem.com/services.html",
      }
    : null,
  ctaArrowSrc: "/assets/img/arrow.svg",
  panelBackgroundSrc: "/assets/img/services/mobile-app-dev-serv-bg.jpg",
  tabs: fullTabs,
};

const outPath = path.join(root, "src", "data", "en", "home", "services-section.json");
fs.writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`);
console.log(`Wrote ${fullTabs.length} tabs to ${outPath}`);