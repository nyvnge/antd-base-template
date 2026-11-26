import { Avatar, Dropdown, Segmented, type MenuProps } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  PiGearFill,
  PiMoonFill,
  PiSignOutFill,
  PiSunFill,
} from 'react-icons/pi';
import { useThemeStore, type ColorMode } from '@/shared/stores/useThemeStore';
import { startTopProgress } from '@/shared/components/feedback/TopProgressBar';

const THEME_OPTIONS: Array<{ label: React.ReactNode; value: ColorMode }> = [
  { label: <PiSunFill size={14} />, value: 'light' },
  { label: <PiMoonFill size={14} />, value: 'dark' },
  { label: 'Auto', value: 'system' },
];

export function NavUser() {
  const navigate = useNavigate();
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);

  function handleSignOut() {
    startTopProgress();
    navigate('/login');
  }

  const items: MenuProps['items'] = [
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
    { key: 'settings', icon: <PiGearFill size={16} />, label: 'Preferences' },
    {
      key: 'signout',
      icon: <PiSignOutFill size={16} />,
      label: 'Sign out',
      danger: true,
      onClick: handleSignOut,
    },
  ];

  return (
    <Dropdown menu={{ items }} placement="topLeft" trigger={['click']}>
      <button type="button" className="app-rail__button" aria-label="Account">
        <Avatar size={28} style={{ background: 'var(--ant-color-primary)' }}>
          N
        </Avatar>
      </button>
    </Dropdown>
  );
}