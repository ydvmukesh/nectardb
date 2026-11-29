import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeServicesSection } from "@/types/content/home";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import { ServicesTabs } from "./ServicesTabs";

type ServicesSectionProps = {
  content: HomeServicesSection;
};

/** Reference: `<!--All Services -->` — `.p-tb-80` + `.our-services` */
export function ServicesSection({ content }: ServicesSectionProps) {
  return (
    <div className="our-services w-full min-w-0 overflow-x-clip bg-transparent p-tb-80">
      <Container className="min-w-0">
        <div className="mb-5 grid grid-cols-12 justify-between gap-0">
          <div className="col-span-12 mb-6 self-center md:mb-0 xl:col-span-6 2xl:col-span-5">
            <SectionHeading
              title={content.heading}
              titleClassName="mb-3 font-semibold capitalize xl:mb-0"
            />
          </div>
          <div className="col-span-12 xl:col-span-6 2xl:col-span-5">
            <p className="mb-4 text-desc text-ink">{content.body}</p>
            {content.cta ? (
              <ArrowPillCta
                label={content.cta.label}
                href={content.cta.href}
                arrowSrc={content.ctaArrowSrc}
                variant="dark"
              />
            ) : null}
          </div>
        </div>

        {content.tabs.length > 0 ? (
          <ServicesTabs
            content={{
              tabs: content.tabs,
              panelBackgroundSrc: content.panelBackgroundSrc,
            }}
          />
        ) : null}
      </Container>
    </div>
  );
}