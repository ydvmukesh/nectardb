"use client";

import {
  Bars3Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import type { HomeNavigation, NavItem } from "@/types/content/home";
import {
  getNavItemChildren,
  navItemHasMobilePanel,
} from "@/lib/navigation/mobile-children";
type MobileNavigationProps = {
  navigation: HomeNavigation;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pixel offset from viewport top (bottom edge of site header). */
  panelTop: number;
};

type PanelStack = NavItem[];

const PANEL_MS =
  "duration-300 ease-in-out motion-reduce:transition-none motion-reduce:duration-0";

export function MobileNavigation({
  navigation,
  open,
  onOpenChange,
  panelTop,
}: MobileNavigationProps) {
  const menuId = useId();
  const [stack, setStack] = useState<PanelStack>([]);

  const rootItems = useMemo(
    () => [
      ...navigation.items,
      {
        id: navigation.contactLink.id,
        label: navigation.contactLink.label,
        href: navigation.contactLink.href,
      } satisfies NavItem,
    ],
    [navigation.items, navigation.contactLink],
  );

  const panels = useMemo(() => {
    const list: NavItem[][] = [rootItems];
    for (const node of stack) {
      list.push(getNavItemChildren(node) ?? []);
    }
    return list;
  }, [stack, rootItems]);

  const close = useCallback(() => {
    onOpenChange(false);
    setStack([]);
  }, [onOpenChange]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (stack.length > 0) {
          setStack((s) => s.slice(0, -1));
        } else {
          close();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, stack.length, close]);

  const panelHeight =
    panelTop > 0 ? `calc(100dvh - ${panelTop}px)` : "100dvh";

  return (
    <>
      <button
        type="button"
        className="flex h-16 w-12 shrink-0 items-center justify-center self-stretch border-l border-border/50 bg-brand text-white transition-opacity duration-200 xl:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          if (open) {
            close();
          } else {
            setStack([]);
            onOpenChange(true);
          }
        }}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? (
          <XMarkIcon className="size-6" strokeWidth={2} aria-hidden />
        ) : (
          <Bars3Icon className="size-6" strokeWidth={2} aria-hidden />
        )}
      </button>

      <div
        className={`fixed inset-x-0 z-[60] bg-black/45 transition-opacity ${PANEL_MS} xl:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        style={{ top: panelTop }}
        aria-hidden={!open}
        onClick={close}
      />

      <nav
        id={menuId}
        className={`fixed left-0 z-[70] flex w-[88%] max-w-sm flex-col overflow-hidden bg-surface shadow-card-sm transition-transform will-change-transform ${PANEL_MS} xl:hidden ${
          open
            ? "translate-x-0"
            : "-translate-x-full pointer-events-none"
        }`}
        style={{ top: panelTop, height: panelHeight }}
        aria-hidden={!open}
        aria-label="Mobile menu"
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div
            className={`flex h-full transition-transform will-change-transform ${PANEL_MS}`}
            style={{ transform: `translateX(-${stack.length * 100}%)` }}
          >
            {panels.map((items, depth) => (
              <MobileMenuPanel
                key={depth}
                depth={depth}
                items={items}
                navigation={navigation}
                onBack={() => setStack((s) => s.slice(0, -1))}
                onDrill={(item) => setStack((s) => [...s, item])}
                onClose={close}
                showFooter={depth === 0}
              />
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

function MobileMenuPanel({
  depth,
  items,
  navigation,
  onBack,
  onDrill,
  onClose,
  showFooter,
}: {
  depth: number;
  items: NavItem[];
  navigation: HomeNavigation;
  onBack: () => void;
  onDrill: (item: NavItem) => void;
  onClose: () => void;
  showFooter: boolean;
}) {
  return (
    <div className="flex h-full w-full shrink-0 basis-full flex-col overflow-y-auto overscroll-contain">
      {depth > 0 && (
        <button
          type="button"
          className="flex h-[3.125rem] w-full shrink-0 items-center gap-1 border-b border-border px-5 text-left text-sm text-ink"
          onClick={onBack}
        >
          <ChevronLeftIcon className="size-4 shrink-0 text-ink-muted" aria-hidden />
          Back
        </button>
      )}

      <ul className="list-none">
        {items.map((item) => (
          <li key={item.id} className="border-b border-border">
            {navItemHasMobilePanel(item) ? (
              <button
                type="button"
                className="flex h-[3.125rem] w-full items-center justify-between gap-3 px-5 text-left text-sm text-ink"
                onClick={() => onDrill(item)}
              >
                <span className="min-w-0 truncate">{item.label}</span>
                <ChevronRightIcon
                  className="size-4 shrink-0 text-ink-muted"
                  aria-hidden
                />
              </button>
            ) : item.href ? (
              <a
                href={item.href}
                className="block h-[3.125rem] truncate px-5 leading-[3.125rem] text-sm text-ink"
                onClick={onClose}
              >
                {item.label}
              </a>
            ) : (
              <span className="block h-[3.125rem] truncate px-5 leading-[3.125rem] text-sm text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ul>

      {showFooter && (
        <div className="mt-auto space-y-4 border-t border-border px-5 py-6 text-sm">
          {navigation.mobilePhones.map((phone) => (
            <a
              key={phone.id}
              href={`tel:${phone.tel}`}
              className="flex items-center gap-2 text-ink"
            >
              <Image
                src={phone.flagSrc}
                alt={phone.flagAlt}
                width={18}
                height={18}
              />
              <span className="truncate">{phone.label ?? phone.number}</span>
            </a>
          ))}
          <MobileSocial social={navigation.mobileSocial} />
        </div>
      )}
    </div>
  );
}

function MobileSocial({
  social,
}: {
  social: HomeNavigation["mobileSocial"];
}) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {social.map((icon) => (
        <a
          key={icon.id}
          href={icon.href}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0"
        >
          <Image
            src={icon.src}
            alt={icon.alt}
            width={icon.width ?? 30}
            height={icon.height ?? 30}
          />
        </a>
      ))}
    </div>
  );
}