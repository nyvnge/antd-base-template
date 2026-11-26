import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "@/shared/lib/cx";
import "./frame.css";

export type FrameVariant = "default" | "inverse" | "ghost";
export type FrameSpacing = "xs" | "sm" | "default" | "lg";

interface FrameProps extends HTMLAttributes<HTMLDivElement> {
  readonly variant?: FrameVariant;
  readonly spacing?: FrameSpacing;
  readonly stacked?: boolean;
  readonly dense?: boolean;
}

export function Frame({
  variant = "default",
  spacing = "default",
  stacked = false,
  dense = false,
  className,
  children,
  ...props
}: FrameProps) {
  return (
    <div
      className={cx("frame", className)}
      data-variant={variant}
      data-spacing={spacing}
      data-stacked={stacked ? "true" : undefined}
      data-dense={dense ? "true" : undefined}
      {...props}
    >
      {children}
    </div>
  );
}

interface FramePanelProps extends HTMLAttributes<HTMLDivElement> {
  readonly fit?: boolean;
}

export function FramePanel({ fit, className, ...props }: FramePanelProps) {
  return (
    <div
      className={cx("frame-panel", fit && "frame-panel--fit", className)}
      data-slot="frame-panel"
      {...props}
    />
  );
}

export function FrameHeader({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return <header className={cx("frame-panel__header", className)} {...props} />;
}

interface FrameHeaderRowProps extends HTMLAttributes<HTMLDivElement> {
  readonly extra?: ReactNode;
}

export function FrameHeaderRow({
  extra,
  className,
  children,
  ...props
}: FrameHeaderRowProps) {
  return (
    <div className={cx("frame-panel__header-row", className)} {...props}>
      <div className="frame-panel__header-row-main">{children}</div>
      {extra && <div className="frame-panel__header-row-extra">{extra}</div>}
    </div>
  );
}

export function FrameTitle({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("frame-panel__title", className)} {...props} />;
}

export function FrameDescription({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx("frame-panel__description", className)} {...props} />
  );
}

export function FrameFooter({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return <footer className={cx("frame-panel__footer", className)} {...props} />;
}
