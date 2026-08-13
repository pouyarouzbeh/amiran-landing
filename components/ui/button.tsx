import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light" | "accent";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: ButtonVariant;
  children: ReactNode;
  external?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-forest-800 text-white shadow-lg shadow-forest-900/10 hover:bg-forest-700",
  secondary: "border border-forest-800/15 bg-white/75 text-forest-800 hover:border-forest-700/30 hover:bg-white",
  ghost: "text-forest-800 hover:bg-forest-800/5",
  light: "bg-white text-forest-800 shadow-xl shadow-forest-950/10 hover:bg-rice-50",
  accent: "bg-amber-500 text-forest-950 shadow-xl shadow-forest-950/25 hover:bg-amber-600",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-rice-50 disabled:pointer-events-none disabled:opacity-50";

export function Button({ className, variant = "primary", href, external, children, type = "button", ...props }: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    const isExternal = external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");

    if (isExternal) {
      return (
        <a
          className={classes}
          href={href}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
          target={href.startsWith("http") ? "_blank" : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
