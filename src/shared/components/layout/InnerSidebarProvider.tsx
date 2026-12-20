import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";

const INNER_MIN = 168;
const INNER_MAX = 360;
const INNER_DEFAULT = 200;
const STORAGE_KEY = "app:inner-sidebar-width";

function readSavedWidth(): number {
  const saved = Number(window.localStorage.getItem(STORAGE_KEY));
  return saved >= INNER_MIN && saved <= INNER_MAX ? saved : INNER_DEFAULT;
}

interface InnerSidebarContextValue {
  isOpen: boolean;
  toggle: () => void;
  width: number;
  setWidth: (width: number) => void;
  isResizing: boolean;
  setIsResizing: (resizing: boolean) => void;
}

const InnerSidebarContext = createContext<InnerSidebarContextValue | null>(
  null,
);

interface InnerSidebarProviderProps {
  readonly children: ReactNode;
}

export function InnerSidebarProvider({ children }: InnerSidebarProviderProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [width, setWidth] = useState(readSavedWidth);
  const [isResizing, setIsResizing] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-width-inner",
      `${width}px`,
    );
  }, [width]);

  useEffect(() => {
    if (isResizing) return;
    window.localStorage.setItem(STORAGE_KEY, String(width));
  }, [width, isResizing]);

  const toggle = useCallback(() => setIsOpen((open) => !open), []);

  return (
    <InnerSidebarContext.Provider
      value={{ isOpen, toggle, width, setWidth, isResizing, setIsResizing }}
    >
      {children}
    </InnerSidebarContext.Provider>
  );
}

export function useInnerSidebar(): InnerSidebarContextValue {
  const ctx = useContext(InnerSidebarContext);
  if (!ctx)
    throw new Error("useInnerSidebar must be used within InnerSidebarProvider");
  return ctx;
}

export { INNER_MIN, INNER_MAX };
