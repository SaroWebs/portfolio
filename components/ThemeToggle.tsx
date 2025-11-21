"use client";

import { useTheme } from "next-themes";
import { FiSun, FiMoon } from "react-icons/fi";

export function ThemeToggle() {
  const { resolvedTheme, theme, setTheme } = useTheme();
  const currentTheme = resolvedTheme ?? theme;

  if (!currentTheme) {
    return (
      <button
        aria-hidden
        className="flex h-10 w-10 items-center justify-center rounded-full border border-transparent"
      />
    );
  }

  const isDark = currentTheme === "dark";

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
    >
      {isDark ? <FiSun /> : <FiMoon />}
    </button>
  );
}

