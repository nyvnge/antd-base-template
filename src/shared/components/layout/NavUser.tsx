import { Avatar, Dropdown, Segmented, type MenuProps } from "antd";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { PiGear, PiMoon, PiSignOut, PiSun } from "react-icons/pi";
import { useThemeStore, type ColorMode } from "@/shared/stores/useThemeStore";
import { startTopProgress } from "@/shared/components/feedback/TopProgressBar";

const THEME_OPTIONS: Array<{ label: ReactNode; value: ColorMode }> = [
  { label: <PiSun size={14} aria-label="Light" />, value: "light" },
  { label: <PiMoon size={14} aria-label="Dark" />, value: "dark" },
  { label: "Auto", value: "system" },
];

export function NavUser() {
  const navigate = useNavigate();
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);

  function handleSignOut() {
    startTopProgress();
    navigate("/login");
  }

  const items: MenuProps["items"] = [
    {
      key: "theme",
      label: (
        <div onClick={(e) => e.stopPropagation()} style={{ padding: "4px 0" }}>
          <Segmented
            size="small"
            value={mode}
            onChange={(value) => setMode(value as ColorMode)}
            options={THEME_OPTIONS}
            block
          />
        </div>
      ),
    },
    { type: "divider" },
    { key: "settings", icon: <PiGear size={16} />, label: "Preferences" },
    {
      key: "signout",
      icon: <PiSignOut size={16} />,
      label: "Sign out",
      danger: true,
      onClick: handleSignOut,
    },
  ];

  return (
    <Dropdown menu={{ items }} placement="topLeft" trigger={["click"]}>
      <button type="button" className="app-rail__user" aria-label="Account">
        <Avatar size={24} shape="square" className="app-rail__avatar">
          N
        </Avatar>
      </button>
    </Dropdown>
  );
}
