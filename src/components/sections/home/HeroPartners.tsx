import Image from "next/image";
import type { ContentImage } from "@/types/content/home";

type HeroPartnersProps = {
  label: string;
  partners: ContentImage[];
  lightText?: boolean;
  className?: string;
};

/** Reference: `partner-lbl` (20px), logos `height="55"`, `col-6 col-sm-4` + `mb-4` row gap. */
export function HeroPartners({
  label,
  partners,
  lightText = false,
  className,
}: HeroPartnersProps) {
  const labelClass = lightText ? "text-white" : "text-ink";

  return (
    <div className={className}>
      <p
        className={[
          "mb-3 text-xl font-semibold capitalize",
          labelClass,
        ].join(" ")}
      >
        {label}
      </p>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-8">
        {partners.map((partner) => (
          <li
            key={partner.id}
            className="flex min-h-[3.4375rem] items-center justify-start"
          >
            <Image
              src={partner.src}
              alt={partner.alt}
              width={partner.width ?? 160}
              height={partner.height ?? 55}
              className="h-10 w-auto max-w-[10.5rem] object-contain object-left sm:max-w-[12.5rem]"
              sizes="(max-width: 640px) 45vw, 160px"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}