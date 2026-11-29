import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Suspense } from "react";
import { contentRepository } from "@/lib/content/repository";
import type { AppLocale } from "@/i18n/routing";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { ClientLogosSection } from "@/components/sections/home/ClientLogosSection";
import { CompanyOverviewSection } from "@/components/sections/home/CompanyOverviewSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  const home = await contentRepository.getHomePage(locale as AppLocale);
  return {
    title: home.meta.title,
    description: home.meta.description || undefined,
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const home = await contentRepository.getHomePage(locale as AppLocale);

  return (
    <main className="w-full overflow-x-clip">
      <HeroSection hero={home.hero} />
      <Suspense
        fallback={
          <section className="h-[5.25rem] w-full pt-5" aria-hidden />
        }
      >
        <ClientLogosSection content={home.clientLogos} />
      </Suspense>
      <CompanyOverviewSection
        intro={home.aboutIntro}
        stats={home.aboutStats}
        hireDevelopers={home.hireDevelopers}
      />
      <ServicesSection content={home.servicesSection} />
    </main>
  );
}