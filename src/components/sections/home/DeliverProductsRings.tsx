"use client";

import { useEffect, useRef, type ReactNode } from "react";

const RING_R = 21;
const RING_C = 2 * Math.PI * RING_R;

type DeliverProductsRingsProps = {
  children: ReactNode;
  className?: string;
};

/** Reference: IntersectionObserver on `.deliver-products` animates `circle.fill` stroke. */
export function DeliverProductsRings({
  children,
  className,
}: DeliverProductsRingsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const fills = root.querySelectorAll<SVGCircleElement>("circle.fill");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const animate = () => {
      fills.forEach((circle) => {
        const raw = circle.dataset.pct;
        const pct = raw ? parseFloat(raw) : 0;
        const offset = RING_C * (1 - pct / 100);
        circle.style.strokeDashoffset = String(offset);
      });
    };

    if (reducedMotion) {
      animate();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          animate();
          obs.disconnect();
          break;
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}