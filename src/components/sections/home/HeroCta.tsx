import Image from "next/image";
import type { ContentLink } from "@/types/content/home";

type HeroCtaProps = {
  cta: ContentLink;
  arrowSrc: string;
  variant?: "white" | "dark";
  className?: string;
};

export function HeroCta({
  cta,
  arrowSrc,
  variant = "dark",
  className,
}: HeroCtaProps) {
  const isWhite = variant === "white";
  const borderClass = isWhite ? "border-white" : "border-ink";
  const textClass = isWhite ? "text-white" : "text-ink";
  const hoverWidth = isWhite
    ? "group-hover:w-[16.5625rem] motion-reduce:group-hover:w-[2.625rem]"
    : "group-hover:w-52 motion-reduce:group-hover:w-[2.625rem]";

  return (
    <a
      href={cta.href}
      className={[
        "group relative inline-flex items-center py-2 pl-[1.5625rem] pr-0 text-lg font-normal",
        textClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        aria-hidden
        className={[
          "pointer-events-none absolute left-0 top-1/2 h-[2.625rem] w-[2.625rem] -translate-y-1/2 rounded-full border-2 transition-[width] duration-500 ease-in-out",
          hoverWidth,
          borderClass,
        ].join(" ")}
      />
      <Image
        src={arrowSrc}
        alt=""
        width={36}
        height={16}
        className="relative z-10 me-3 shrink-0 self-center"
      />
      <span className="relative z-10">{cta.label}</span>
    </a>
  );
}