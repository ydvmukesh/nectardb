import type { ComponentPropsWithoutRef } from "react";

/** Centered column max 1320px (`--layout-max-width` in tokens.css). */
export type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  /** Header nav row: no side padding below xl (matches reference `px-0 px-xl-3`). */
  padding?: "default" | "header";
};

export function Container({
  children,
  className,
  padding = "default",
  ...rest
}: ContainerProps) {
  /** Reference: `container` + `px-xl-3`; consistent side gutter below xl for alignment. */
  const paddingClass =
    padding === "header" ? "px-4 xl:px-3" : "px-4 md:px-5 xl:px-3";

  const classes = [
    "mx-auto min-w-0 max-w-layout",
    paddingClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}