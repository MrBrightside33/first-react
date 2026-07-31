import { NavLink } from "react-router";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/cn";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "text-sm font-medium transition-colors duration-200",
    isActive ? "text-accent" : "text-muted hover:text-ink"
  );

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-surface/80 backdrop-blur-md animate-fade">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <NavLink
          to="/"
          className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl"
        >
          MyFirstApp
        </NavLink>

        <nav className="flex items-center gap-3 sm:gap-6" aria-label="Primary">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className="hidden sm:inline-flex">
            <Button variant="secondary" className="h-9 px-3.5">
              Contact
            </Button>
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
