import { useEffect, useMemo, useState, type ReactNode } from "react";
import { App as AntdApp, ConfigProvider } from "antd";
import { useThemeStore } from "@/shared/stores/useThemeStore";
import { darkTheme, lightTheme } from "@/shared/theme/antd-theme";

function useResolvedScheme(
  mode: "light" | "dark" | "system",
): "light" | "dark" {
  const getSystem = (): "light" | "dark" =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  const [system, setSystem] = useState<"light" | "dark">(getSystem);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setSystem(getSystem());
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return mode === "system" ? system : mode;
}

interface ThemeProviderProps {
  readonly children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const mode = useThemeStore((s) => s.mode);
  const scheme = useResolvedScheme(mode);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", scheme);
  }, [scheme]);

  const theme = useMemo(
    () => (scheme === "dark" ? darkTheme : lightTheme),
    [scheme],
  );

  return (
    <ConfigProvider theme={theme}>
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  );
}
