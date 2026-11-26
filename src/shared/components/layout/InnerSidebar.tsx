import {
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cx } from "@/shared/lib/cx";
import { INNER_MAX, INNER_MIN, useInnerSidebar } from "./InnerSidebarProvider";

function InnerSidebarResizeHandle() {
  const { width, setWidth, isResizing, setIsResizing } = useInnerSidebar();
  const drag = useRef<{ startX: number; startWidth: number } | null>(null);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = { startX: event.clientX, startWidth: width };
    setIsResizing(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const next =
      drag.current.startWidth + (event.clientX - drag.current.startX);
    setWidth(Math.min(INNER_MAX, Math.max(INNER_MIN, Math.round(next))));
  };

  const endResize = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    setIsResizing(false);
    event.currentTarget.releasePointerCapture(event.pointerId);
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  };

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize sidebar"
      className="inner-sidebar-resize-handle"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endResize}
      onPointerCancel={endResize}
    >
      <span
        className={cx("inner-sidebar-resize-grip", isResizing && "is-resizing")}
      />
    </div>
  );
}

interface InnerSidebarProps {
  readonly label: string;
  readonly children: ReactNode;
}

export function InnerSidebar({ label, children }: InnerSidebarProps) {
  const { isOpen, isResizing } = useInnerSidebar();

  return (
    <aside
      aria-label={`${label} navigation`}
      className={cx(
        "inner-sidebar",
        !isOpen && "is-collapsed",
        isResizing && "is-resizing",
      )}
    >
      <div className="inner-sidebar__content">{children}</div>
      {isOpen && <InnerSidebarResizeHandle />}
    </aside>
  );
}
