import { Input } from "antd";
import { PiList, PiMagnifyingGlass } from "react-icons/pi";

interface AppHeaderProps {
  readonly onMenuClick: () => void;
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__left">
        <button
          type="button"
          aria-label="Open navigation"
          className="app-header__menu-button"
          onClick={onMenuClick}
        >
          <PiList size={18} />
        </button>
      </div>

      <Input
        placeholder="Search…"
        prefix={
          <span className="app-header__search-icon" aria-hidden="true">
            <PiMagnifyingGlass />
          </span>
        }
        className="app-header__search"
        onFocus={
          (e) => e.currentTarget.blur()
        }
      />
    </header>
  );
}
