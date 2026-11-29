import "server-only";

import type { AppLocale } from "@/i18n/routing";
import type { HomePageContent } from "@/types/content/home";
import { loadHomePageFromDisk } from "./local";

export interface ContentRepository {
  getHomePage(locale: AppLocale): Promise<HomePageContent>;
}

/** Local JSON implementation; swap for API adapter without changing consumers. */
export const contentRepository: ContentRepository = {
  getHomePage: (locale) => loadHomePageFromDisk(locale),
};