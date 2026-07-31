import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="animate-rise">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Contact
        </p>
        <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
          Say hello.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          This form is a front-end demo — it validates locally and shows a
          success state without a backend.
        </p>
      </section>

      {sent ? (
        <div
          className="animate-rise mt-8 rounded-2xl border border-accent/30 bg-accent-soft p-6"
          role="status"
        >
          <h2 className="font-display text-xl font-bold text-ink">Message ready</h2>
          <p className="mt-2 text-sm text-muted">
            Thanks — your note was captured in the UI. Hook this up to an API
            when you&apos;re ready.
          </p>
          <Button
            variant="secondary"
            className="mt-5"
            onClick={() => setSent(false)}
          >
            Send another
          </Button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="animate-rise stagger-2 mt-8 space-y-4 rounded-2xl border border-line bg-surface-elevated p-6"
        >
          <label className="block text-left">
            <span className="mb-1.5 block text-sm font-medium text-ink">Name</span>
            <input
              required
              name="name"
              autoComplete="name"
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
              placeholder="Your name"
            />
          </label>

          <label className="block text-left">
            <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
              placeholder="you@example.com"
            />
          </label>

          <label className="block text-left">
            <span className="mb-1.5 block text-sm font-medium text-ink">Message</span>
            <textarea
              required
              name="message"
              rows={4}
              className="w-full resize-y rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
              placeholder="What are you building?"
            />
          </label>

          <Button type="submit" className="w-full sm:w-auto">
            Send message
          </Button>
        </form>
      )}
    </div>
  );
}
