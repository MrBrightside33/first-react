import { NavLink } from "react-router";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-surface/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="text-center text-sm text-muted sm:text-left">
          © {new Date().getFullYear()} MyFirstApp. Built with React + Vite.
        </p>

        <nav className="flex items-center gap-6" aria-label="Footer">
          <NavLink
            to="/"
            className="text-sm text-muted transition-colors hover:text-ink"
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className="text-sm text-muted transition-colors hover:text-ink"
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className="text-sm text-muted transition-colors hover:text-ink"
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </footer>
  );
}
