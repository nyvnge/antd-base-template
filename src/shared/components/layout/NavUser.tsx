import { Avatar, Dropdown, Segmented, type MenuProps } from 'antd';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { PiGear, PiMoon, PiSignOut, PiSun } from 'react-icons/pi';
import { authService } from '@/features/auth/services/auth.service';
import { initialsOf, useSessionStore } from '@/shared/auth/session';
import { startTopProgress } from '@/shared/components/feedback/TopProgressBar';
import { useThemeStore, type ColorMode } from '@/shared/stores/useThemeStore';

const THEME_OPTIONS: Array<{ label: ReactNode; value: ColorMode }> = [
  { label: <PiSun size={14} aria-label="Light" />, value: 'light' },
  { label: <PiMoon size={14} aria-label="Dark" />, value: 'dark' },
  { label: 'Auto', value: 'system' },
];

export function NavUser() {
  const navigate = useNavigate();
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);
  const user = useSessionStore((s) => s.session?.user);
  const clearSession = useSessionStore((s) => s.clearSession);

  async function handleSignOut() {
    // Clear locally even if the server call fails: the user asked to leave.
    await authService.signOut().catch(() => undefined);
    clearSession();
    startTopProgress();
    navigate('/login', { replace: true });
  }

  const items: MenuProps['items'] = [
    ...(user
      ? [
          {
            key: 'user',
            disabled: true,
            label: (
              <div className="nav-user__identity">
                <span className="nav-user__name">{user.name}</span>
                <span className="nav-user__email">{user.email}</span>
              </div>
            ),
          },
          { type: 'divider' as const },
        ]
      : []),
    {
      key: 'theme',
      label: (
        <div onClick={(e) => e.stopPropagation()} style={{ padding: '4px 0' }}>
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
    { type: 'divider' },
    { key: 'settings', icon: <PiGear size={16} />, label: 'Preferences' },
    {
      key: 'signout',
      icon: <PiSignOut size={16} />,
      label: 'Sign out',
      danger: true,
      onClick: () => void handleSignOut(),
    },
  ];

  return (
    <Dropdown menu={{ items }} placement="topLeft" trigger={['click']}>
      <button
        type="button"
        className="app-rail__user"
        aria-label={user ? `Account for ${user.name}` : 'Account'}
      >
        <Avatar size={24} shape="square" className="app-rail__avatar">
          {user ? initialsOf(user.name) : '?'}
        </Avatar>
      </button>
    </Dropdown>
  );
}
