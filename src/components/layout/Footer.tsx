import Image from "next/image";
import type { HomeFooter } from "@/types/content/home";
import { Container } from "@/components/ui/Container";
import { FooterBottom } from "./FooterBottom";
import { FooterContact } from "./FooterContact";
import { FooterLinks, FooterQuickLinks } from "./FooterLinks";
import { NewsletterForm } from "./NewsletterForm";
import { SocialLinks } from "./SocialLinks";

type FooterProps = {
  data: HomeFooter;
};

export function Footer({ data }: FooterProps) {
  return (
    <footer className="bg-black text-footer-foreground">
      <Container
        padding="header"
        className="border-x border-footer-edge pt-12 pb-2 md:pt-20 xl:px-3"
      >
        <div className="grid gap-6 border-b border-footer-edge px-4 pb-8 md:gap-10 md:px-5 md:pb-12 lg:grid-cols-2 lg:gap-8 lg:px-8">
          <div className="mb-2 md:mb-6 lg:mb-0">
            <Image
              src={data.logo.src}
              alt={data.logo.alt}
              width={data.logo.width ?? 153}
              height={data.logo.height ?? 50}
              className="mb-3 h-10 w-auto md:h-12"
            />
            <p className="max-w-md text-sm leading-6 text-footer-foreground md:text-desc">
              {data.tagline}
            </p>
          </div>
          <SocialLinks
            heading={data.socialHeading}
            body={data.socialBody}
            links={data.socialLinks}
          />
        </div>

        <FooterLinks columns={data.linkColumns} />
        <FooterContact offices={data.offices} />

        <div className="grid grid-cols-12 border-b border-footer-edge text-footer-foreground">
          <div className="col-span-12 md:col-span-4 xl:col-span-3">
            <FooterQuickLinks column={data.quickLinks} />
          </div>
          <div className="col-span-12 border-t border-footer-edge md:col-span-8 md:border-t-0 xl:col-span-8 xl:border-s">
            <NewsletterForm newsletter={data.newsletter} />
          </div>
        </div>

        <FooterBottom copyright={data.copyright} />
      </Container>
    </footer>
  );
}