import { Container } from "@/components/ui/Container";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import type { HomeWhoWeWorkWith } from "@/types/content/home";

type WhoWeWorkWithSectionProps = {
  content: HomeWhoWeWorkWith;
};

function SegmentTitle({ title }: { title: string }) {
  const lines = title.split("\n");
  return (
    <h3 className="who-segment-title text-segment-title mb-0 my-2 font-semibold min-[1400px]:my-0">
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </h3>
  );
}

function segmentPanelClass(index: number): string {
  const base =
    "flex flex-col min-[1400px]:flex-row p-4 md:p-6 border-[#ececec]";
  if (index === 0 || index === 1) {
    return `${base} border-b`;
  }
  if (index === 2) {
    return `${base} border-b md:border-b-0`;
  }
  return base;
}

/** Reference: `.p-b-80.who-we-work-with` — intro, contact card, 2×2 segments grid */
export function WhoWeWorkWithSection({ content }: WhoWeWorkWithSectionProps) {
  if (!content.heading && content.segments.length === 0) {
    return null;
  }

  const { contactCard } = content;

  return (
    <section
      className="who-we-work-with w-full min-w-0 overflow-x-clip bg-contain bg-top bg-no-repeat p-b-80"
      style={{ backgroundImage: `url(${content.backgroundSrc})` }}
      aria-labelledby="who-we-work-with-heading"
    >
      <Container className="min-w-0">
        <div className="grid grid-cols-12 items-center justify-between gap-0">
          <div className="col-span-12 mb-3 self-center lg:col-span-6 xl:col-span-8 xl:mb-0">
            <div className="ms-0 xl:ms-5">
              <h2
                id="who-we-work-with-heading"
                className="text-title-4 mb-0 max-w-full font-semibold md:max-w-[83%]"
              >
                {content.heading}
              </h2>
              <span className="bottom-line-big my-3" aria-hidden />
              <p className="text-desc mb-0 max-w-full pb-0 md:max-w-[91.666%]">
                {content.body}
              </p>
            </div>
          </div>
          <div className="col-span-12 self-center lg:col-span-6 xl:col-span-4">
            <div className="who-contact-card card mx-auto bg-[#f6f8ff]">
              <span className="text-[#dc2e3d]">{contactCard.eyebrow}</span>
              <h3 className="text-title-5 mb-4 mt-3 font-semibold">
                {contactCard.title}
              </h3>
              <p className="text-desc mb-5">{contactCard.body}</p>
              {contactCard.cta ? (
                <div className="pt-4">
                  <ArrowPillCta
                    label={contactCard.cta.label}
                    href={contactCard.cta.href}
                    arrowSrc={contactCard.ctaArrowSrc}
                    variant="dark"
                    className="capitalize"
                  />
                </div>
              ) : null}
            </div>
          </div>
          <div className="col-span-12">
            <hr className="m-0 border-[#ececec]" />
          </div>
          {content.segments.map((segment, index) => (
            <div key={segment.id} className="col-span-12 md:col-span-6">
              {index === 3 ? (
                <hr className="my-0 border-[#ececec] md:hidden" />
              ) : null}
              <div
                className={[
                  index === 1 || index === 3
                    ? "md:border-s md:border-[#ececec]"
                    : "",
                ].join(" ")}
              >
                <div className={segmentPanelClass(index)}>
                  <span
                    className="who-segment-count text-title-4 inline-block font-semibold"
                    aria-hidden
                  >
                    {segment.number}
                  </span>
                  <SegmentTitle title={segment.title} />
                  <p className="text-desc mb-0 min-[1400px]:px-4">
                    {segment.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}