import { NavLink } from "react-router";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="animate-rise">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          About
        </p>
        <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
          Small app, solid foundations.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          MyFirstApp is a learning playground for modern React patterns: routing,
          theming, reusable components, and thoughtful UI polish without the
          clutter.
        </p>
      </section>

      <section className="animate-rise stagger-2 mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface-elevated p-5">
          <h2 className="font-display text-xl font-bold text-ink">Stack</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            React 19, Vite, React Router, and Tailwind CSS v4 with design tokens
            for light and dark surfaces.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface-elevated p-5">
          <h2 className="font-display text-xl font-bold text-ink">Focus</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Accessibility, consistent motion, and a visual system that stays
            readable in both themes.
          </p>
        </div>
      </section>

      <div className="animate-rise stagger-3 mt-10">
        <NavLink to="/contact">
          <Button>Talk to us</Button>
        </NavLink>
      </div>
    </div>
  );
}
