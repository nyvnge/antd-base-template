import type { ReactNode } from 'react';

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly badge?: number;
  readonly defaultUrl: string;
}

interface InnerNavBase {
  readonly title: string;
  readonly icon?: ReactNode;
  readonly badge?: number;
}

export interface InnerNavLink extends InnerNavBase {
  readonly url: string;
  readonly subItems?: never;
}

export interface InnerNavBranch extends InnerNavBase {
  readonly subItems: readonly InnerNavLeaf[];
  readonly url?: never;
}

export type InnerNavLeaf = InnerNavLink;
export type InnerNavItem = InnerNavLink | InnerNavBranch;

export interface InnerNavGroup {
  readonly id: string;
  readonly label: string;
  readonly items: readonly InnerNavItem[];
}

export interface InnerNavData {
  readonly groups: readonly InnerNavGroup[];
  readonly footer?: ReactNode;
}