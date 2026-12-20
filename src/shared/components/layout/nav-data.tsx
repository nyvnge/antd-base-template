import {
  PiGear,
  PiGearFill,
  PiHouse,
  PiHouseFill,
  PiSquaresFourFill,
  PiStack,
} from "react-icons/pi";
import type { InnerNavData, NavItem } from "./types";

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <PiHouseFill />,
    defaultUrl: "/dashboard",
  },
  {
    id: "workspace",
    label: "Workspace",
    icon: <PiSquaresFourFill />,
    defaultUrl: "/workspace/example",
  },
  {
    id: "settings",
    label: "Settings",
    icon: <PiGearFill />,
    defaultUrl: "/settings",
  },
];

export const INNER_NAV: Record<string, InnerNavData> = {
  dashboard: {
    groups: [
      {
        id: "overview",
        label: "Overview",
        items: [{ title: "Overview", icon: <PiHouse />, url: "/dashboard" }],
      },
    ],
  },
  workspace: {
    groups: [
      {
        id: "records",
        label: "Records",
        items: [
          {
            title: "Example Module",
            icon: <PiStack />,
            subItems: [
              { title: "List", url: "/workspace/example" },
              { title: "Create New", url: "/workspace/example/new" },
            ],
          },
        ],
      },
    ],
  },
  settings: {
    groups: [
      {
        id: "general",
        label: "General",
        items: [
          { title: "General Settings", icon: <PiGear />, url: "/settings" },
        ],
      },
    ],
  },
};
