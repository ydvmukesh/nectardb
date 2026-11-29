import Image from "next/image";

export type ArrowPillCtaProps = {
  label: string;
  arrowSrc: string;
  variant?: "white" | "dark";
  className?: string;
  as?: "link" | "button";
  href?: string;
  onClick?: () => void;
};

/**
 * Reference `.a-btn`: circle border expands on hover to wrap label (intrinsic width).
 */
export function ArrowPillCta({
  label,
  arrowSrc,
  variant = "dark",
  className,
  as = "link",
  href = "",
  onClick,
}: ArrowPillCtaProps) {
  const isWhite = variant === "white";
  const borderClass = isWhite ? "border-white" : "border-ink";
  const textClass = isWhite ? "text-white" : "text-ink";

  const sharedClass = [
    "group relative inline-flex w-fit max-w-full items-center border-0 bg-transparent py-2 pl-[1.5625rem] pr-5 text-lg font-normal",
    textClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const pillClass = [
    "pointer-events-none absolute left-0 top-1/2 h-[2.625rem] w-[2.625rem] -translate-y-1/2 rounded-full border-2",
    "transition-[width] duration-500 ease-in-out",
    "group-hover:w-full motion-reduce:transition-none motion-reduce:group-hover:w-[2.625rem]",
    borderClass,
  ].join(" ");

  const inner = (
    <>
      <span aria-hidden className={pillClass} />
      <Image
        src={arrowSrc}
        alt=""
        width={36}
        height={16}
        className="relative z-10 me-3 shrink-0 self-center"
      />
      <span className="relative z-10 whitespace-nowrap">{label}</span>
    </>
  );

  if (as === "button") {
    return (
      <button
        type="button"
        className={`cursor-pointer ${sharedClass}`}
        onClick={onClick}
        aria-label={label}
      >
        {inner}
      </button>
    );
  }

  return (
    <a href={href} className={sharedClass}>
      {inner}
    </a>
  );
}