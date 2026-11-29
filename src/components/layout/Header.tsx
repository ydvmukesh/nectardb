"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { HomeContactBar, HomeNavigation } from "@/types/content/home";
import { ContactBar } from "./ContactBar";
import { DesktopNavigation } from "./DesktopNavigation";
import { MegaMenu } from "./MegaMenu";
import { MobileNavigation } from "./MobileNavigation";
import { useHeaderTonePhase } from "./HeaderToneContext";

type HeaderProps = {
  contactBar: HomeContactBar;
  navigation: HomeNavigation;
  /** Light text on dark header (homepage overlay). Foundation uses solid. */
  overlayTone?: boolean;
};

export function Header({
  contactBar,
  navigation,
  overlayTone = false,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMegaId, setOpenMegaId] = useState<string | null>(null);
  const [headerBottom, setHeaderBottom] = useState(0);

  const measureHeader = useCallback(() => {
    const el = headerRef.current;
    if (!el) {
      return;
    }
    setHeaderBottom(el.getBoundingClientRect().bottom);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setSticky(window.scrollY > 50);
      measureHeader();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [measureHeader]);

  const heroPhase = useHeaderTonePhase();
  const videoOverlay = overlayTone || heroPhase === "video";
  const sliderHeader = heroPhase === "slider";
  const solid = sliderHeader || !videoOverlay || sticky;

  useEffect(() => {
    measureHeader();
    const el = headerRef.current;
    if (!el) {
      return;
    }
    const observer = new ResizeObserver(() => measureHeader());
    observer.observe(el);
    window.addEventListener("resize", measureHeader);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measureHeader);
    };
  }, [measureHeader, sticky]);
  const lightText = videoOverlay && !sticky && !sliderHeader;
  const openMegaItem =
    navigation.items.find((item) => item.id === openMegaId) ?? null;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 p-0 transition-shadow ${
        solid
          ? "bg-surface shadow-card-sm animate-[header-in_0.4s_ease_forwards]"
          : "bg-transparent"
      }`}
    >
      <div className="hidden w-full xl:block">
        <ContactBar
          data={contactBar}
          hidden={sticky}
          lightText={lightText}
        />
      </div>
      <div
        className="relative flex items-stretch"
        onMouseLeave={() => setOpenMegaId(null)}
      >
        <Container
          padding="header"
          className="flex min-w-0 flex-1 items-center justify-between gap-4 py-2 pl-4 xl:pl-0"
        >
          <a href={navigation.homeHref} className="shrink-0">
            <Image
              src={navigation.logo.src}
              alt={navigation.logo.alt}
              width={navigation.logo.width ?? 153}
              height={navigation.logo.height ?? 50}
              className="h-12 w-auto"
              priority
            />
          </a>
          <DesktopNavigation
            navigation={navigation}
            lightText={lightText}
            openMegaId={openMegaId}
            onOpenMegaIdChange={setOpenMegaId}
          />
        </Container>
        <MobileNavigation
          navigation={navigation}
          open={mobileOpen}
          onOpenChange={setMobileOpen}
          panelTop={headerBottom}
        />
        <MegaMenu item={openMegaItem} open={Boolean(openMegaId)} />
      </div>
    </header>
  );
}