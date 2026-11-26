import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, type MenuProps } from "antd";
import { INNER_NAV } from "./nav-data";
import type { InnerNavItem, InnerNavLeaf } from "./types";

type MenuItem = Required<MenuProps>["items"][number];

function toMenuItem(item: InnerNavItem, index: number): MenuItem {
  if (item.subItems?.length) {
    return {
      key: `group-${index}-${item.title}`,
      icon: item.icon,
      label: item.title,
      children: item.subItems.map((sub: InnerNavLeaf) => ({
        key: sub.url,
        label: sub.title,
      })),
    };
  }
  return {
    key: item.url ?? `${item.title}-${index}`,
    icon: item.icon,
    label: item.title,
  };
}

function collectUrls(items: readonly InnerNavItem[]): string[] {
  return items.flatMap((item) => {
    if (item.subItems?.length) return item.subItems.map((sub) => sub.url);
    return item.url ? [item.url] : [];
  });
}

interface InnerSidebarContentProps {
  readonly activeSection: string;
}

export function InnerSidebarContent({
  activeSection,
}: InnerSidebarContentProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const navData = INNER_NAV[activeSection];

  const { menuItems, openKeys, selectedKeys } = useMemo(() => {
    if (!navData)
      return {
        menuItems: [] as MenuItem[],
        openKeys: [] as string[],
        selectedKeys: [] as string[],
      };

    const items: MenuItem[] = navData.groups.map((group) => ({
      key: `section-${group.id}`,
      type: "group" as const,
      label: group.label,
      children: group.items.map(toMenuItem),
    }));

    const allUrls = navData.groups.flatMap((group) => collectUrls(group.items));
    const matchedUrl = allUrls
      .filter(
        (url) =>
          location.pathname === url || location.pathname.startsWith(`${url}/`),
      )
      .sort((a, b) => b.length - a.length)[0];

    const parentKeys = navData.groups.flatMap((group) =>
      group.items
        .filter((item) => item.subItems?.some((sub) => sub.url === matchedUrl))
        .map((item, idx) => `group-${idx}-${item.title}`),
    );

    return {
      menuItems: items,
      openKeys: parentKeys,
      selectedKeys: matchedUrl ? [matchedUrl] : [],
    };
  }, [navData, location.pathname]);

  if (!navData) return null;

  return (
    <Menu
      mode="inline"
      items={menuItems}
      selectedKeys={selectedKeys}
      defaultOpenKeys={openKeys}
      style={{ border: "none", background: "transparent" }}
      onClick={({ key }) => {
        if (key.startsWith("group-")) return;
        navigate(key);
      }}
    />
  );
}
