import { Drawer } from 'antd';
import { Link } from 'react-router-dom';
import { cx } from '@/shared/lib/cx';
import { InnerSidebarContent } from './InnerSidebarContent';
import { Logo } from './Logo';
import { NavUser } from './NavUser';
import { NAV_ITEMS } from './nav-data';

interface MobileNavDrawerProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly activeSection: string;
}

export function MobileNavDrawer({ open, onClose, activeSection }: MobileNavDrawerProps) {
  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="left"
      width={300}
      closable={false}
      styles={{ body: { padding: 0 } }}
    >
      <div className="mobile-nav" onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target.closest('a')) onClose();
      }}>
        <div className="mobile-nav__rail">
          <div className="mobile-nav__logo">
            <Logo />
          </div>

          <ul className="mobile-nav__rail-items">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    to={item.defaultUrl}
                    aria-label={item.label}
                    aria-current={isActive ? 'page' : undefined}
                    className={cx('app-rail__button', isActive && 'is-active')}
                  >
                    <span className="app-rail__icon">{item.icon}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mobile-nav__rail-footer">
            <NavUser />
          </div>
        </div>

        <div className="mobile-nav__inner">
          <InnerSidebarContent activeSection={activeSection} />
        </div>
      </div>
    </Drawer>
  );
}