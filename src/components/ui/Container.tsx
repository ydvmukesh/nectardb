import type { ComponentPropsWithoutRef } from "react";

/** Shared page width: 1320px (`--layout-max-width` in globals.css). */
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
  const paddingClass =
    padding === "header" ? "px-0 xl:px-3" : "px-4 xl:px-3";

  const classes = [
    "mx-auto w-full max-w-layout",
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