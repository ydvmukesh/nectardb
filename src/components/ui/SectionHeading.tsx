type SectionHeadingProps = {
  title: string;
  id?: string;
  /** Reference `bottom-line-big` accent. */
  showAccent?: boolean;
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  title,
  id,
  showAccent = true,
  className,
  titleClassName,
}: SectionHeadingProps) {
  const titleClasses = [
    "text-title-4 font-semibold capitalize",
    titleClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <h2 id={id} className={titleClasses}>
        {title}
      </h2>
      {showAccent ? (
        <span className="bottom-line-big" aria-hidden />
      ) : null}
    </div>
  );
}