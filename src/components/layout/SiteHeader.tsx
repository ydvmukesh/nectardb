import type { HomeContactBar, HomeNavigation } from "@/types/content/home";
import { Header } from "./Header";

type SiteHeaderProps = {
  contactBar: HomeContactBar;
  navigation: HomeNavigation;
  overlayTone?: boolean;
};

export function SiteHeader(props: SiteHeaderProps) {
  return <Header {...props} />;
}