/**
 * One-off extractor: contact-bar + navigation skeleton from reference/index.html
 * Output: src/data/en/home/contact-bar.json, navigation.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(root, "..", "reference", "index.html"), "utf8");
const base = "https://www.hyperlinkinfosystem.com";

const contactBar = {
  phones: [
    {
      id: "in",
      countryCode: "IN",
      number: "+91 8000-161-161",
      tel: "+918000161161",
      flagSrc: "/assets/img/ind-flag.svg",
      flagAlt: "india",
    },
    {
      id: "us",
      countryCode: "US",
      number: "+1 (309)791-4105",
      tel: "+13097914105",
      flagSrc: "/assets/img/us-flag.svg",
      flagAlt: "usa",
    },
    {
      id: "uk",
      countryCode: "UK",
      number: "+44 20 3287 9060",
      tel: "+442032879060",
      flagSrc: "/assets/img/uk-flag.svg",
      flagAlt: "uk",
    },
  ],
  actions: [
    {
      id: "press-release",
      label: "Press Release",
      href: `${base}/press-releases.html`,
    },
    {
      id: "book-call",
      label: "Book A Call",
      href: `${base}/book-a-call`,
    },
  ],
};

function richLinksFromBlock(block, prefix) {
  const re =
    /<a[^>]+href="([^"]+)"[^>]*>[\s\S]*?<span\s+class="font-w-600">([^<]+)<\/span>[\s\S]*?<p class="desc cust-t-pad[^"]*">([^<]+)/gi;
  const links = [];
  let m;
  let i = 0;
  while ((m = re.exec(block)) !== null) {
    links.push({
      id: `${prefix}-${i++}`,
      label: m[2].trim(),
      href: m[1],
      description: m[3].trim(),
    });
  }
  return links;
}

const aboutSidebar = richLinksFromBlock(
  html.match(/about-us-menu[\s\S]*?bg-light cust-p-5">([\s\S]*?)<\/div>\s*<\/div>\s*<div class="col-12 col-xl-8/)?.[1] ?? "",
  "about-side",
);

const aiIntroMatch = html.match(
  /Top AI & ML Development Company \| Custom AI Solutions<\/span>\s*<p class="mb-0 desc mt-0">([^<]+)/,
);
const aiGridBlock = html.match(
  /industries-menu[\s\S]*?<div class="row g-0">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<div class="col-12 col-md-4 col-lg-3/,
);
const aiLinks = richLinksFromBlock(aiGridBlock?.[1] ?? "", "ai");

const navigation = {
  logo: {
    id: "logo",
    src: "/assets/img/logo.svg",
    alt: "hyperlink infosystem",
    width: 153,
    height: 50,
  },
  homeHref: `${base}/`,
  contactLink: {
    id: "contact",
    label: "Contact Us",
    href: `${base}/contact.html`,
  },
  primaryCta: {
    id: "quote",
    label: "Get A Free Quote",
    href: `${base}/contact.html`,
  },
  mobilePhones: contactBar.phones.map((p) => ({
    id: p.id,
    label: p.number,
    tel: p.tel,
    flagSrc: p.flagSrc,
    flagAlt: p.flagAlt,
  })),
  mobileSocial: [
    { id: "fb", src: "/assets/img/fb-icon.svg", alt: "facebook", href: "https://www.facebook.com/Hyperlink-infosystem-140449209446270/", width: 30, height: 30 },
    { id: "tw", src: "/assets/img/tw-icon.svg", alt: "twitter", href: "https://twitter.com/hyperlinkinfo", width: 30, height: 30 },
    { id: "insta", src: "/assets/img/insta-icon.svg", alt: "instagram", href: "https://www.instagram.com/hyperlink_infosystem/", width: 30, height: 30 },
    { id: "in", src: "/assets/img/in-icon.svg", alt: "linkedin", href: "https://www.linkedin.com/company/hyperlinkinfosystem", width: 30, height: 30 },
    { id: "yt", src: "/assets/img/yt-icon.svg", alt: "youtube", href: "https://www.youtube.com/channel/UC1-3xlMsMK-47ew6WfbLqsQ", width: 30, height: 30 },
    { id: "tp", src: "/assets/img/tp-icon.svg", alt: "top app development companies", href: "https://topappdevelopmentcompanies.com/", width: 30, height: 30 },
  ],
  items: [
    {
      id: "about",
      label: "About Us",
      mega: {
        type: "about",
        sidebar: aboutSidebar,
        promoTitle: "We're the Top #1 IT Company Contributing towards a Smart World!",
        promoBody:
          "From websites to applications, along with the latest software technologies, we can make up all kinds of successful solutions.",
        emailLabel: "E-mail",
        email: "info@hyperlinkinfosystem.com",
        offices: [
          { id: "in", label: "India Office", tel: "+918000161161", display: "+91 8000 161161", flagSrc: "/assets/img/ind-flag.svg", flagAlt: "india" },
          { id: "us", label: "USA Office", tel: "+13097914105", display: "+1 (309)791-4105", flagSrc: "/assets/img/us-flag.svg", flagAlt: "usa" },
          { id: "uk", label: "UK Office", tel: "+442032879060", display: "+44 20 3287 9060", flagSrc: "/assets/img/uk-flag.svg", flagAlt: "uk" },
        ],
        bannerHref: `${base}/contact.html`,
        bannerImage: "/assets/img/header-right-banner.jpg",
      },
      children: aboutSidebar.map((l) => ({
        id: `m-${l.id}`,
        label: l.label,
        href: l.href,
      })),
    },
    {
      id: "ai",
      label: "AI",
      mega: {
        type: "grid",
        introTitle: "Top AI & ML Development Company | Custom AI Solutions",
        introBody: aiIntroMatch?.[1]?.trim() ?? "",
        links: aiLinks,
        bannerHref: `${base}/contact.html`,
        bannerImage: "/assets/img/header-right-banner.jpg",
      },
      children: aiLinks.map((l) => ({ id: `m-${l.id}`, label: l.label, href: l.href })),
    },
    {
      id: "case-study",
      label: "Case Study",
      href: `${base}/case-study`,
    },
    {
      id: "contact-nav",
      label: "Contact Us",
      href: `${base}/contact.html`,
    },
  ],
};

// Append mobile-only resource children under a resources item
navigation.items.splice(navigation.items.length - 1, 0, {
  id: "resources",
  label: "Our Resources",
  href: `${base}/blog.html`,
  children: [
    { id: "res-blog", label: "Latest Blogs", href: `${base}/blog.html` },
    { id: "res-research", label: "Research", href: `${base}/research.html` },
    { id: "res-media", label: "Media Coverage", href: `${base}/media-coverage.html` },
    { id: "res-press", label: "Press Release", href: `${base}/press-releases.html` },
    { id: "res-podcast", label: "Podcast", href: `${base}/podcast` },
  ],
});

const outDir = path.join(root, "..", "src", "data", "en", "home");
fs.writeFileSync(path.join(outDir, "contact-bar.json"), JSON.stringify(contactBar, null, 2) + "\n");
fs.writeFileSync(path.join(outDir, "navigation.json"), JSON.stringify(navigation, null, 2) + "\n");
console.log("Wrote en header JSON", { aboutSidebar: aboutSidebar.length, aiLinks: aiLinks.length });