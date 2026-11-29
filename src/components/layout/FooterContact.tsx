import Image from "next/image";
import type { FooterOffice } from "@/types/content/home";

type FooterContactProps = {
  offices: FooterOffice[];
};

export function FooterContact({ offices }: FooterContactProps) {
  return (
    <div className="grid border-y border-footer-edge sm:grid-cols-2 xl:grid-cols-4">
      {offices.map((office, index) => (
        <div
          key={office.id}
          className={`border-b border-footer-edge p-4 last:border-b-0 sm:border-b-0 sm:p-5 xl:p-8 ${
            index > 0 ? "sm:border-s xl:border-s" : ""
          } ${index === 2 ? "sm:border-e xl:border-e" : ""}`}
        >
          <OfficeCard office={office} />
        </div>
      ))}
    </div>
  );
}

function OfficeCard({ office }: { office: FooterOffice }) {
  return (
    <div className="flex h-full flex-col items-center justify-between gap-6 text-center">
      <div>
        <Image
          src={office.mapImage.src}
          alt={office.mapImage.alt}
          width={office.mapImage.width ?? 125}
          height={office.mapImage.height ?? 125}
          className="mx-auto"
        />
        <h5 className="my-3 text-sm font-semibold uppercase text-accent md:my-4 md:text-base">
          {office.title}
        </h5>
        <p className="text-sm leading-6 text-footer-foreground md:text-desc">
          {office.address}
        </p>
      </div>
      <a
        href={`tel:${office.tel}`}
        className="inline-flex min-h-11 items-center text-sm text-footer-foreground hover:text-white/90 md:min-h-0 md:text-base"
      >
        {office.phone}
      </a>
    </div>
  );
}