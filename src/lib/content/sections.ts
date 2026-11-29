/** Home page section JSON filenames (without locale prefix). */
export const HOME_SECTION_FILES = [
  "meta",
  "contact-bar",
  "navigation",
  "hero",
  "client-logos",
  "about-intro",
  "about-stats",
  "services-section",
  "deliver-products",
  "awards",
  "digital-transform",
  "process",
  "partnership-models",
  "industries",
  "case-studies",
  "who-we-work-with",
  "testimonials",
  "media-coverage",
  "presence-stats",
  "blog-posts",
  "research-posts",
  "podcasts",
  "cta",
  "footer",
] as const;

export type HomeSectionFile = (typeof HOME_SECTION_FILES)[number];