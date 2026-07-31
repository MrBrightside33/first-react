import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type CardProps = {
  title: string;
  description: string;
  buttonLabel: string;
  buttonVariant?: "primary" | "secondary" | "tertiary";
  className?: string;
  onAction?: () => void;
};

export function Card({
  title,
  description,
  buttonLabel,
  buttonVariant = "primary",
  className,
  onAction,
}: CardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-line bg-surface-elevated p-6 text-left",
        "shadow-[0_18px_40px_-28px_rgba(22,35,28,0.35)]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_48px_-28px_var(--glow)]",
        "dark:shadow-[0_18px_40px_-28px_rgba(0,0,0,0.55)]",
        className
      )}
    >
      <div className="mb-5 h-1 w-10 rounded-full bg-accent transition-all duration-300 group-hover:w-16" />
      <h3 className="font-display mb-2 text-xl font-bold text-ink">{title}</h3>
      <p className="text-muted text-[0.95rem] leading-relaxed mb-6 flex-1">{description}</p>
      <Button variant={buttonVariant} onClick={onAction} className="self-start">
        {buttonLabel}
      </Button>
    </article>
  );
}
