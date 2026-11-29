"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { HomeServicesSection } from "@/types/content/home";

type ServicesTabsProps = {
  content: Pick<HomeServicesSection, "tabs" | "panelBackgroundSrc">;
};

export function ServicesTabs({ content }: ServicesTabsProps) {
  const baseId = useId();
  const [activeId, setActiveId] = useState(content.tabs[0]?.id ?? "");
  const activeTab =
    content.tabs.find((tab) => tab.id === activeId) ?? content.tabs[0];

  if (!activeTab) {
    return null;
  }

  return (
    <div className="grid grid-cols-12 items-stretch gap-0">
      <div className="col-span-12 min-h-0 xl:col-span-8 xl:self-stretch">
        <div className="bg-light-box h-full min-h-0 p-2">
          <ul
            className="all-services-tabs gap-5 sm:gap-0 -mx-1 flex h-full snap-x snap-mandatory flex-nowrap content-center items-stretch overflow-x-auto overflow-y-hidden overscroll-x-contain px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:thin] xl:mx-0 xl:flex-wrap xl:snap-none xl:overflow-x-visible xl:pb-0"
            role="tablist"
            aria-label="Service categories"
          >
            {content.tabs.map((tab) => {
              const selected = tab.id === activeTab.id;
              return (
                <li
                  key={tab.id}
                  className="me-0 shrink-0 snap-start basis-[83%] sm:basis-[66%] md:basis-[41%] lg:basis-1/4 xl:mb-2 xl:basis-[calc(25%-0.5rem)] xl:px-1"
                >
                  <button
                    type="button"
                    role="tab"
                    id={`${baseId}-${tab.id}-tab`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-${tab.id}-panel`}
                    className={`services-tab-btn m-0 me-2 ${tab.themeClass}`}
                    onClick={() => setActiveId(tab.id)}
                  >
                    <span className="relative z-[1] block w-full pb-4">
                      <Image
                        src={tab.icon.src}
                        alt={tab.icon.alt}
                        width={tab.icon.width ?? 30}
                        height={tab.icon.height ?? 30}
                        className="object-contain"
                      />
                      <span className="services-tab-title mt-3 block">
                        {tab.titlePrimary}
                      </span>
                      <span className="services-tab-sub mt-2 block">
                        {tab.titleSecondary}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="col-span-12 mt-4 min-h-0 min-w-0 xl:col-span-4 xl:mt-0 xl:flex xl:self-stretch">
        <div
          className="services-tab-panel-bg tab-content w-full min-w-0 flex-1"
          style={{ backgroundImage: `url(${content.panelBackgroundSrc})` }}
        >
          {content.tabs.map((tab) => {
            const hidden = tab.id !== activeTab.id;
            return (
              <div
                key={tab.id}
                id={`${baseId}-${tab.id}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-${tab.id}-tab`}
                hidden={hidden}
                className={hidden ? "hidden" : "block"}
              >
                <div className="services-panel-card p-6 sm:p-12 2xl:p-10 !bg-transparent">
                  <a
                    href={tab.panelHref}
                    className="text-title-5 font-semibold capitalize text-ink"
                  >
                    {tab.panelTitle}
                  </a>
                  <span
                    className="my-3 block w-12 border border-ink md:my-4"
                    aria-hidden
                  />
                  <p className="text-desc text-ink">{tab.body}</p>
                  <div className="my-4 flex flex-row gap-4 sm:my-5 sm:flex-row sm:flex-row">
                    {tab.linkColumns.map((column, colIndex) => (
                      <ul
                        key={`${tab.id}-col-${colIndex}`}
                        className={[
                          "list-gp-circle min-w-0",
                          tab.linkColumns.length > 1
                            ? "w-full sm:w-1/2"
                            : "w-full",
                        ].join(" ")}
                      >
                        {column.map((link) => (
                          <li key={link.id}>
                            <a href={link.href} className="text-desc">
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}