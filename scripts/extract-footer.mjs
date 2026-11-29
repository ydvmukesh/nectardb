/**
 * Extract footer content from reference/index.html → src/data/en/home/footer.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(
  path.join(root, "..", "reference", "index.html"),
  "utf8",
);
const outPath = path.join(root, "..", "src", "data", "en", "home", "footer.json");

const footerStart = html.indexOf("<footer class=bg-black>");
const footerEnd = html.indexOf("</footer>", footerStart);
if (footerStart === -1 || footerEnd === -1) {
  throw new Error("footer block not found");
}
const block = html.slice(footerStart, footerEnd);

const colRe =
  /<h4 class="mb-4 font-w-600 title-h6">([^<]+)<\/h4><ul class=list-unstyled>([\s\S]*?)<\/ul>/g;

const linkColumns = [];
let col;
let colIndex = 0;
while ((col = colRe.exec(block)) !== null) {
  const title = col[1].trim();
  if (title === "Quick Links") {
    break;
  }
  const linksHtml = col[2];
  const linkRe = /<a href="([^"]+)">([^<]+)<\/a>/g;
  const links = [];
  let lm;
  let i = 0;
  while ((lm = linkRe.exec(linksHtml)) !== null) {
    links.push({
      id: `footer-col-${colIndex}-link-${i++}`,
      label: lm[2].trim(),
      href: lm[1],
    });
  }
  linkColumns.push({
    id: `footer-col-${colIndex}`,
    title,
    links,
  });
  colIndex += 1;
}

const quickMatch = block.match(
  /<h4 class="mb-4 font-w-600 title-h6">Quick Links<\/h4><ul class="list-unstyled mb-0">([\s\S]*?)<\/ul>/,
);
const quickLinks = { id: "quick-links", title: "Quick Links", links: [] };
if (quickMatch) {
  const linkRe = /<a href="([^"]+)"([^>]*)>([^<]+)<\/a>/g;
  let lm;
  let i = 0;
  while ((lm = linkRe.exec(quickMatch[1])) !== null) {
    quickLinks.links.push({
      id: `quick-${i++}`,
      label: lm[3].trim(),
      href: lm[1],
    });
  }
}

/** Reference footer office cards (HTML structure varies; keep static). */
const offices = [
  {
    id: "in",
    title: "INDIA (HQ)",
    address:
      "C-106/B, Ganesh Meridian, Opp. Gujarat High Court, S. G. Highway, Ahmedabad, Gujarat, 380061",
    phone: "+91 8000-161161",
    tel: "+918000161161",
    mapImage: {
      id: "map-in",
      src: "/assets/img/india-map.png",
      alt: "india",
      width: 125,
      height: 125,
    },
  },
  {
    id: "us",
    title: "Usa Office",
    address:
      "One World Trade Center, 285 Fulton Street suite 8500, New York, NY 10007, United States.",
    phone: "+1 (309)791-4105",
    tel: "+13097914105",
    mapImage: {
      id: "map-us",
      src: "/assets/img/usa-map.png",
      alt: "Usa Office",
      width: 125,
      height: 125,
    },
  },
  {
    id: "uk",
    title: "Uk Office",
    address:
      "Level 30, The Leadenhall Building, 122 Leadenhall Street, London EC3V 4AB",
    phone: "+44 20 3287 9060",
    tel: "+442032879060",
    mapImage: {
      id: "map-uk",
      src: "/assets/img/uk-map.png",
      alt: "Uk Office",
      width: 125,
      height: 125,
    },
  },
  {
    id: "ca",
    title: "Canada Office",
    address:
      "151 Yonge Street, 11th Floor, Toronto, Ontario, M5C 2W7, Canada",
    phone: "+1 (309)791-4105",
    tel: "+13097914105",
    mapImage: {
      id: "map-ca",
      src: "/assets/img/canada-map.png",
      alt: "Canada Office",
      width: 125,
      height: 125,
    },
  },
];

const footer = {
  logo: {
    id: "footer-logo",
    src: "/assets/img/logo.svg",
    alt: "Hyperlink InfoSystem",
    width: 153,
    height: 50,
  },
  tagline:
    "Top IT Consulting Company Delivering Custom Innovative Solutions",
  socialHeading: "Social Media",
  socialBody: "Don't Miss To Follow Us On Our Social Networks Accounts.",
  socialLinks: [
    {
      id: "fb",
      src: "/assets/img/fb.svg",
      alt: "facebook",
      href: "https://www.facebook.com/Hyperlink-infosystem-140449209446270/",
      width: 35,
      height: 35,
    },
    {
      id: "tw",
      src: "/assets/img/tw.svg",
      alt: "twitter",
      href: "https://x.com/hyperlinkinfo",
      width: 35,
      height: 35,
    },
    {
      id: "in",
      src: "/assets/img/in.svg",
      alt: "linkedin",
      href: "https://www.linkedin.com/company/hyperlinkinfosystem",
      width: 35,
      height: 35,
    },
    {
      id: "insta",
      src: "/assets/img/insta.svg",
      alt: "instagram",
      href: "https://www.instagram.com/hyperlinkinfosystem_/",
      width: 35,
      height: 35,
    },
    {
      id: "yt",
      src: "/assets/img/yt.svg",
      alt: "youtube",
      href: "https://www.youtube.com/channel/UC1-3xlMsMK-47ew6WfbLqsQ",
      width: 35,
      height: 35,
    },
  ],
  linkColumns,
  offices,
  quickLinks,
  newsletter: {
    heading: "Subscribe To Our Newsletter",
    body: "Stay updated with latest technology trends.",
    placeholder: "Enter Your Email",
    submitLabel: "Submit",
    emailRequired: "Please enter your email",
    emailInvalid: "Please enter a valid email",
  },
  copyright: {
    year: 2026,
    brand: {
      id: "brand",
      label: "Hyperlink InfoSystem",
      href: "https://www.hyperlinkinfosystem.com/",
    },
    rightsSuffix: " | All Rights Reserved.",
  },
};

fs.writeFileSync(outPath, `${JSON.stringify(footer, null, 2)}\n`);
console.log(
  `Footer: ${linkColumns.length} columns, ${offices.length} offices, ${quickLinks.links.length} quick links`,
);