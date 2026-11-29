import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "outline"
  | "ghost"
  | "nav";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "icon" | "nav";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  ComponentPropsWithoutRef<"button"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  ComponentPropsWithoutRef<"a"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClass: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center rounded-pill bg-brand font-medium text-white transition-opacity hover:opacity-95",
  outline:
    "inline-flex items-center justify-center rounded-card border border-border bg-surface font-medium text-ink transition-colors hover:bg-surface-soft",
  ghost:
    "inline-flex items-center justify-center bg-transparent font-medium text-ink transition-colors hover:text-brand",
  nav: "inline-flex items-center justify-center gap-1 bg-transparent font-medium transition-colors",
};

const sizeClass: Record<ButtonSize, string> = {
  xs: "px-4 py-1.5 text-xs",
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3 text-base",
  icon: "h-11 w-11 p-0 text-sm",
  nav: "px-1 py-6 text-sm",
};

function joinClasses(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...rest
}: ButtonProps) {
  const classes = joinClasses(
    "cursor-pointer",
    variantClass[variant],
    sizeClass[size],
    className,
  );

  if (href !== undefined) {
    const anchorProps = rest as ComponentPropsWithoutRef<"a">;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}