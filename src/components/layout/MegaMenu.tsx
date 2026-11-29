"use client";

import { EnvelopeIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import type {
  MegaPanel,
  NavItem,
  RichLink,
} from "@/types/content/home";

type MegaMenuProps = {
  item: NavItem | null;
  open: boolean;
};

export function MegaMenu({ item, open }: MegaMenuProps) {
  const mega = item?.mega;
  if (!item || !mega || !open) {
    return null;
  }

  return (
    <div
      className="absolute inset-x-0 top-full z-50 hidden pt-2 xl:block"
      role="region"
      aria-label={item.label}
    >
      <Container padding="header">
        <div className="overflow-hidden rounded-md bg-surface shadow-menu">
          {mega.type === "about" && <MegaAbout panel={mega} />}
          {mega.type === "grid" && <MegaGrid panel={mega} />}
          {mega.type === "tabs" && <MegaTabs key={item.id} panel={mega} />}
          {mega.type === "simple" && <MegaSimple panel={mega} />}
        </div>
      </Container>
    </div>
  );
}

function MegaAbout({ panel }: { panel: Extract<MegaPanel, { type: "about" }> }) {
  return (
    <div className="grid xl:grid-cols-12">
      <div className="space-y-6 bg-surface-muted p-8 xl:col-span-3">
        {panel.sidebar.map((link) => (
          <RichNavLink key={link.id} link={link} />
        ))}
      </div>
      <div className="space-y-6 p-8 xl:col-span-6">
        <h3 className="text-mega-title">{panel.promoTitle}</h3>
        <p className="text-desc text-ink">{panel.promoBody}</p>
        <hr className="border-border" />
        <div>
          <MotionEmailRow label={panel.emailLabel} email={panel.email} />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {panel.offices.map((office) => (
            <div key={office.id}>
              <div className="mb-2 flex items-center gap-2">
                <Image
                  src={office.flagSrc}
                  alt={office.flagAlt}
                  width={18}
                  height={18}
                />
                <span className="text-desc text-brand">{office.label}</span>
              </div>
              <a
                href={`tel:${office.tel}`}
                className="text-md font-medium text-ink hover:text-brand"
              >
                {office.display}
              </a>
            </div>
          ))}
        </div>
      </div>
      <a
        href={panel.bannerHref}
        className="relative hidden min-h-48 xl:col-span-3 2xl:block"
        aria-label="Contact"
      >
        <Image
          src={panel.bannerImage}
          alt=""
          fill
          className="object-cover"
          sizes="25vw"
        />
      </a>
    </div>
  );
}

function MegaGrid({ panel }: { panel: Extract<MegaPanel, { type: "grid" }> }) {
  return (
    <div className="grid xl:grid-cols-12">
      <div className="p-8 xl:col-span-9">
        <h3 className="text-mega-title mb-2">{panel.introTitle}</h3>
        <p className="text-desc mb-6 text-ink">{panel.introBody}</p>
        <div className="grid gap-6 bg-surface-muted p-8 sm:grid-cols-2 lg:grid-cols-3">
          {panel.links.map((link) => (
            <RichNavLink key={link.id} link={link} />
          ))}
        </div>
      </div>
      <a href={panel.bannerHref} className="relative min-h-48 xl:col-span-3 2xl:block hidden">
        <Image src={panel.bannerImage} alt="" fill className="object-cover" />
      </a>
    </div>
  );
}

function MegaTabs({ panel }: { panel: Extract<MegaPanel, { type: "tabs" }> }) {
  const [activeId, setActiveId] = useState(panel.tabs[0]?.id ?? "");
  const active = panel.tabs.find((t) => t.id === activeId) ?? panel.tabs[0];

  return (
    <div className="grid xl:grid-cols-12">
      <div className="space-y-4 bg-surface-muted p-6 xl:col-span-3">
        {panel.tabs.map((tab) => {
          const isActive = tab.id === active?.id;
          return (
            <a
              key={tab.id}
              href={tab.href}
              className="group block cursor-pointer rounded-md px-2 py-1"
              onMouseEnter={() => setActiveId(tab.id)}
              onFocus={() => setActiveId(tab.id)}
            >
              <MegaSidebarTitle label={tab.label} active={isActive} />
              {tab.sidebarDescription ? (
                <p className="mt-1 text-sm leading-snug text-ink-muted">
                  {tab.sidebarDescription}
                </p>
              ) : null}
            </a>
          );
        })}
      </div>
      {active && (
        <div className="space-y-4 p-8 xl:col-span-6">
          <h3 className="text-mega-title">{active.title}</h3>
          {active.description ? (
            <p className="text-desc">{active.description}</p>
          ) : null}
          <hr className="border-border" />
          <ul className="grid gap-2 sm:grid-cols-2">
            {active.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="text-desc text-ink hover:text-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <a
        href={panel.bannerHref}
        className="relative min-h-56 xl:col-span-3 2xl:block hidden"
      >
        <Image src={panel.bannerImage} alt="" fill className="object-cover" />
      </a>
    </div>
  );
}

function MegaSimple({ panel }: { panel: Extract<MegaPanel, { type: "simple" }> }) {
  return (
    <div className="grid gap-3 p-8 sm:grid-cols-2 lg:grid-cols-3">
      {panel.links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          className="text-desc font-medium text-ink hover:text-brand"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function RichNavLink({
  link,
  compact,
}: {
  link: RichLink;
  compact?: boolean;
}) {
  return (
    <a href={link.href} className="group block">
      <MegaSidebarTitle label={link.label} />
      {link.description && !compact && (
        <p className="mt-1 text-sm leading-snug text-ink-muted">
          {link.description.replace(/\s+/g, " ").trim()}
        </p>
      )}
    </a>
  );
}

/** Sidebar title row — brand color + right arrow on hover (reference mega menus). */
function MegaSidebarTitle({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span
        className={`text-base font-semibold transition-colors ${
          active ? "text-brand" : "text-ink group-hover:text-brand"
        }`}
      >
        {label}
      </span>
      <Image
        src="/assets/img/menu-arrow.svg"
        alt=""
        width={14}
        height={14}
        aria-hidden
        className={`shrink-0 transition-opacity duration-150 ${
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />
    </div>
  );
}

function MotionEmailRow({
  label,
  email,
}: {
  label: string;
  email: string;
}) {
  return (
  <>
      <div className="mb-2 flex items-center gap-2">
        <EnvelopeIcon className="size-5 text-brand" aria-hidden />
        <span className="text-desc text-brand">{label}</span>
      </div>
      <a
        href={`mailto:${email}`}
        className="text-md font-medium text-ink hover:text-brand"
      >
        {email}
      </a>
    </>
  );
}