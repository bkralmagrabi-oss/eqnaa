import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-eqnaa-teal";

const variants = {
  primary: "bg-eqnaa-teal text-white hover:bg-eqnaa-teal-dark hover:-translate-y-0.5 shadow-sm",
  gold: "bg-eqnaa-gold text-white hover:bg-eqnaa-gold-dark hover:-translate-y-0.5 shadow-sm",
  outline:
    "border border-eqnaa-teal text-eqnaa-teal hover:bg-eqnaa-teal hover:text-white",
  ghost: "text-eqnaa-teal hover:text-eqnaa-gold",
};

type Variant = keyof typeof variants;

export function buttonStyles(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  children,
  variant = "primary",
  className,
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {children}
    </a>
  );
}
