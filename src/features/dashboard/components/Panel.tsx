import type { ReactNode } from "react";
import { cx } from "@/shared/lib/cx";

interface PanelProps {
  readonly title?: ReactNode;
  readonly description?: ReactNode;
  readonly extra?: ReactNode;
  readonly footer?: ReactNode;
  readonly children: ReactNode;
  readonly className?: string;
  readonly bodyClassName?: string;
}

export function Panel({
  title,
  description,
  extra,
  footer,
  children,
  className,
  bodyClassName,
}: PanelProps) {
  const hasHeader = Boolean(title || description || extra);

  return (
    <div className={cx("panel", className)}>
      {hasHeader && (
        <div className="panel__header">
          <div className="panel__heading">
            {title && <h3 className="panel__title">{title}</h3>}
            {description && <p className="panel__description">{description}</p>}
          </div>
          {extra && <div className="panel__extra">{extra}</div>}
        </div>
      )}
      <div className={cx("panel__body", bodyClassName)}>{children}</div>
      {footer && <div className="panel__footer">{footer}</div>}
    </div>
  );
}
