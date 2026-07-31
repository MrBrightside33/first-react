import { useTheme } from "@/context/theme";
import { cn } from "@/lib/cn";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-xl",
        "border border-line bg-surface text-ink",
        "transition-colors duration-200 hover:bg-accent-soft hover:border-accent/40",
        className
      )}
    >
      <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn(
          "h-5 w-5 absolute transition-all duration-300",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0"
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="12" cy="12" r="4.2" />
        <path
          strokeLinecap="round"
          d="M12 2.8v1.8M12 19.4v1.8M4.6 12H2.8M21.2 12h-1.8M5.9 5.9l1.3 1.3M16.8 16.8l1.3 1.3M18.1 5.9l-1.3 1.3M7.2 16.8l-1.3 1.3"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={cn(
          "h-5 w-5 absolute transition-all duration-300",
          isDark ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
        )}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.2 14.1A7.8 7.8 0 0 1 9.9 3.8 8.4 8.4 0 1 0 20.2 14.1Z"
        />
      </svg>
    </button>
  );
}
