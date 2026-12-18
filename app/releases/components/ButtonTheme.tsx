"use client";

import { LuMoon, LuSun } from "react-icons/lu";
import { useReleaseTheme } from "./ReleaseThemeProvider";

export default function ButtonTheme() {
  const { theme, toggleTheme } = useReleaseTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
    >
      {theme === "dark" ? <LuSun size={18} /> : <LuMoon size={18} />}
    </button>
  );
}
