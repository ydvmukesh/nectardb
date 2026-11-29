import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { HomePresenceStats } from "@/types/content/home";

type PresenceStatsSectionProps = {
  content: HomePresenceStats;
};

/** Reference: `<!--Glimpse Of Our Work And Presence-->` — `.work-and-presence.p-tb-80` */
export function PresenceStatsSection({ content }: PresenceStatsSectionProps) {
  if (!content.heading && content.stats.length === 0) {
    return null;
  }

  return (
    <section
      className="work-and-presence w-full min-w-0 overflow-x-clip bg-cover bg-center p-tb-80"
      style={{ backgroundImage: `url(${content.backgroundSrc})` }}
      aria-labelledby="presence-stats-heading"
    >
      <Container className="min-w-0">
        <div className="grid grid-cols-12 justify-around gap-0">
          <div className="col-span-12 mb-4 self-center">
            <h2
              id="presence-stats-heading"
              className="text-title-4 mb-0 font-semibold"
            >
              {content.heading}
            </h2>
            <span className="bottom-line-big my-3" aria-hidden />
            <p className="text-desc col-span-12 mb-0 max-w-4xl lg:col-span-8">
              {content.body}
            </p>
          </div>
          <div className="col-span-12">
            <div className="grid grid-cols-12 gap-0">
              {content.stats.map((stat) => (
                <div
                  key={stat.id}
                  className="col-span-6 my-3 md:col-span-6 xl:col-span-3"
                >
                  <div className="work-presence-card card mb-0 flex h-full justify-center">
                    <div className="mb-0 flex flex-col md:flex-row">
                      {stat.iconSrc ? (
                        <Image
                          src={stat.iconSrc}
                          alt={stat.iconAlt}
                          width={55}
                          height={55}
                          className="mb-3 self-start md:mb-0 md:self-center"
                        />
                      ) : null}
                      <div className="mb-0 ms-0 flex flex-col justify-center md:ms-4">
                        <h3 className="text-title-4 mb-0 font-semibold">
                          {stat.value}
                        </h3>
                        <p className="text-desc mb-0">{stat.label}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}