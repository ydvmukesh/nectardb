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
  const deliver = data.deliverProducts;
  if (
    !isRecord(deliver) ||
    typeof deliver.heading !== "string" ||
    typeof deliver.subheading !== "string" ||
    !Array.isArray(deliver.categories)
  ) {
    throw new Error("Invalid deliverProducts section");
  }
  for (const category of deliver.categories) {
    if (
      !isRecord(category) ||
      typeof category.id !== "string" ||
      typeof category.number !== "string" ||
      typeof category.title !== "string" ||
      typeof category.cornerNumber !== "string" ||
      !Array.isArray(category.tools)
    ) {
      throw new Error("Invalid deliverProducts category");
    }
    for (const tool of category.tools) {
      if (
        !isRecord(tool) ||
        typeof tool.id !== "string" ||
        typeof tool.name !== "string" ||
        typeof tool.tag !== "string" ||
        typeof tool.logoSrc !== "string" ||
        typeof tool.scorePercent !== "number"
      ) {
        throw new Error("Invalid deliverProducts tool");
      }
    }
  }
  const aws = deliver.awsBanner;
  if (aws !== null && (!isRecord(aws) || typeof aws.src !== "string")) {
    throw new Error("Invalid deliverProducts awsBanner");
  }
  const awards = data.awards;
  if (
    !isRecord(awards) ||
    typeof awards.heading !== "string" ||
    typeof awards.body !== "string" ||
    typeof awards.backgroundSrc !== "string" ||
    !Array.isArray(awards.tiles)
  ) {
    throw new Error("Invalid awards section");
  }
  for (const tile of awards.tiles) {
    if (!isRecord(tile) || typeof tile.id !== "string" || typeof tile.kind !== "string") {
      throw new Error("Invalid awards tile");
    }
    if (tile.kind === "featured") {
      if (typeof tile.title !== "string" || typeof tile.body !== "string") {
        throw new Error("Invalid awards featured tile");
      }
    } else if (tile.kind === "badge") {
      if (!isRecord(tile.image) || typeof tile.image.src !== "string") {
        throw new Error("Invalid awards badge tile");
      }
    } else {
      throw new Error("Invalid awards tile kind");
    }
  }
  const digital = data.digitalTransform;
  if (
    !isRecord(digital) ||
    typeof digital.heading !== "string" ||
    typeof digital.body !== "string" ||
    typeof digital.backgroundSrc !== "string" ||
    typeof digital.prevArrowSrc !== "string" ||
    typeof digital.nextArrowSrc !== "string" ||
    typeof digital.nextCtaLabel !== "string" ||
    !Array.isArray(digital.slides)
  ) {
    throw new Error("Invalid digitalTransform section");
  }
  for (const slide of digital.slides) {
    if (
      !isRecord(slide) ||
      typeof slide.id !== "string" ||
      typeof slide.title !== "string" ||
      typeof slide.body !== "string" ||
      !isRecord(slide.image) ||
      typeof slide.image.src !== "string"
    ) {
      throw new Error("Invalid digitalTransform slide");
    }
  }
  const process = data.process;
  if (
    !isRecord(process) ||
    typeof process.heading !== "string" ||
    typeof process.body !== "string" ||
    typeof process.prevArrowSrc !== "string" ||
    typeof process.nextArrowSrc !== "string" ||
    !Array.isArray(process.steps)
  ) {
    throw new Error("Invalid process section");
  }
  for (const step of process.steps) {
    if (
      !isRecord(step) ||
      typeof step.id !== "string" ||
      typeof step.number !== "string" ||
      typeof step.title !== "string" ||
      typeof step.body !== "string" ||
      typeof step.themeClass !== "string" ||
      typeof step.slideBackgroundSrc !== "string"
    ) {
      throw new Error("Invalid process step");
    }
  }
  const partnership = data.partnershipModels;
  if (
    !isRecord(partnership) ||
    typeof partnership.heading !== "string" ||
    typeof partnership.body !== "string" ||
    typeof partnership.exploreIconSrc !== "string" ||
    typeof partnership.dotsPatternSrc !== "string" ||
    !Array.isArray(partnership.cards)
  ) {
    throw new Error("Invalid partnershipModels section");
  }
  for (const card of partnership.cards) {
    if (
      !isRecord(card) ||
      typeof card.id !== "string" ||
      typeof card.title !== "string" ||
      typeof card.body !== "string" ||
      typeof card.href !== "string" ||
      typeof card.stripeClass !== "string"
    ) {
      throw new Error("Invalid partnershipModels card");
    }
  }

  const industries = data.industries;
  if (
    !isRecord(industries) ||
    typeof industries.heading !== "string" ||
    typeof industries.body !== "string" ||
    typeof industries.ctaArrowSrc !== "string" ||
    !Array.isArray(industries.slides)
  ) {
    throw new Error("Invalid industries section");
  }
  if (industries.cta != null) {
    if (
      !isRecord(industries.cta) ||
      typeof industries.cta.id !== "string" ||
      typeof industries.cta.label !== "string" ||
      typeof industries.cta.href !== "string"
    ) {
      throw new Error("Invalid industries cta");
    }
  }
  for (const slide of industries.slides) {
    if (
      !isRecord(slide) ||
      typeof slide.id !== "string" ||
      typeof slide.title !== "string" ||
      typeof slide.body !== "string" ||
      typeof slide.href !== "string" ||
      !isRecord(slide.image) ||
      typeof slide.image.id !== "string" ||
      typeof slide.image.src !== "string" ||
      typeof slide.image.alt !== "string"
    ) {
      throw new Error("Invalid industries slide");
    }
  }

  const caseStudies = data.caseStudies;
  if (
    !isRecord(caseStudies) ||
    typeof caseStudies.heading !== "string" ||
    typeof caseStudies.body !== "string" ||
    typeof caseStudies.ctaArrowSrc !== "string" ||
    typeof caseStudies.prevArrowSrc !== "string" ||
    typeof caseStudies.nextArrowSrc !== "string" ||
    typeof caseStudies.nextCtaLabel !== "string" ||
    !Array.isArray(caseStudies.items)
  ) {
    throw new Error("Invalid caseStudies section");
  }
  if (caseStudies.cta != null) {
    if (
      !isRecord(caseStudies.cta) ||
      typeof caseStudies.cta.id !== "string" ||
      typeof caseStudies.cta.label !== "string" ||
      typeof caseStudies.cta.href !== "string"
    ) {
      throw new Error("Invalid caseStudies cta");
    }
  }
  for (const item of caseStudies.items) {
    if (
      !isRecord(item) ||
      typeof item.id !== "string" ||
      typeof item.title !== "string" ||
      typeof item.body !== "string" ||
      typeof item.href !== "string" ||
      (item.textVariant !== "light" && item.textVariant !== "dark") ||
      !isRecord(item.logo) ||
      !isRecord(item.image) ||
      !isRecord(item.imageMobile) ||
      !Array.isArray(item.technologies)
    ) {
      throw new Error("Invalid caseStudies item");
    }
  }

  const who = data.whoWeWorkWith;
  if (
    !isRecord(who) ||
    typeof who.heading !== "string" ||
    typeof who.body !== "string" ||
    typeof who.backgroundSrc !== "string" ||
    !isRecord(who.contactCard) ||
    typeof who.contactCard.eyebrow !== "string" ||
    typeof who.contactCard.title !== "string" ||
    typeof who.contactCard.body !== "string" ||
    typeof who.contactCard.ctaArrowSrc !== "string" ||
    !Array.isArray(who.segments)
  ) {
    throw new Error("Invalid whoWeWorkWith section");
  }
  if (who.contactCard.cta != null) {
    if (
      !isRecord(who.contactCard.cta) ||
      typeof who.contactCard.cta.id !== "string" ||
      typeof who.contactCard.cta.label !== "string" ||
      typeof who.contactCard.cta.href !== "string"
    ) {
      throw new Error("Invalid whoWeWorkWith contact cta");
    }
  }
  for (const segment of who.segments) {
    if (
      !isRecord(segment) ||
      typeof segment.id !== "string" ||
      typeof segment.number !== "string" ||
      typeof segment.title !== "string" ||
      typeof segment.body !== "string"
    ) {
      throw new Error("Invalid whoWeWorkWith segment");
    }
  }

  const testimonials = data.testimonials;
  if (
    !isRecord(testimonials) ||
    typeof testimonials.heading !== "string" ||
    typeof testimonials.body !== "string" ||
    typeof testimonials.ratingImageSrc !== "string" ||
    typeof testimonials.locationLabel !== "string" ||
    !Array.isArray(testimonials.items)
  ) {
    throw new Error("Invalid testimonials section");
  }
  for (const item of testimonials.items) {
    if (
      !isRecord(item) ||
      typeof item.id !== "string" ||
      typeof item.projectName !== "string" ||
      typeof item.quote !== "string" ||
      typeof item.ratingLabel !== "string" ||
      typeof item.authorName !== "string" ||
      typeof item.authorRole !== "string" ||
      typeof item.location !== "string" ||
      typeof item.flagSrc !== "string" ||
      typeof item.avatarSrc !== "string"
    ) {
      throw new Error("Invalid testimonials item");
    }
  }

  const mediaCoverage = data.mediaCoverage;
  if (
    !isRecord(mediaCoverage) ||
    typeof mediaCoverage.heading !== "string" ||
    typeof mediaCoverage.body !== "string" ||
    typeof mediaCoverage.ctaArrowSrc !== "string" ||
    !Array.isArray(mediaCoverage.logos)
  ) {
    throw new Error("Invalid mediaCoverage section");
  }
  if (mediaCoverage.cta != null) {
    if (
      !isRecord(mediaCoverage.cta) ||
      typeof mediaCoverage.cta.id !== "string" ||
      typeof mediaCoverage.cta.label !== "string" ||
      typeof mediaCoverage.cta.href !== "string"
    ) {
      throw new Error("Invalid mediaCoverage cta");
    }
  }
  for (const logo of mediaCoverage.logos) {
    if (
      !isRecord(logo) ||
      typeof logo.id !== "string" ||
      typeof logo.src !== "string" ||
      typeof logo.alt !== "string"
    ) {
      throw new Error("Invalid mediaCoverage logo");
    }
  }

  const presenceStats = data.presenceStats;
  if (
    !isRecord(presenceStats) ||
    typeof presenceStats.heading !== "string" ||
    typeof presenceStats.body !== "string" ||
    typeof presenceStats.backgroundSrc !== "string" ||
    !Array.isArray(presenceStats.stats)
  ) {
    throw new Error("Invalid presenceStats section");
  }
  for (const stat of presenceStats.stats) {
    if (
      !isRecord(stat) ||
      typeof stat.id !== "string" ||
      typeof stat.value !== "string" ||
      typeof stat.label !== "string" ||
      typeof stat.iconSrc !== "string" ||
      typeof stat.iconAlt !== "string"
    ) {
      throw new Error("Invalid presenceStats item");
    }
  }

  const blogPosts = data.blogPosts;
  if (
    !isRecord(blogPosts) ||
    typeof blogPosts.heading !== "string" ||
    typeof blogPosts.body !== "string" ||
    typeof blogPosts.ctaArrowSrc !== "string" ||
    !Array.isArray(blogPosts.items)
  ) {
    throw new Error("Invalid blogPosts section");
  }
  if (blogPosts.cta != null) {
    if (
      !isRecord(blogPosts.cta) ||
      typeof blogPosts.cta.id !== "string" ||
      typeof blogPosts.cta.label !== "string" ||
      typeof blogPosts.cta.href !== "string"
    ) {
      throw new Error("Invalid blogPosts cta");
    }
  }
  for (const post of blogPosts.items) {
    if (
      !isRecord(post) ||
      typeof post.id !== "string" ||
      typeof post.title !== "string" ||
      typeof post.href !== "string" ||
      typeof post.category !== "string" ||
      typeof post.publishedAt !== "string" ||
      typeof post.excerpt !== "string" ||
      typeof post.readTime !== "string" ||
      typeof post.views !== "string" ||
      !isRecord(post.image) ||
      typeof post.image.id !== "string" ||
      typeof post.image.src !== "string" ||
      typeof post.image.alt !== "string"
    ) {
      throw new Error("Invalid blogPosts item");
    }
  }

  const researchPosts = data.researchPosts;
  if (
    !isRecord(researchPosts) ||
    typeof researchPosts.heading !== "string" ||
    typeof researchPosts.body !== "string" ||
    typeof researchPosts.ctaArrowSrc !== "string" ||
    !Array.isArray(researchPosts.items)
  ) {
    throw new Error("Invalid researchPosts section");
  }
  if (researchPosts.cta != null) {
    if (
      !isRecord(researchPosts.cta) ||
      typeof researchPosts.cta.id !== "string" ||
      typeof researchPosts.cta.label !== "string" ||
      typeof researchPosts.cta.href !== "string"
    ) {
      throw new Error("Invalid researchPosts cta");
    }
  }
  for (const post of researchPosts.items) {
    if (
      !isRecord(post) ||
      typeof post.id !== "string" ||
      typeof post.title !== "string" ||
      typeof post.href !== "string" ||
      typeof post.category !== "string" ||
      typeof post.excerpt !== "string" ||
      typeof post.author !== "string" ||
      typeof post.readTime !== "string" ||
      !isRecord(post.image) ||
      typeof post.image.id !== "string" ||
      typeof post.image.src !== "string" ||
      typeof post.image.alt !== "string"
    ) {
      throw new Error("Invalid researchPosts item");
    }
  }

  const podcasts = data.podcasts;
  if (
    !isRecord(podcasts) ||
    typeof podcasts.heading !== "string" ||
    typeof podcasts.body !== "string" ||
    typeof podcasts.ctaArrowSrc !== "string" ||
    typeof podcasts.playBtnSrc !== "string" ||
    typeof podcasts.backgroundSrc !== "string" ||
    !Array.isArray(podcasts.items)
  ) {
    throw new Error("Invalid podcasts section");
  }
  if (podcasts.cta != null) {
    if (
      !isRecord(podcasts.cta) ||
      typeof podcasts.cta.id !== "string" ||
      typeof podcasts.cta.label !== "string" ||
      typeof podcasts.cta.href !== "string"
    ) {
      throw new Error("Invalid podcasts cta");
    }
  }
  for (const item of podcasts.items) {
    if (
      !isRecord(item) ||
      typeof item.id !== "string" ||
      typeof item.category !== "string" ||
      typeof item.title !== "string" ||
      typeof item.body !== "string" ||
      typeof item.href !== "string" ||
      typeof item.audioSrc !== "string" ||
      !isRecord(item.image) ||
      typeof item.image.id !== "string" ||
      typeof item.image.src !== "string" ||
      typeof item.image.alt !== "string"
    ) {
      throw new Error("Invalid podcasts item");
    }
  }

  const cta = data.cta;
  if (
    !isRecord(cta) ||
    typeof cta.eyebrow !== "string" ||
    typeof cta.heading !== "string" ||
    typeof cta.body !== "string" ||
    typeof cta.ctaArrowSrc !== "string" ||
    typeof cta.backgroundSrc !== "string"
  ) {
    throw new Error("Invalid cta section");
  }
  if (cta.cta != null) {
    if (
      !isRecord(cta.cta) ||
      typeof cta.cta.id !== "string" ||
      typeof cta.cta.label !== "string" ||
      typeof cta.cta.href !== "string"
    ) {
      throw new Error("Invalid cta link");
    }
  }
}

export function assertLocaleFilesPresent(locale: AppLocale): void {
  if (!HOME_SECTION_FILES.length) {
    throw new Error("No home section files configured");
  }
  void locale;
}