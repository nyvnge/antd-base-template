import { useInnerSidebar } from "./InnerSidebarProvider";
import { cx } from "@/shared/lib/cx";

export function InnerSidebarRailToggle() {
  const { isOpen, toggle } = useInnerSidebar();

  return (
    <button
      type="button"
      aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
      onClick={toggle}
      className="rail-toggle"
      style={{
        left: isOpen
          ? "calc(var(--sidebar-width-inner) + var(--sidebar-width-rail))"
          : "var(--sidebar-width-rail)",
      }}
    >
      <span className="rail-toggle__bars">
        <span
          className={cx(
            "rail-toggle__bar",
            "rail-toggle__bar--top",
            isOpen && "is-open",
          )}
        />
        <span
          className={cx(
            "rail-toggle__bar",
            "rail-toggle__bar--bottom",
            isOpen && "is-open",
          )}
        />
      </span>

      <span className="rail-toggle__label">
        {isOpen ? "Collapse" : "Expand"}
      </span>
    </button>
  );
}
