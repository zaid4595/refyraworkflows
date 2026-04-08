"use client";

import { useEffect, useState } from "react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/site-config";

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
}

function getInitialTheme(): Theme {
  if (typeof document === "undefined") {
    return "light";
  }

  const appliedTheme = document.documentElement.getAttribute("data-theme");
  if (appliedTheme === "light" || appliedTheme === "dark") {
    return appliedTheme;
  }

  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch {}

  return "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const nextTheme: Theme = theme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      onClick={() => {
        applyTheme(nextTheme);
        setTheme(nextTheme);
      }}
      aria-label={`Switch to ${nextTheme} mode`}
      className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
    >
      {theme === "light" ? "Dark mode" : "Light mode"}
    </button>
  );
}
