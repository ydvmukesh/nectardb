import brandAssetsJson from "@/data/brand-assets.json";
import type { ContentImage } from "@/types/content/home";

export const brandAssets = brandAssetsJson;

/** Apply shared logo `src` / dimensions; keeps per-section `id` and `alt`. */
export function withBrandLogo(logo: ContentImage): ContentImage {
  return {
    ...logo,
    src: brandAssets.logo.src,
    width: brandAssets.logo.width,
    height: brandAssets.logo.height,
  };
}