import type { ReactNode } from "react";

/**
 * One entry in the route registry. Features export arrays of these from
 * their `routes.tsx`; the router renders them and the shell reads their
 * metadata for breadcrumbs, the tab title and the active rail section.
 */
export interface AppRoute {
  /**
   * Absolute path, e.g. "/workspace/example". A child whose key equals its
   * parent's key becomes the parent's index page (the PMS convention).
   */
  readonly key: string;
  /** Breadcrumb label and browser-tab title. */
  readonly name: string;
  /** The page. A parent with children may omit it to render an <Outlet />. */
  readonly element?: ReactNode;
  /** Permission code required. Omit to allow any signed-in user. */
  readonly permissions?: string;
  /** Rail section id (a NAV_ITEMS id). Children inherit it from the parent. */
  readonly section?: string;
  /** Set for pages that render their own header instead of the shared one. */
  readonly hidePageHeader?: boolean;
  readonly children?: readonly AppRoute[];
}

/** What the shell knows about the page on screen. */
export interface RouteMeta {
  /** Names from the outermost matched route to the page, for breadcrumbs. */
  readonly trail: readonly string[];
  /** The page's own name, for the tab title. */
  readonly name: string;
  readonly section: string;
  readonly hidePageHeader: boolean;
}
