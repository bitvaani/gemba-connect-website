"use client";

import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

/**
 * Subscribes to the global `html[data-theme]` attribute (set by the
 * no-FOUC script in `app/layout.tsx` and toggled by `ThemeToggle`).
 *
 * Returns the current theme and re-renders when it changes. SSR-safe:
 * falls back to `"dark"` on the server and initial mount.
 */
export function useTheme(): Theme {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const root = document.documentElement;
    const read = (): Theme =>
      (root.dataset.theme === "light" ? "light" : "dark");

    setTheme(read());

    const mo = new MutationObserver(() => setTheme(read()));
    mo.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    const onStorage = (e: StorageEvent) => {
      if (e.key === "theme") setTheme(read());
    };
    window.addEventListener("storage", onStorage);

    return () => {
      mo.disconnect();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return theme;
}
