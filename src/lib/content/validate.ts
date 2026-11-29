import type { AppLocale } from "@/i18n/routing";
import { HOME_SECTION_FILES } from "./sections";
import type { HomePageContent } from "@/types/content/home";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Structural checks only; does not validate non-empty marketing copy. */
export function assertHomePageShape(data: unknown): asserts data is HomePageContent {
  if (!isRecord(data)) {
    throw new Error("Home page content must be an object");
  }
  for (const key of [
    "meta",
    "contactBar",
    "navigation",
    "hero",
    "clientLogos",
    "aboutIntro",
    "aboutStats",
    "hireDevelopers",
    "servicesSection",
    "deliverProducts",
    "awards",
    "digitalTransform",
    "process",
    "partnershipModels",
    "industries",
    "caseStudies",
    "whoWeWorkWith",
    "testimonials",
    "mediaCoverage",
    "presenceStats",
    "blogPosts",
    "researchPosts",
    "podcasts",
    "cta",
    "footer",
  ] as const) {
    if (!(key in data)) {
      throw new Error(`Home page content missing key: ${key}`);
    }
  }
  if (!isRecord(data.meta) || typeof data.meta.title !== "string") {
    throw new Error("Invalid meta section");
  }
  const footer = data.footer;
  if (
    !isRecord(footer) ||
    !isRecord(footer.logo) ||
    !Array.isArray(footer.linkColumns) ||
    !Array.isArray(footer.offices) ||
    !isRecord(footer.newsletter) ||
    !isRecord(footer.copyright)
  ) {
    throw new Error("Invalid footer section");
  }
  const nav = data.navigation;
  if (
    !isRecord(nav) ||
    !isRecord(nav.logo) ||
    !Array.isArray(nav.items) ||
    !isRecord(nav.primaryCta) ||
    !isRecord(nav.contactLink)
  ) {
    throw new Error("Invalid navigation section");
  }
  const hero = data.hero;
  if (
    !isRecord(hero) ||
    typeof hero.headline !== "string" ||
    !Array.isArray(hero.rotatingCategories) ||
    typeof hero.categorySubline !== "string" ||
    !isRecord(hero.cta) ||
    !Array.isArray(hero.partners) ||
    !isRecord(hero.video) ||
    typeof hero.videoPhaseDurationMs !== "number" ||
    !Array.isArray(hero.slides) ||
    hero.slides.length < 1 ||
    !isRecord(hero.slider)
  ) {
    throw new Error("Invalid hero section");
  }
  for (const slide of hero.slides) {
    if (
      !isRecord(slide) ||
      typeof slide.id !== "string" ||
      typeof slide.theme !== "string" ||
      !isRecord(slide.rankLine) ||
      !isRecord(slide.cta) ||
      !isRecord(slide.image)
    ) {
      throw new Error("Invalid hero slide");
    }
  }
  const clientLogos = data.clientLogos;
  if (
    !isRecord(clientLogos) ||
    !Array.isArray(clientLogos.items) ||
    !isRecord(clientLogos.slider)
  ) {
    throw new Error("Invalid clientLogos section");
  }
  for (const item of clientLogos.items) {
    if (
      !isRecord(item) ||
      typeof item.id !== "string" ||
      typeof item.src !== "string" ||
      typeof item.alt !== "string"
    ) {
      throw new Error("Invalid client logo item");
    }
  }
  const aboutIntro = data.aboutIntro;
  if (
    !isRecord(aboutIntro) ||
    typeof aboutIntro.heading !== "string" ||
    !isRecord(aboutIntro.paragraph) ||
    typeof aboutIntro.paragraph.beforeCompany !== "string" ||
    typeof aboutIntro.paragraph.companyName !== "string" ||
    typeof aboutIntro.paragraph.afterCompany !== "string" ||
    !isRecord(aboutIntro.cta) ||
    typeof aboutIntro.ctaArrowSrc !== "string"
  ) {
    throw new Error("Invalid aboutIntro section");
  }
  const aboutStats = data.aboutStats;
  if (!isRecord(aboutStats) || !Array.isArray(aboutStats.stats)) {
    throw new Error("Invalid aboutStats section");
  }
  for (const stat of aboutStats.stats) {
    if (
      !isRecord(stat) ||
      typeof stat.id !== "string" ||
      typeof stat.value !== "string" ||
      typeof stat.label !== "string" ||
      !isRecord(stat.icon) ||
      typeof stat.icon.src !== "string"
    ) {
      throw new Error("Invalid aboutStats item");
    }
  }
  const hireDevelopers = data.hireDevelopers;
  if (
    !isRecord(hireDevelopers) ||
    typeof hireDevelopers.eyebrow !== "string" ||
    typeof hireDevelopers.heading !== "string" ||
    typeof hireDevelopers.body !== "string" ||
    !isRecord(hireDevelopers.cta) ||
    typeof hireDevelopers.cta.id !== "string" ||
    typeof hireDevelopers.cta.label !== "string" ||
    typeof hireDevelopers.cta.href !== "string" ||
    typeof hireDevelopers.ctaArrowSrc !== "string"
  ) {
    throw new Error("Invalid hireDevelopers section");
  }
  const services = data.servicesSection;
  if (
    !isRecord(services) ||
    typeof services.heading !== "string" ||
    typeof services.body !== "string" ||
    typeof services.ctaArrowSrc !== "string" ||
    typeof services.panelBackgroundSrc !== "string" ||
    !Array.isArray(services.tabs)
  ) {
    throw new Error("Invalid servicesSection");
  }
  for (const tab of services.tabs) {
    if (
      !isRecord(tab) ||
      typeof tab.id !== "string" ||
      typeof tab.themeClass !== "string" ||
      typeof tab.panelTitle !== "string" ||
      typeof tab.panelHref !== "string" ||
      typeof tab.body !== "string" ||
      !isRecord(tab.icon) ||
      !Array.isArray(tab.linkColumns)
    ) {
      throw new Error("Invalid servicesSection tab");
    }
  }
}

export function assertLocaleFilesPresent(locale: AppLocale): void {
  if (!HOME_SECTION_FILES.length) {
    throw new Error("No home section files configured");
  }
  void locale;
}