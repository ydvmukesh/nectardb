import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeAboutIntro } from "@/types/content/home";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";

type CompanyOverviewIntroProps = {
  intro: HomeAboutIntro;
};

/** Reference: `<div class="container p-tb-80 insight-block">` + `.row.justify-content-between` */
export function CompanyOverviewIntro({ intro }: CompanyOverviewIntroProps) {
  return (
    <div className="insight-block w-full overflow-x-clip">
      <Container className="p-tb-80">
        <div className="grid grid-cols-12 items-center justify-between sm:gap-14">
          <div className="col-span-12 mb-8 self-center lg:col-span-6 lg:mb-0 xl:col-span-6">
            <SectionHeading
              id="company-overview-heading"
              title={intro.heading}
              titleClassName="mb-0 font-semibold leading-snug"
            />
          </div>
          <div className="col-span-12 self-center lg:col-span-6 xl:col-span-5">
            <p className="mb-4 text-desc text-ink">
              {intro.paragraph.beforeCompany}
              <strong className="font-semibold">
                {intro.paragraph.companyName}
              </strong>
              {intro.paragraph.afterCompany}
            </p>
            <ArrowPillCta
              label={intro.cta.label}
              href={intro.cta.href}
              arrowSrc={intro.ctaArrowSrc}
              variant="dark"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}