import Image from "next/image";
import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import type {
  HomePartnershipModelCard,
  HomePartnershipModels,
} from "@/types/content/home";

type PartnershipModelsSectionProps = {
  content: HomePartnershipModels;
};

function CardTitle({ title }: { title: string }) {
  const lines = title.split("\n");
  return (
    <h3 className="text-title-5 mb-3 font-light">
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </h3>
  );
}

function PartnershipCard({
  card,
  exploreIconSrc,
  dotsPatternSrc,
}: {
  card: HomePartnershipModelCard;
  exploreIconSrc: string;
  dotsPatternSrc: string;
}) {
  return (
    <div
      className="partnership-models-card card relative z-0 overflow-hidden"
      style={
        { "--partnership-dots": `url(${dotsPatternSrc})` } as CSSProperties
      }
    >
      <div
        className={`${card.stripeClass} absolute end-0 top-0`}
        aria-hidden
      />
      <div className="partnership-models-card-body relative z-[1] w-full">
        <CardTitle title={card.title} />
        <span className="bottom-line-big my-2" aria-hidden />
        <p className="text-desc mb-5">{card.body}</p>
      </div>
      <a
        href={card.href}
        className="partnership-models-explore absolute bottom-0 end-0 z-[1] mb-4 me-4 pb-1 pe-1"
        aria-label={`Explore ${card.title.replace("\n", " ")}`}
      >
        <Image
          src={exploreIconSrc}
          alt=""
          width={48}
          height={48}
          className="h-auto w-auto"
        />
      </a>
    </div>
  );
}

/** Reference: `<!--Partnership Models-->` — `.p-tb-80.partnership-models` > `.container` */
export function PartnershipModelsSection({
  content,
}: PartnershipModelsSectionProps) {
  if (!content.heading && content.cards.length === 0) {
    return null;
  }

  return (
    <section
      className="partnership-models w-full min-w-0 overflow-x-clip p-tb-80"
      aria-labelledby="partnership-models-heading"
    >
      <Container className="min-w-0">
        <div className="grid grid-cols-12 justify-center gap-0">
          <div className="col-span-12 mb-3 text-center md:col-span-8 md:col-start-3 md:mb-5 xl:col-span-7 xl:col-start-4 2xl:col-span-6 2xl:col-start-4">
            <h2
              id="partnership-models-heading"
              className="text-title-4 mb-0 font-semibold"
            >
              {content.heading}
            </h2>
            <span className="partnership-models-heading bottom-line-big my-3" aria-hidden />
            <p className="text-desc mb-0">{content.body}</p>
          </div>
        </div>
        <div className="grid grid-cols-12 justify-center gap-0">
          {content.cards.map((card) => (
            <div
              key={card.id}
              className="col-span-12 mb-4 md:col-span-8 md:col-start-3 lg:col-span-4 lg:mb-4 xl:col-span-4 xl:mb-0"
            >
              <div className="mx-0 2xl:mx-4">
                <PartnershipCard
                  card={card}
                  exploreIconSrc={content.exploreIconSrc}
                  dotsPatternSrc={content.dotsPatternSrc}
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}