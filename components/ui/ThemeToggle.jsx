"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] transition-colors hover:border-cyan/40 hover:bg-cyan/10"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-cyan" strokeWidth={1.75} />
      ) : (
        <Moon className="h-4 w-4 text-signal" strokeWidth={1.75} />
      )}
    </button>
  );
}
