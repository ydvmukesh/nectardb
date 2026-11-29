import Image from "next/image";
import type { HomeAboutStats, HomeHireDevelopers } from "@/types/content/home";
import { HireDevelopersSection } from "./HireDevelopersSection";

type CompanyAboutUsSectionProps = {
  stats: HomeAboutStats;
  hireDevelopers: HomeHireDevelopers;
};

function statItemMarginClass(index: number): string {
  if (index < 3) {
    return "mb-4 md:mb-5";
  }
  if (index < 5) {
    return "mb-4";
  }
  return "";
}

/** Reference: `<div class="container-fluid about-us">` + `.row.justify-content-between.g-0` */
export function CompanyAboutUsSection({
  stats,
  hireDevelopers,
}: CompanyAboutUsSectionProps) {
  return (
    <section
      className="about-us w-full min-w-0 overflow-x-clip"
      aria-label="About us statistics and hiring"
    >
      <div className="grid grid-cols-12 justify-between gap-0">
        {stats.image ? (
          <div className="col-span-12 mb-8 text-right pe-ref-12 lg:mb-0 lg:col-span-5 xl:col-span-5 2xl:col-span-6">
            <div className="relative min-h-80 w-full lg:min-h-[28rem] lg:h-full">
              <Image
                src={stats.image.src}
                alt={stats.image.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority={false}
              />
            </div>
          </div>
        ) : null}

        <div className="col-span-12 ps-ref-12 lg:col-span-7 xl:col-span-7 2xl:col-span-6">
          <div className="bg-surface-muted px-2 py-4 md:p-4 lg:p-5">
            <div className="grid grid-cols-12 gap-x-6 gap-y-0">
              {stats.stats.map((item, index) => (
                <div
                  key={item.id}
                  className={[
                    "col-span-6 text-center md:col-span-4",
                    statItemMarginClass(index),
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <Image
                    src={item.icon.src}
                    alt={item.icon.alt}
                    width={item.icon.width ?? 55}
                    height={item.icon.height ?? 55}
                    className="mx-auto size-14 object-contain"
                    loading="lazy"
                  />
                  <h3 className="mt-3 mb-1 text-title-5 font-bold text-ink">
                    {item.value}
                  </h3>
                  <span className="text-sm leading-snug text-ink">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-12 gap-x-6 gap-y-0">
            {stats.banner ? (
              <div className="col-span-12 mt-4 md:col-span-6 lg:col-span-12 lg:mt-4 xl:col-span-6">
                <div className="flex h-full items-center justify-center bg-black">
                  <Image
                    src={stats.banner.src}
                    alt={stats.banner.alt}
                    width={stats.banner.width ?? 400}
                    height={stats.banner.height ?? 160}
                    className="h-auto w-full max-w-md self-center object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            ) : null}

            <div className="col-span-12 mt-4 md:col-span-6 lg:col-span-12 lg:mt-4 xl:col-span-6">
              <HireDevelopersSection content={hireDevelopers} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}