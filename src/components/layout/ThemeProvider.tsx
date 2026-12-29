"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "dark" | "light" | "system";
interface ThemeCtx { theme: ThemeMode; resolvedTheme: "dark" | "light"; setTheme: (m: ThemeMode) => void; }
const ThemeContext = createContext<ThemeCtx>({ theme: "dark", resolvedTheme: "dark", setTheme: () => {} });
const KEY = "virtus_theme_mode";

function resolveMode(m: ThemeMode): "dark" | "light" {
  if (m === "light" || m === "dark") return m;
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [resolvedTheme, setResolvedTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    let saved: ThemeMode = "dark";
    try { const r = localStorage.getItem(KEY); if (r === "light" || r === "dark" || r === "system") saved = r; } catch {}
    setThemeState(saved);
    const app = resolveMode(saved);
    setResolvedTheme(app);
    document.documentElement.classList.toggle("dark", app === "dark");
  }, []);

  useEffect(() => {
    if (theme !== "system" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const fn = () => { const app = mq.matches ? "dark" : "light"; setResolvedTheme(app); document.documentElement.classList.toggle("dark", app === "dark"); };
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, [theme]);

  const setTheme = (m: ThemeMode) => {
    setThemeState(m);
    const app = resolveMode(m);
    setResolvedTheme(app);
    document.documentElement.classList.toggle("dark", app === "dark");
    try { localStorage.setItem(KEY, m); } catch {}
  };

  return <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);