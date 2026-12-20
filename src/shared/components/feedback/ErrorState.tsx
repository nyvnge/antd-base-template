import type { ReactNode } from "react";
import { cx } from "@/shared/lib/cx";
import "./feedback.css";

interface ErrorStateProps {
  /** Small label above the title, e.g. "404". */
  readonly code?: string;
  readonly title: string;
  readonly description: ReactNode;
  readonly actions?: ReactNode;
  /** Centre in the viewport (no shell around it) instead of the content area. */
  readonly fullscreen?: boolean;
  /** Extra detail shown in a monospace block, e.g. an error message in dev. */
  readonly detail?: string;
}

/**
 * The one layout every error and empty-route page uses, so a 404, a 403, a
 * crashed page and a downed API all look like the same product.
 */
export function ErrorState({
  code,
  title,
  description,
  actions,
  fullscreen = false,
  detail,
}: ErrorStateProps) {
  return (
    <div className={cx("error-state", fullscreen && "is-fullscreen")}>
      <div className="error-state__body">
        {code ? <span className="error-state__code">{code}</span> : null}
        <h1 className="error-state__title">{title}</h1>
        <p className="error-state__description">{description}</p>
        {detail ? <pre className="error-state__detail">{detail}</pre> : null}
        {actions ? <div className="error-state__actions">{actions}</div> : null}
      </div>
    </div>
  );
}
