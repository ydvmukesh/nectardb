import "server-only";

import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { AppLocale } from "@/i18n/routing";
import type { HomePageContent } from "@/types/content/home";
import { HOME_SECTION_FILES, type HomeSectionFile } from "./sections";
import { withBrandLogo } from "./brand-assets";
import { assertHomePageShape } from "./validate";

const dataRoot = path.join(process.cwd(), "src", "data");

function sectionPath(locale: AppLocale, section: HomeSectionFile): string {
  return path.join(dataRoot, locale, "home", `${section}.json`);
}

async function readSection<T>(locale: AppLocale, section: HomeSectionFile): Promise<T> {
  const file = await readFile(sectionPath(locale, section), "utf8");
  return JSON.parse(file) as T;
}

/** Loads per-section JSON and merges into {@link HomePageContent}. */
export async function loadHomePageFromDisk(locale: AppLocale): Promise<HomePageContent> {
  "use cache";
  cacheLife("max");

  const entries = await Promise.all(
    HOME_SECTION_FILES.map(async (file) => {
      const data = await readSection<unknown>(locale, file);
      return [file, data] as const;
    }),
  );

  const merged = Object.fromEntries(entries) as Record<string, unknown>;

  const content: HomePageContent = {
    meta: merged.meta as HomePageContent["meta"],
    contactBar: merged["contact-bar"] as HomePageContent["contactBar"],
    navigation: merged.navigation as HomePageContent["navigation"],
    hero: merged.hero as HomePageContent["hero"],
    clientLogos: merged["client-logos"] as HomePageContent["clientLogos"],
    aboutIntro: merged["about-intro"] as HomePageContent["aboutIntro"],
    aboutStats: merged["about-stats"] as HomePageContent["aboutStats"],
    hireDevelopers: merged["hire-developers"] as HomePageContent["hireDevelopers"],
    servicesSection: merged["services-section"] as HomePageContent["servicesSection"],
    deliverProducts: merged["deliver-products"] as HomePageContent["deliverProducts"],
    awards: merged.awards as HomePageContent["awards"],
    digitalTransform: merged["digital-transform"] as HomePageContent["digitalTransform"],
    process: merged.process as HomePageContent["process"],
    partnershipModels: merged["partnership-models"] as HomePageContent["partnershipModels"],
    industries: merged.industries as HomePageContent["industries"],
    caseStudies: merged["case-studies"] as HomePageContent["caseStudies"],
    whoWeWorkWith: merged["who-we-work-with"] as HomePageContent["whoWeWorkWith"],
    testimonials: merged.testimonials as HomePageContent["testimonials"],
    mediaCoverage: merged["media-coverage"] as HomePageContent["mediaCoverage"],
    presenceStats: merged["presence-stats"] as HomePageContent["presenceStats"],
    blogPosts: merged["blog-posts"] as HomePageContent["blogPosts"],
    researchPosts: merged["research-posts"] as HomePageContent["researchPosts"],
    podcasts: merged.podcasts as HomePageContent["podcasts"],
    cta: merged.cta as HomePageContent["cta"],
    footer: merged.footer as HomePageContent["footer"],
  };

  content.navigation = {
    ...content.navigation,
    logo: withBrandLogo(content.navigation.logo),
  };
  content.footer = {
    ...content.footer,
    logo: withBrandLogo(content.footer.logo),
  };

  assertHomePageShape(content);
  return content;
}