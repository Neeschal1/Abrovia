import { Moon, Sun } from "lucide-react";
import { useTheme } from "../utils/theme";

export const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-mutedtext transition-all duration-200 hover:bg-primarylight hover:text-primary sm:h-10 sm:w-10 ${className}`}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};
