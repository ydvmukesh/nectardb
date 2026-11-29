import { contentRepository } from "@/lib/content/repository";
import type { AppLocale } from "@/i18n/routing";
import { Footer } from "./Footer";

type SiteFooterLoaderProps = {
  locale: AppLocale;
};

export async function SiteFooterLoader({ locale }: SiteFooterLoaderProps) {
  const home = await contentRepository.getHomePage(locale);
  return <Footer data={home.footer} />;
}