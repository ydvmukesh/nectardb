import { contentRepository } from "@/lib/content/repository";
import type { AppLocale } from "@/i18n/routing";
import { SiteHeader } from "./SiteHeader";

type SiteHeaderLoaderProps = {
  locale: AppLocale;
  overlayTone?: boolean;
};

export async function SiteHeaderLoader({
  locale,
  overlayTone = false,
}: SiteHeaderLoaderProps) {
  const home = await contentRepository.getHomePage(locale);
  return (
    <SiteHeader
      contactBar={home.contactBar}
      navigation={home.navigation}
      overlayTone={overlayTone}
    />
  );
}