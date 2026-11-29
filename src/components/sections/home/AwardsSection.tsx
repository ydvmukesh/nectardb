import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { HomeAwardTile, HomeAwards } from "@/types/content/home";

type AwardsSectionProps = {
  content: HomeAwards;
};

/** Reference column + border utilities for badge tiles (order matches index.html). */
const BADGE_TILE_CLASSES = [
  "col-span-6 md:col-span-4 xl:col-span-4 awards-cust-border-mob-right awards-cust-border-mob-top",
  "col-span-6 md:col-span-4 xl:col-span-4 awards-cust-border-top awards-cust-border-end",
  "col-span-6 md:col-span-4 xl:col-span-4 awards-cust-border-top awards-cust-border-end",
  "col-span-6 md:col-span-4 xl:col-span-4 awards-cust-border-top awards-cust-border-mob-right",
  "col-span-6 md:col-span-4 xl:col-span-4 awards-cust-border-top awards-cust-border-end",
  "col-span-6 md:col-span-4 xl:col-span-4 awards-cust-border-top awards-cust-border-end awards-cust-border-mob-bottom",
  "col-span-6 md:col-span-4 xl:col-span-4 awards-cust-border-top awards-cust-border-mob-right",
] as const;

function FeaturedTile({ tile }: { tile: Extract<HomeAwardTile, { kind: "featured" }> }) {
  return (
    <div className="col-span-6 flex items-center justify-center text-center md:col-span-8 xl:col-span-8 awards-cust-border-end awards-cust-border-mob-top">
      <div className="m-3 flex flex-col md:m-4">
        <h3 className="text-title-5 mb-0 font-semibold text-white">{tile.title}</h3>
        <p className="text-desc mb-0 text-white">{tile.body}</p>
      </div>
    </div>
  );
}

function BadgeTile({
  tile,
  className,
  compactPadding,
}: {
  tile: Extract<HomeAwardTile, { kind: "badge" }>;
  className: string;
  compactPadding?: boolean;
}) {
  const pad = compactPadding ? "m-3" : "m-3 md:m-4";
  return (
    <div
      className={`${className} flex items-center justify-center text-center`}
    >
      <div className={pad}>
        <Image
          src={tile.image.src}
          alt={tile.image.alt}
          width={tile.image.width ?? 120}
          height={tile.image.height ?? 120}
          className="h-auto w-[120px] max-w-full"
        />
      </div>
    </div>
  );
}

/** Reference: `<!--awards-->` — `.awards-and-recognition` inside `.container.p-b-80`. */
export function AwardsSection({ content }: AwardsSectionProps) {
  if (!content.heading && content.tiles.length === 0) {
    return null;
  }

  const featured = content.tiles.find(
    (t): t is Extract<HomeAwardTile, { kind: "featured" }> => t.kind === "featured",
  );
  const badges = content.tiles.filter(
    (t): t is Extract<HomeAwardTile, { kind: "badge" }> => t.kind === "badge",
  );

  return (
    <section className="w-full min-w-0 overflow-x-clip" aria-labelledby="awards-heading">
      <Container className="p-b-80 min-w-0">
        <div
          className="awards-and-recognition rounded-[20px] bg-cover bg-center"
          style={{ backgroundImage: `url(${content.backgroundSrc})` }}
        >
          <div className="grid grid-cols-12 justify-between gap-0">
            <div className="col-span-12 mb-4 self-center lg:col-span-5 xl:col-span-4">
              <div className="p-6 md:p-12">
                <h2
                  id="awards-heading"
                  className="text-title-4 mb-0 font-semibold text-white"
                >
                  {content.heading}
                </h2>
                <span
                  className="bottom-line-big my-3 border-white"
                  aria-hidden
                />
                <p className="text-desc mb-0 text-white">{content.body}</p>
              </div>
            </div>
            <div className="col-span-12 border-white/20 lg:col-span-7 lg:border-l xl:col-span-7">
              <div className="grid grid-cols-12 gap-0">
                {featured ? <FeaturedTile tile={featured} /> : null}
                {badges.map((badge, i) => (
                  <BadgeTile
                    key={badge.id}
                    tile={badge}
                    className={
                      BADGE_TILE_CLASSES[i] ?? BADGE_TILE_CLASSES.at(-1)!
                    }
                    compactPadding={i === 3}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}