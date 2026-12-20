import { Spin } from "antd";
import { cx } from "@/shared/lib/cx";
import "./feedback.css";

interface PageLoaderProps {
  readonly fullscreen?: boolean;
}

export function PageLoader({ fullscreen = false }: PageLoaderProps) {
  return (
    <div
      className={cx("page-loader", fullscreen && "is-fullscreen")}
      role="status"
      aria-live="polite"
    >
      <Spin size="small" />
      <span className="page-loader__label">Loading</span>
    </div>
  );
}
