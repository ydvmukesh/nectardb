import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Suspense } from "react";
import { contentRepository } from "@/lib/content/repository";
import type { AppLocale } from "@/i18n/routing";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { CaseStudiesSection } from "@/components/sections/home/CaseStudiesSection";
import { ClientLogosSection } from "@/components/sections/home/ClientLogosSection";
import { DigitalTransformSection } from "@/components/sections/home/DigitalTransformSection";
import { CompanyOverviewSection } from "@/components/sections/home/CompanyOverviewSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { AwardsSection } from "@/components/sections/home/AwardsSection";
import { DeliverProductsSection } from "@/components/sections/home/DeliverProductsSection";
import { IndustriesSection } from "@/components/sections/home/IndustriesSection";
import { PartnershipModelsSection } from "@/components/sections/home/PartnershipModelsSection";
import { ProcessWeFollowSection } from "@/components/sections/home/ProcessWeFollowSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { WhoWeWorkWithSection } from "@/components/sections/home/WhoWeWorkWithSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { MediaCoverageSection } from "@/components/sections/home/MediaCoverageSection";
import { PresenceStatsSection } from "@/components/sections/home/PresenceStatsSection";
import { BlogPostsSection } from "@/components/sections/home/BlogPostsSection";
import { ResearchPostsSection } from "@/components/sections/home/ResearchPostsSection";
import { PodcastsSection } from "@/components/sections/home/PodcastsSection";
import { HomeCtaSection } from "@/components/sections/home/HomeCtaSection";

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
      <DeliverProductsSection content={home.deliverProducts} />
      <AwardsSection content={home.awards} />
      <Suspense
        fallback={
          <section className="min-h-[24rem] w-full" aria-hidden />
        }
      >
        <DigitalTransformSection content={home.digitalTransform} />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[28rem] w-full" aria-hidden />
        }
      >
        <ProcessWeFollowSection content={home.process} />
      </Suspense>
      <PartnershipModelsSection content={home.partnershipModels} />
      <Suspense
        fallback={
          <section className="min-h-[28rem] w-full" aria-hidden />
        }
      >
        <IndustriesSection content={home.industries} />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[32rem] w-full" aria-hidden />
        }
      >
        <CaseStudiesSection content={home.caseStudies} />
      </Suspense>
      <WhoWeWorkWithSection content={home.whoWeWorkWith} />
      <Suspense
        fallback={
          <section className="min-h-[28rem] w-full" aria-hidden />
        }
      >
        <TestimonialsSection content={home.testimonials} />
      </Suspense>
      <MediaCoverageSection content={home.mediaCoverage} />
      <PresenceStatsSection content={home.presenceStats} />
      <Suspense
        fallback={
          <section className="min-h-[28rem] w-full" aria-hidden />
        }
      >
        <BlogPostsSection content={home.blogPosts} />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[28rem] w-full" aria-hidden />
        }
      >
        <ResearchPostsSection content={home.researchPosts} />
      </Suspense>
      <Suspense
        fallback={
          <section className="min-h-[28rem] w-full" aria-hidden />
        }
      >
        <PodcastsSection content={home.podcasts} />
      </Suspense>
      <HomeCtaSection content={home.cta} />
    </main>
  );
}