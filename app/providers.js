"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const LangContext = createContext({
  locale: "ur",
  setLocale: () => {},
});

const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

export function Providers({ children }) {
  const [locale, setLocaleState] = useState("ur");
  const [theme, setThemeState] = useState("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const l = localStorage.getItem("cn-lang");
      const t = localStorage.getItem("cn-theme");
      if (l === "en" || l === "ur") setLocaleState(l);
      if (t === "dark" || t === "light") setThemeState(t);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale === "ur" ? "ur" : "en";
    document.documentElement.dir = locale === "ur" ? "rtl" : "ltr";
    try {
      localStorage.setItem("cn-lang", locale);
    } catch {
      /* ignore */
    }
  }, [locale, ready]);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("cn-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme, ready]);

  const setLocale = useCallback((l) => setLocaleState(l), []);
  const toggleTheme = useCallback(
    () => setThemeState((x) => (x === "dark" ? "light" : "dark")),
    []
  );

  const langValue = useMemo(
    () => ({ locale, setLocale }),
    [locale, setLocale]
  );
  const themeValue = useMemo(
    () => ({ theme, toggleTheme }),
    [theme, toggleTheme]
  );

  return (
    <LangContext.Provider value={langValue}>
      <ThemeContext.Provider value={themeValue}>{children}</ThemeContext.Provider>
    </LangContext.Provider>
  );
}

export function useLocale() {
  return useContext(LangContext);
}

export function useThemeMode() {
  return useContext(ThemeContext);
}
