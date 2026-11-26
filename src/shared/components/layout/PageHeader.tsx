import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import "./page-header.css";

interface PageHeaderProps {
  crumbs: string[];
  actions?: ReactNode;
}

export function PageHeader({ crumbs, actions }: PageHeaderProps) {
  const trail = crumbs.slice(0, -1);
  const current = crumbs[crumbs.length - 1];

  return (
    <header className="page-header" aria-label="Page header">
      <nav className="page-header__crumbs" aria-label="Breadcrumb">
        {trail.map((crumb, index) => (
          <Fragment key={crumb}>
            <span className="page-header__crumb page-header__crumb--trail">
              {index === 0 ? <Link to="/">{crumb}</Link> : crumb}
            </span>
            <span className="page-header__crumb-sep" aria-hidden="true">
              /
            </span>
          </Fragment>
        ))}
        <span className="page-header__crumb page-header__crumb--current">
          {current}
        </span>
      </nav>

      {actions ? <div className="page-header__actions">{actions}</div> : null}
    </header>
  );
}
