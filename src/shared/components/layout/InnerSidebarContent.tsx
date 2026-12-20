import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { PiCaretRight } from "react-icons/pi";
import { cx } from "@/shared/lib/cx";
import { INNER_NAV } from "./nav-data";
import type { InnerNavBranch, InnerNavItem } from "./types";

function matchActiveUrl(
  urls: readonly string[],
  pathname: string,
): string | undefined {
  if (urls.includes(pathname)) return pathname;
  return urls
    .filter((url) => url !== "/" && pathname.startsWith(`${url}/`))
    .sort((a, b) => b.length - a.length)[0];
}

function itemUrls(item: InnerNavItem): string[] {
  return item.subItems ? item.subItems.map((sub) => sub.url) : [item.url];
}

function NavBadge({ count }: { readonly count?: number }) {
  if (!count) return null;
  return <span className="inner-nav__badge">{count}</span>;
}

interface NavLinkProps {
  readonly url: string;
  readonly title: string;
  readonly icon?: ReactNode;
  readonly badge?: number;
  readonly isActive: boolean;
}

function NavLink({ url, title, icon, badge, isActive }: NavLinkProps) {
  return (
    <Link
      to={url}
      aria-current={isActive ? "page" : undefined}
      className={cx("inner-nav__item", isActive && "is-active")}
    >
      {icon ? <span className="inner-nav__icon">{icon}</span> : null}
      <span className="inner-nav__label">{title}</span>
      <NavBadge count={badge} />
    </Link>
  );
}

interface NavBranchProps {
  readonly item: InnerNavBranch;
  readonly activeUrl?: string;
}

function NavBranch({ item, activeUrl }: NavBranchProps) {
  const containsActive = item.subItems.some((sub) => sub.url === activeUrl);
  const [open, setOpen] = useState(containsActive);

  const [seenActiveUrl, setSeenActiveUrl] = useState(activeUrl);
  if (activeUrl !== seenActiveUrl) {
    setSeenActiveUrl(activeUrl);
    if (containsActive) setOpen(true);
  }

  return (
    <li className={cx("inner-nav__branch", open && "is-open")}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={cx("inner-nav__item", containsActive && "is-ancestor")}
      >
        {item.icon ? <span className="inner-nav__icon">{item.icon}</span> : null}
        <span className="inner-nav__label">{item.title}</span>
        <NavBadge count={item.badge} />
        <span className="inner-nav__caret" aria-hidden="true">
          <PiCaretRight />
        </span>
      </button>

      {open ? (
        <ul className="inner-nav__sublist">
          {item.subItems.map((sub) => (
            <li key={sub.url}>
              <NavLink {...sub} isActive={sub.url === activeUrl} />
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

interface InnerSidebarContentProps {
  readonly activeSection: string;
}

export function InnerSidebarContent({
  activeSection,
}: InnerSidebarContentProps) {
  const { pathname } = useLocation();
  const navData = INNER_NAV[activeSection];
  if (!navData) return null;

  const urls = navData.groups.flatMap((group) => group.items.flatMap(itemUrls));
  const activeUrl = matchActiveUrl(urls, pathname);

  return (
    <>
      <nav className="inner-nav">
        {navData.groups.map((group, index) => (
          <section key={group.id}>
            {index > 0 ? <div className="inner-nav__separator" /> : null}
            <p className="inner-nav__section-title">{group.label}</p>
            <ul className="inner-nav__list">
              {group.items.map((item) =>
                item.subItems ? (
                  <NavBranch
                    key={item.title}
                    item={item}
                    activeUrl={activeUrl}
                  />
                ) : (
                  <li key={item.url}>
                    <NavLink {...item} isActive={item.url === activeUrl} />
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
      </nav>

      {navData.footer ? (
        <div className="inner-nav__footer">{navData.footer}</div>
      ) : null}
    </>
  );
}
