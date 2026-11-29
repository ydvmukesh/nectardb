import type { HomeClientLogos } from "@/types/content/home";
import { ClientLogosSlider } from "./ClientLogosSlider";

type ClientLogosSectionProps = {
  content: HomeClientLogos;
};

export function ClientLogosSection({ content }: ClientLogosSectionProps) {
  return (
    <section
      className="w-full overflow-x-clip pt-5"
      aria-label="Client logos"
    >
      <ClientLogosSlider content={content} />
    </section>
  );
}