import { routes as dashboardRoutes } from '@/features/dashboard';
import { routes as settingsRoutes } from '@/features/settings';
import { routes as workspaceRoutes } from '@/features/workspace';
import type { AppRoute } from './router/types';

/**
 * The route registry. Each feature owns its routes in its own routes.tsx;
 * adding a feature is one import and one spread here.
 */
export const appRoutes: readonly AppRoute[] = [
  ...dashboardRoutes,
  ...workspaceRoutes,
  ...settingsRoutes,
];

export const fullscreenRoutes: readonly AppRoute[] = [];