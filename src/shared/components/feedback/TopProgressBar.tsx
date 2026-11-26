import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const CAP = 90;
const TAU = 1100;
const MIN_VISIBLE = 400;
const GLIDE_MS = 350;
const FADE_MS = 350;
const SAFETY_MS = 12000;

let startExternally: (() => void) | null = null;
let finishExternally: (() => void) | null = null;

let initialLoadShown = false;

export function startTopProgress() {
  startExternally?.();
}

function isModified(e: MouseEvent) {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
}

function navigableTarget(e: MouseEvent): string | null {
  if (e.defaultPrevented || e.button !== 0 || isModified(e)) return null;
  const anchor = (e.target as Element | null)?.closest?.("a");
  if (!anchor) return null;
  if (anchor.target && anchor.target !== "_self") return null;
  if (anchor.hasAttribute("download")) return null;
  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#")) return null;
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  if (
    url.pathname === window.location.pathname &&
    url.search === window.location.search
  ) {
    return null;
  }
  return url.pathname + url.search;
}

export function TopProgressBar() {
  const location = useLocation();

  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<"idle" | "loading" | "waiting" | "closing">("idle");
  const startTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seqRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const reducedRef = useRef(false);
  const mountedRef = useRef(false);

  useEffect(() => {
    reducedRef.current =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const clearSeq = () => {
      seqRef.current.forEach(clearTimeout);
      seqRef.current = [];
    };
    const seq = (fn: () => void, ms: number) => {
      const id = setTimeout(fn, ms);
      seqRef.current.push(id);
      return id;
    };

    const reset = () => {
      stateRef.current = "idle";
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (safetyRef.current) clearTimeout(safetyRef.current);
      clearSeq();
      if (barRef.current) {
        barRef.current.style.transition = "none";
        barRef.current.style.width = "0%";
      }
      if (wrapRef.current) wrapRef.current.style.opacity = "0";
    };

    const finish = () => {
      if (stateRef.current !== "loading") return;
      stateRef.current = "waiting";
      if (safetyRef.current) clearTimeout(safetyRef.current);
      const elapsed = performance.now() - startTimeRef.current;
      const wait = Math.max(0, MIN_VISIBLE - elapsed);
      seq(() => {
        stateRef.current = "closing";
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (barRef.current) {
          barRef.current.style.transition = `width ${GLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
          barRef.current.style.width = "100%";
        }
        seq(() => {
          if (wrapRef.current) {
            wrapRef.current.style.transition = `opacity ${FADE_MS}ms ease-out`;
            wrapRef.current.style.opacity = "0";
          }
          seq(reset, FADE_MS);
        }, GLIDE_MS);
      }, wait);
    };

    const begin = () => {
      if (stateRef.current !== "idle") return;
      clearSeq();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stateRef.current = "loading";
      startTimeRef.current = performance.now();
      if (wrapRef.current) {
        wrapRef.current.style.transition = "none";
        wrapRef.current.style.opacity = "1";
      }
      if (barRef.current) {
        barRef.current.style.transition = "none";
        barRef.current.style.width = "0%";
      }
      safetyRef.current = setTimeout(finish, SAFETY_MS);
      if (reducedRef.current) {
        if (barRef.current) barRef.current.style.width = `${CAP}%`;
        return;
      }
      const tick = () => {
        if (stateRef.current !== "loading" && stateRef.current !== "waiting")
          return;
        const elapsed = performance.now() - startTimeRef.current;
        const pct = CAP * (1 - Math.exp(-elapsed / TAU));
        if (barRef.current) barRef.current.style.width = `${pct}%`;
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    startExternally = begin;
    finishExternally = finish;

    const onClick = (e: MouseEvent) => {
      if (navigableTarget(e)) begin();
    };
    const onPopState = () => begin();

    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("popstate", onPopState);

    if (!initialLoadShown) {
      initialLoadShown = true;
      begin();
      finish();
    }

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("popstate", onPopState);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (safetyRef.current) clearTimeout(safetyRef.current);
      clearSeq();
      startExternally = null;
      finishExternally = null;
      initialLoadShown = false;
    };
  }, []);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    finishExternally?.();
  }, [location.pathname, location.search]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="top-progress-wrap">
      <div ref={barRef} className="top-progress-bar" />
    </div>
  );
}
