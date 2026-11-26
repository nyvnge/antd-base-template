import { useEffect, useRef, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import {
  bumpTopProgress,
  doneTopProgress,
  getTopProgressSnapshot,
  startTopProgress,
  subscribeTopProgress,
} from "@/shared/lib/topProgress";

export function TopProgressBar() {
  const { progress, visible } = useSyncExternalStore(
    subscribeTopProgress,
    getTopProgressSnapshot,
  );
  const location = useLocation();
  const previousPathname = useRef(location.pathname);

  useEffect(() => {
    if (previousPathname.current === location.pathname) return;
    previousPathname.current = location.pathname;

    startTopProgress();
    const bump = setInterval(bumpTopProgress, 200);
    const finish = requestAnimationFrame(() => {
      clearInterval(bump);
      doneTopProgress();
    });

    return () => {
      clearInterval(bump);
      cancelAnimationFrame(finish);
    };
  }, [location.pathname]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 2000,
        background: "var(--ant-color-primary)",
        width: `${progress * 100}%`,
        transition: "width 200ms ease-out, opacity 200ms ease-out",
        opacity: progress === 1 ? 0 : 1,
      }}
    />
  );
}
