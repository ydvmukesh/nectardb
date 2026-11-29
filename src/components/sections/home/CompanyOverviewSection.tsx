import type {
  HomeAboutIntro,
  HomeAboutStats,
  HomeHireDevelopers,
} from "@/types/content/home";
import { CompanyAboutUsSection } from "./CompanyAboutUsSection";
import { CompanyOverviewIntro } from "./CompanyOverviewIntro";

export type CompanyOverviewSectionProps = {
  intro: HomeAboutIntro;
  stats: HomeAboutStats;
  hireDevelopers: HomeHireDevelopers;
};

/**
 * Phase 7 — two reference blocks in order:
 * 1. `CompanyOverviewIntro` — insight-block (text row)
 * 2. `CompanyAboutUsSection` — about-us (images you shared)
 */
export function CompanyOverviewSection({
  intro,
  stats,
  hireDevelopers,
}: CompanyOverviewSectionProps) {
  return (
    <div className="w-full min-w-0 overflow-x-clip">
      <CompanyOverviewIntro intro={intro} />
      <CompanyAboutUsSection stats={stats} hireDevelopers={hireDevelopers} />
    </div>
  );
}