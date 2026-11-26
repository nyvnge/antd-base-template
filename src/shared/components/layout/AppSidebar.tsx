import { Badge, Tooltip } from "antd";
import { cx } from "@/shared/lib/cx";
import { Logo } from "./Logo";
import { NavUser } from "./NavUser";
import { NAV_ITEMS } from "./nav-data";

interface AppSidebarProps {
  readonly activeSection: string;
  readonly onSectionChange: (id: string) => void;
}

export function AppSidebar({
  activeSection,
  onSectionChange,
}: AppSidebarProps) {
  return (
    <nav className="app-rail" aria-label="Primary">
      <div className="app-rail__logo">
        <Logo />
      </div>

      <ul className="app-rail__items">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <Tooltip title={item.label} placement="right">
              <button
                type="button"
                aria-label={item.label}
                aria-current={activeSection === item.id ? "page" : undefined}
                className={cx(
                  "app-rail__button",
                  activeSection === item.id && "is-active",
                )}
                onClick={() => onSectionChange(item.id)}
              >
                {item.badge !== undefined && item.badge > 0 ? (
                  <Badge count={item.badge} size="small" offset={[2, -2]}>
                    <span className="app-rail__icon">{item.icon}</span>
                  </Badge>
                ) : (
                  <span className="app-rail__icon">{item.icon}</span>
                )}
              </button>
            </Tooltip>
          </li>
        ))}
      </ul>

      <div className="app-rail__footer">
        <NavUser />
      </div>
    </nav>
  );
}
