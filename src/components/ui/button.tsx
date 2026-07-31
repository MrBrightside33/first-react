import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary" | "ghost";
};

const variantStyles = {
  primary:
    "bg-accent text-accent-ink hover:brightness-110 shadow-[0_8px_20px_-12px_var(--glow)]",
  secondary:
    "bg-surface-elevated text-ink border border-line hover:border-accent/50 hover:bg-accent-soft",
  tertiary:
    "bg-transparent text-accent hover:underline px-0 py-0 rounded-none shadow-none",
  ghost:
    "bg-transparent text-muted hover:text-ink hover:bg-accent-soft border border-transparent",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "cursor-pointer inline-flex items-center justify-center gap-2 font-medium transition-all duration-200",
        "focus-visible:outline-none px-4 py-2 rounded-xl text-sm disabled:opacity-50 disabled:pointer-events-none",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
