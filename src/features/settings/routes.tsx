import { lazy } from 'react';
import type { AppRoute } from '@/app/router/types';

const GeneralSettingsPage = lazy(() =>
  import('./pages/GeneralSettingsPage').then((m) => ({
    default: m.GeneralSettingsPage,
  })),
);

export const routes: readonly AppRoute[] = [
  {
    key: '/settings',
    name: 'General Settings',
    section: 'settings',
    permissions: 'SETTINGS',
    element: <GeneralSettingsPage />,
  },
];