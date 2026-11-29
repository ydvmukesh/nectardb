/**
 * Extracts about-intro + about-stats from reference/index.html into en JSON.
 * Run: node scripts/extract-about-overview.mjs
 */
import fs from "node:fs";
import path from "node:path";

const html = fs.readFileSync(path.join("reference", "index.html"), "utf8");

const insightStart = html.indexOf('class="container p-tb-80 insight-block"');
const insightSlice = html.slice(insightStart, insightStart + 2500);
const heading = insightSlice.match(
  /<h2[^>]*>([\s\S]*?)<\/h2>/,
)?.[1]
  .replace(/\s+/g, " ")
  .trim();
const bodyMatch = insightSlice.match(/<p class="desc[^"]*">([\s\S]*?)<\/p>/);
const bodyHtml = bodyMatch?.[1] ?? "";
const parts = bodyHtml.split(/<b>|<\/b>/);
const beforeCompany = (parts[0] ?? "").trim();
const companyName = (parts[1] ?? "").trim();
const afterCompany = (parts[2] ?? "").trim();
const ctaLabel = insightSlice.match(/>\s*([^<]+)\s*<\/a>/)?.[1]?.trim() ?? "About Us";
const ctaHref =
  insightSlice.match(/href="([^"]+who-we-are[^"]*)"/)?.[1] ?? "/who-we-are.html";

const aboutIntro = {
  heading,
  paragraph: { beforeCompany, companyName, afterCompany },
  cta: { id: "about-us", label: ctaLabel, href: ctaHref },
  ctaArrowSrc: "/assets/img/arrow.svg",
};

const statIconNames = [
  "years-of-experience-icn",
  "mobile-apps-developed-icn",
  "websites-developed-icn",
  "ratings-on-clutch-icn",
  "app-downloads-icn",
  "dedicated-developers-icn",
];

const statsBlock = html.slice(
  html.indexOf("container-fluid about-us"),
  html.indexOf("<!--All Services"),
);
const statRegex =
  /<img[^>]+src="[^"]*\/([^"/]+-icn\.svg)"[^>]*alt="([^"]*)"[^>]*>[\s\S]*?<h3[^>]*>([^<]+)<\/h3><span[^>]*>([^<]*)<\/span>/g;
const stats = [];
let m;
while ((m = statRegex.exec(statsBlock))) {
  const filename = m[1];
  const id = filename.replace(".svg", "").replace(/-icn$/, "");
  stats.push({
    id: id.replace(/-/g, "-"),
    value: m[3].trim(),
    label: m[4].trim(),
    icon: {
      id: filename.replace(".svg", ""),
      src: `/assets/img/about/${filename}`,
      alt: m[2].trim(),
      width: 55,
      height: 55,
    },
  });
}

const aboutStats = {
  image: {
    id: "about-us-photo",
    src: "/assets/img/about-us-2.jpg",
    alt: "Company team",
    width: 800,
    height: 900,
  },
  stats: stats.length ? stats : undefined,
  banner: {
    id: "cmmi-ml3",
    src: "/assets/img/cmmi-ml3-banner.jpg",
    alt: "CMMI ML3 certification",
    width: 400,
    height: 160,
  },
  hireCta: null,
};

if (!aboutStats.stats) {
  aboutStats.stats = statIconNames.map((name) => ({
    id: name.replace("-icn", ""),
    value: "—",
    label: name,
    icon: {
      id: name.replace(".svg", ""),
      src: `/assets/img/about/${name}.svg`,
      alt: name,
      width: 55,
      height: 55,
    },
  }));
}

const outDir = path.join("src", "data", "en", "home");
fs.writeFileSync(
  path.join(outDir, "about-intro.json"),
  `${JSON.stringify(aboutIntro, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(outDir, "about-stats.json"),
  `${JSON.stringify(aboutStats, null, 2)}\n`,
);
console.log("Wrote about-intro.json and about-stats.json");