/**
 * Single source for shared brand asset paths (used by extract scripts).
 * Runtime merges the same file in src/lib/content/brand-assets.ts.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..", "..");
const brandAssetsPath = path.join(root, "src", "data", "brand-assets.json");

export const brandAssets = JSON.parse(
  fs.readFileSync(brandAssetsPath, "utf8"),
);

/** @param {Partial<{ id: string; alt: string }>} overrides */
export function brandLogo(overrides = {}) {
  return {
    id: overrides.id ?? "brand-logo",
    src: brandAssets.logo.src,
    width: brandAssets.logo.width,
    height: brandAssets.logo.height,
    alt: overrides.alt ?? "Hyperlink InfoSystem",
  };
}