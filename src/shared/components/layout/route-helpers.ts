import { NAV_ITEMS } from "./nav-data";

export function sectionFromPathname(pathname: string): string {
  const match = NAV_ITEMS.find(
    (item) => pathname === `/${item.id}` || pathname.startsWith(`/${item.id}/`),
  );
  return match?.id ?? NAV_ITEMS[0]?.id ?? "";
}

export function pageLabelFromPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const last = segments.at(-1) ?? "";
  return last
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
