import { HomeIcon, MatchesIcon, MoreIcon, SquadIcon } from "./icons";

export type NavItem = {
  href: string;
  label: string;
  Icon: typeof HomeIcon;
};

export const navItems: NavItem[] = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/matches", label: "Matches", Icon: MatchesIcon },
  { href: "/squad", label: "Squad", Icon: SquadIcon },
  { href: "/more", label: "More", Icon: MoreIcon },
];

/** Active when the path equals the href, or is nested under it (for non-root items). */
export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
