import type { MegaPanel, NavItem } from "@/types/content/home";

/** Children for mobile drill-down (explicit `children` or derived from mega). */
export function getNavItemChildren(item: NavItem): NavItem[] | undefined {
  if (item.children && item.children.length > 0) {
    return item.children;
  }
  const mega = item.mega;
  if (!mega) {
    return undefined;
  }
  return megaToChildren(mega);
}

function megaToChildren(mega: MegaPanel): NavItem[] {
  switch (mega.type) {
    case "grid":
      return mega.links.map((link) => ({
        id: link.id,
        label: link.label,
        href: link.href,
      }));
    case "simple":
      return mega.links.map((link) => ({
        id: link.id,
        label: link.label,
        href: link.href,
      }));
    case "about":
      return mega.sidebar.map((link) => ({
        id: link.id,
        label: link.label,
        href: link.href,
      }));
    case "tabs":
      return mega.tabs.map((tab) => ({
        id: tab.id,
        label: tab.label,
        href: tab.href,
        children: tab.links.map((link) => ({
          id: link.id,
          label: link.label,
          href: link.href,
        })),
      }));
    default:
      return [];
  }
}

export function navItemHasMobilePanel(item: NavItem): boolean {
  const kids = getNavItemChildren(item);
  return Boolean(kids && kids.length > 0);
}