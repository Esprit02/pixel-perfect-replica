import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { btn } from "@/lib/ui-kit";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={btn("ghost", "sm", "size-10 px-0")}
      onClick={toggle}
    >
      {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}
