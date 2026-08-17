"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useServerInsertedHTML } from "next/navigation";

const STORAGE_KEY = "theme";
const MEDIA = "(prefers-color-scheme: dark)";

type Theme = "light" | "dark" | "system";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: string) => void;
  resolvedTheme: "light" | "dark" | undefined;
  systemTheme: "light" | "dark" | undefined;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}")||"light";var r=t;if(t==="system"){r=window.matchMedia("${MEDIA}").matches?"dark":"light";}var d=document.documentElement;d.classList.remove("light","dark");d.classList.add(r);d.style.colorScheme=r;}catch(e){}})();`;

function getSystemTheme(): "light" | "dark" {
  return window.matchMedia(MEDIA).matches ? "dark" : "light";
}

function applyTheme(resolved: "light" | "dark", disableTransition: boolean) {
  const root = document.documentElement;

  if (disableTransition) {
    const style = document.createElement("style");
    style.appendChild(
      document.createTextNode(
        "*,*::before,*::after{transition:none!important}"
      )
    );
    document.head.appendChild(style);
    void window.getComputedStyle(document.body);
    setTimeout(() => {
      style.parentNode?.removeChild(style);
    }, 1);
  }

  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
}

function normalizeTheme(value: string | null): Theme {
  if (value === "dark" || value === "light" || value === "system") return value;
  return "light";
}

export function ThemeProvider({
  children,
  disableTransitionOnChange = true,
}: {
  children: ReactNode;
  disableTransitionOnChange?: boolean;
}) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [resolvedTheme, setResolvedTheme] = useState<
    "light" | "dark" | undefined
  >(undefined);
  const [systemTheme, setSystemTheme] = useState<"light" | "dark" | undefined>(
    undefined
  );

  // Injects outside the client React tree — avoids React 19 script warning.
  useServerInsertedHTML(() => (
    <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
  ));

  useEffect(() => {
    const stored = normalizeTheme(localStorage.getItem(STORAGE_KEY));
    const system = getSystemTheme();
    const resolved = stored === "system" ? system : stored;

    setThemeState(stored);
    setSystemTheme(system);
    setResolvedTheme(resolved);
    applyTheme(resolved, disableTransitionOnChange);

    const mq = window.matchMedia(MEDIA);
    const onChange = (event: MediaQueryListEvent) => {
      const nextSystem = event.matches ? "dark" : "light";
      setSystemTheme(nextSystem);
      setThemeState((current) => {
        if (current === "system") {
          setResolvedTheme(nextSystem);
          applyTheme(nextSystem, disableTransitionOnChange);
        }
        return current;
      });
    };
    mq.addEventListener("change", onChange);

    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      const next = normalizeTheme(event.newValue);
      const systemNow = getSystemTheme();
      const resolvedNow = next === "system" ? systemNow : next;
      setThemeState(next);
      setSystemTheme(systemNow);
      setResolvedTheme(resolvedNow);
      applyTheme(resolvedNow, disableTransitionOnChange);
    };
    window.addEventListener("storage", onStorage);

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [disableTransitionOnChange]);

  const setTheme = useCallback(
    (next: string) => {
      const value = normalizeTheme(next);
      const system = getSystemTheme();
      const resolved = value === "system" ? system : value;
      localStorage.setItem(STORAGE_KEY, value);
      applyTheme(resolved, disableTransitionOnChange);
      setThemeState(value);
      setSystemTheme(system);
      setResolvedTheme(resolved);
    },
    [disableTransitionOnChange]
  );

  const value = useMemo(
    () => ({ theme, setTheme, resolvedTheme, systemTheme }),
    [theme, setTheme, resolvedTheme, systemTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      theme: undefined as Theme | undefined,
      setTheme: (_theme: string) => {},
      resolvedTheme: undefined as "light" | "dark" | undefined,
      systemTheme: undefined as "light" | "dark" | undefined,
    };
  }
  return ctx;
}
