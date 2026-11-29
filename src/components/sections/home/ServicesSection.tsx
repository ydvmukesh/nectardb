import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeServicesSection } from "@/types/content/home";
import { HeroCta } from "./HeroCta";
import { ServicesTabs } from "./ServicesTabs";

type ServicesSectionProps = {
  content: HomeServicesSection;
};

/** Reference: `<!--All Services -->` — `.p-tb-80` + `.our-services` */
export function ServicesSection({ content }: ServicesSectionProps) {
  return (
    <div className="our-services w-full bg-transparent p-tb-80">
      <Container>
        <div className="mb-5 grid grid-cols-12 justify-between gap-0">
          <div className="col-span-12 self-center xl:col-span-6 2xl:col-span-5">
            <SectionHeading
              title={content.heading}
              titleClassName="mb-3 font-semibold capitalize xl:mb-0"
            />
          </div>
          <div className="col-span-12 xl:col-span-6 2xl:col-span-5">
            <p className="mb-4 text-desc text-ink">{content.body}</p>
            {content.cta ? (
              <HeroCta
                cta={content.cta}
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