"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

/**
 * Global dark/light theme toggle.
 *
 * Source of truth: `document.documentElement.dataset.theme`
 * Persistence:     localStorage key `theme`
 * Initial value:   set by the blocking script in layout.tsx before hydration,
 *                  so no FOUC and no SSR/CSR mismatch.
 *
 * Visual style: soft pill (same aesthetic as the MTS reference toggle).
 */
export default function ThemeToggle({
  className = "",
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "compact";
}) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const current =
      (document.documentElement.dataset.theme as Theme | undefined) ?? "dark";
    setTheme(current);

    // Sync across tabs / other togglers
    const onStorage = (e: StorageEvent) => {
      if (e.key === "theme" && (e.newValue === "dark" || e.newValue === "light")) {
        setTheme(e.newValue);
        document.documentElement.dataset.theme = e.newValue;
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  // Render a placeholder with stable dimensions to avoid layout shift.
  if (!mounted) {
    return (
      <span
        aria-hidden
        className={`inline-block w-14 h-7 rounded-full border border-white/10 ${className}`}
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      data-theme-toggle
      className={[
        "relative inline-flex items-center w-14 h-7 rounded-full border px-1 transition-all duration-500 cursor-pointer",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-1)]",
        isDark
          ? "bg-white/5 border-white/15 hover:border-white/25"
          : "bg-[rgba(15,23,42,0.06)] border-[rgba(15,23,42,0.12)] hover:border-[rgba(15,23,42,0.22)]",
        variant === "compact" ? "scale-90" : "",
        className,
      ].join(" ")}
    >
      <span
        className={[
          "w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-500 ease-out",
          isDark ? "translate-x-0" : "translate-x-7",
        ].join(" ")}
        style={{
          background: "#ffffff",
          boxShadow: isDark
            ? "0 1px 3px rgba(0,0,0,0.4)"
            : "0 1px 3px rgba(15,23,42,0.18)",
        }}
      >
        {isDark ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#0B1117]">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-[var(--accent-1)]">
            <circle cx="12" cy="12" r="4" />
            <line x1="12" y1="2" x2="12" y2="4" />
            <line x1="12" y1="20" x2="12" y2="22" />
            <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
            <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
            <line x1="2" y1="12" x2="4" y2="12" />
            <line x1="20" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
            <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
          </svg>
        )}
      </span>
    </button>
  );
}
