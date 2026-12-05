import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const KEY = "ea-theme";
let current: Theme = "dark";
const listeners = new Set<() => void>();

function apply(theme: Theme) {
  current = theme;
  document.documentElement.classList.toggle("dark", theme === "dark");
  listeners.forEach((listener) => listener());
}

/** Applies the visitor's saved theme; call once in the browser after hydration. */
export function initTheme() {
  const saved = window.localStorage.getItem(KEY);
  if (saved === "light" || saved === "dark") apply(saved);
}

export function setTheme(theme: Theme) {
  window.localStorage.setItem(KEY, theme);
  apply(theme);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(
    subscribe,
    () => current,
    () => "dark",
  );
  return { theme, setTheme, toggle: () => setTheme(theme === "dark" ? "light" : "dark") };
}
