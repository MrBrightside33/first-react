import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router";

const features = [
  {
    title: "Clean components",
    description:
      "Reusable UI pieces with consistent spacing, focus states, and theme-aware colors.",
    buttonLabel: "Explore UI",
    buttonVariant: "primary" as const,
  },
  {
    title: "Theme aware",
    description:
      "Light and dark modes follow your preference, persist across reloads, and switch instantly.",
    buttonLabel: "Try toggle",
    buttonVariant: "secondary" as const,
  },
  {
    title: "Ready to grow",
    description:
      "Routing, layout, and design tokens are in place so new pages stay visually consistent.",
    buttonLabel: "Contact us",
    buttonVariant: "tertiary" as const,
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <section className="animate-rise mb-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            MyFirstApp
          </p>
          <h1 className="font-display max-w-xl text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
            A calm starter with room to grow.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Build faster with a cohesive layout, accessible controls, and a
            teal-forward visual system that works in light and dark.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <NavLink to="/about">
              <Button>Learn more</Button>
            </NavLink>
            <NavLink to="/contact">
              <Button variant="secondary">Get in touch</Button>
            </NavLink>
          </div>
        </div>

        <aside className="animate-rise stagger-2 rounded-2xl border border-line bg-surface-elevated p-6 sm:p-7">
          <p className="font-display text-2xl font-bold text-ink">What&apos;s new</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              Dark / light theme toggle with local persistence
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              Shared layout for Home, About, and Contact
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              Active nav states and skip-to-content link
            </li>
          </ul>
        </aside>
      </section>

      <section aria-labelledby="features-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2
            id="features-heading"
            className="font-display text-2xl font-bold text-ink sm:text-3xl"
          >
            Feature highlights
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              {...feature}
              className={
                ["", "animate-rise stagger-2", "animate-rise stagger-3"][
                  index
                ]
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}
