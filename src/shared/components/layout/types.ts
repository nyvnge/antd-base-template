import type { ReactNode } from 'react';

export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly badge?: number;
  /** Where this rail icon links to — the section's default page. */
  readonly defaultUrl: string;
}

export interface InnerNavLeaf {
  readonly title: string;
  readonly url: string;
  readonly icon?: ReactNode;
  readonly badge?: number;
}

export interface InnerNavItem {
  readonly title: string;
  readonly icon?: ReactNode;
  readonly url?: string;
  readonly badge?: number;
  readonly subItems?: readonly InnerNavLeaf[];
}

export interface InnerNavGroup {
  readonly id: string;
  readonly label: string;
  readonly items: readonly InnerNavItem[];
}

export interface InnerNavData {
  readonly groups: readonly InnerNavGroup[];
  readonly footer?: ReactNode;
}