"use client";

import { useEffect, useState } from "react";

type HeroRotatingCategoriesProps = {
  categories: string[];
  intervalMs?: number;
};

export function HeroRotatingCategories({
  categories,
  intervalMs = 2500,
}: HeroRotatingCategoriesProps) {
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (categories.length <= 1) {
      return;
    }
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      return;
    }
    const id = window.setInterval(() => {
      setAnimating(true);
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % categories.length);
        setAnimating(false);
      }, 450);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [categories.length, intervalMs]);

  const current = categories[index] ?? categories[0] ?? "";

  return (
    <span
      className={[
        "hero-animate-txt inline-block h-11 overflow-hidden text-[2rem] font-bold leading-[1.5] text-accent",
        animating ? "hero-animate-txt-out" : "hero-animate-txt-in",
      ].join(" ")}
    >
      {current}
    </span>
  );
}