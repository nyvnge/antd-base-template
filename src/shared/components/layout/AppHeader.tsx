import { Input } from "antd";
import { PiListFill, PiMagnifyingGlassFill } from "react-icons/pi";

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
          <PiListFill size={18} />
        </button>
      </div>

      <Input
        placeholder="Search…"
        prefix={<PiMagnifyingGlassFill size={16} />}
        className="app-header__search"
        onFocus={(e) => e.currentTarget.blur()}
      />
    </header>
  );
}
