import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type {
  HomeDeliverProductCategory,
  HomeDeliverProducts,
} from "@/types/content/home";
import { DeliverProductsRings } from "./DeliverProductsRings";

type DeliverProductsSectionProps = {
  content: HomeDeliverProducts;
};

function CategoryTitle({ title }: { title: string }) {
  const lines = title.split("\n");
  return (
    <p className="cat-title mb-0">
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </p>
  );
}

function ToolRow({
  tool,
}: {
  tool: HomeDeliverProductCategory["tools"][number];
}) {
  return (
    <div className="tool-row">
      <Image
        className="tool-logo"
        src={tool.logoSrc}
        alt={tool.name}
        width={36}
        height={36}
        unoptimized
      />
      <div className="tool-meta min-w-0 flex-1">
        <div className="t-name">{tool.name}</div>
        <div className="t-tag">{tool.tag}</div>
      </div>
      <div className="score-ring shrink-0">
        <svg viewBox="0 0 54 54" aria-hidden>
          <circle className="track" cx="27" cy="27" r="21" />
          <circle
            className="fill"
            cx="27"
            cy="27"
            r="21"
            data-pct={String(tool.scorePercent)}
          />
        </svg>
        <div className="score-val">{tool.scorePercent}%</div>
      </div>
    </div>
  );
}

/** Reference: `.container.p-b-80.deliver-products` after All Services. */
export function DeliverProductsSection({ content }: DeliverProductsSectionProps) {
  if (content.categories.length === 0) {
    return null;
  }

  return (
    <DeliverProductsRings className="deliver-products w-full min-w-0 overflow-x-clip">
      <Container className="p-b-80 min-w-0">
        <div className="grid grid-cols-12 justify-center gap-0">
          <div className="col-span-12">
            <div className="grid grid-cols-12 justify-between gap-0">
              <div className="col-span-12 mb-4 self-center lg:col-span-5 xl:col-span-12">
                <div className="text-center">
                  <h2 className="text-title-4 mb-2 font-semibold text-ink">
                    {content.heading}
                  </h2>
                  <p className="text-desc mb-0 text-ink">{content.subheading}</p>
                </div>
              </div>
              <div className="col-span-12">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                  {content.categories.map((category) => (
                    <div key={category.id}>
                      <div className="section-block h-full">
                        <p className="cat-num">{category.number}</p>
                        <CategoryTitle title={category.title} />
                        {category.tools.map((tool) => (
                          <ToolRow key={tool.id} tool={tool} />
                        ))}
                        <div className="corner-num" aria-hidden>
                          {category.cornerNumber}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {content.awsBanner ? (
            <div className="col-span-12 mt-4 text-center">
              <picture>
                {content.awsBanner.srcWebp ? (
                  <source
                    srcSet={content.awsBanner.srcWebp}
                    type="image/webp"
                  />
                ) : null}
                <img
                  src={content.awsBanner.src}
                  alt={content.awsBanner.alt}
                  width={content.awsBanner.width ?? 1576}
                  className="h-auto w-full rounded-[20px]"
                />
              </picture>
            </div>
          ) : null}
        </div>
      </Container>
    </DeliverProductsRings>
  );
}