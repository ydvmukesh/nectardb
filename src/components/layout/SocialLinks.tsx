import Image from "next/image";
import type { SocialIcon } from "@/types/content/home";

type SocialLinksProps = {
  heading: string;
  body: string;
  links: SocialIcon[];
};

export function SocialLinks({ heading, body, links }: SocialLinksProps) {
  return (
    <div className="self-center lg:col-span-1">
      <h3 className="text-lg font-semibold leading-snug text-footer-foreground md:text-title-6">
        {heading}
      </h3>
      <p className="mt-2 text-sm leading-6 text-footer-foreground md:text-desc">
        {body}
      </p>
      <ul className="mt-4 flex list-none flex-wrap gap-4 md:gap-6">
        {links.map((icon) => (
          <li key={icon.id}>
            <a
              href={icon.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Image
                src={icon.src}
                alt={icon.alt}
                width={icon.width ?? 35}
                height={icon.height ?? 35}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}