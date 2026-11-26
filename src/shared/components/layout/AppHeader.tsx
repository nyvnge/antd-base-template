import { Breadcrumb, Input } from 'antd';
import { PiMagnifyingGlassFill } from 'react-icons/pi';
import { NAV_ITEMS } from './nav-data';

interface AppHeaderProps {
  readonly activeSection: string;
  readonly pageLabel: string;
}

export function AppHeader({ activeSection, pageLabel }: AppHeaderProps) {
  const sectionLabel = NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? '';

  return (
    <header className="app-header">
      <Breadcrumb
        items={[{ title: sectionLabel }, { title: pageLabel }]}
        style={{ fontSize: 13 }}
      />

      <Input
        placeholder="Search…"
        prefix={<PiMagnifyingGlassFill size={16} />}
        className="app-header__search"
        onFocus={(e) => e.currentTarget.blur()}
      />
    </header>
  );
}