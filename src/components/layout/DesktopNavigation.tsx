"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/Button";
import type { HomeNavigation, NavItem } from "@/types/content/home";

type DesktopNavigationProps = {
  navigation: HomeNavigation;
  lightText: boolean;
  openMegaId: string | null;
  onOpenMegaIdChange: (id: string | null) => void;
};

export function DesktopNavigation({
  navigation,
  lightText,
  openMegaId,
  onOpenMegaIdChange,
}: DesktopNavigationProps) {
  const mainClass = lightText
    ? "text-sm font-medium text-white hover:text-white/90"
    : "text-sm font-medium text-ink hover:text-brand";

  return (
    <nav className="hidden items-center gap-4 xl:flex" aria-label="Main">
      <ul className="flex list-none items-center gap-x-3">
        {navigation.items.map((item) => (
          <li
            key={item.id}
            onMouseEnter={() =>
              onOpenMegaIdChange(item.mega ? item.id : null)
            }
          >
            <NavTopItem
              item={item}
              className={mainClass}
              lightText={lightText}
              expanded={item.mega ? openMegaId === item.id : undefined}
              onFocus={() =>
                onOpenMegaIdChange(item.mega ? item.id : null)
              }
            />
          </li>
        ))}
        <li onMouseEnter={() => onOpenMegaIdChange(null)}>
          <a
            href={navigation.contactLink.href}
            className={`inline-block px-1 py-6 ${mainClass}`}
          >
            {navigation.contactLink.label}
          </a>
        </li>
      </ul>
      <Button href={navigation.primaryCta.href} variant="primary" size="md">
        {navigation.primaryCta.label}
      </Button>
    </nav>
  );
}

function NavTopItem({
  item,
  className,
  lightText,
  expanded,
  onFocus,
}: {
  item: NavItem;
  className: string;
  lightText: boolean;
  expanded?: boolean;
  onFocus: () => void;
}) {
  if (item.href && !item.mega) {
    return (
      <a href={item.href} className={`inline-block px-1 py-6 ${className}`}>
        {item.label}
      </a>
    );
  }

  return (
    <Button
      variant="nav"
      size="nav"
      className={`${className}${expanded ? " text-brand" : ""}`}
      aria-haspopup={item.mega ? "true" : undefined}
      aria-expanded={item.mega ? expanded : undefined}
      onFocus={onFocus}
    >
      <span>{item.label}</span>
      {item.mega ? (
        <ChevronDownIcon
          className={`size-3.5 shrink-0 ${lightText ? "text-white" : "text-ink"}`}
          aria-hidden
        />
      ) : null}
    </Button>
  );
}