import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function IconButton({ className, children, ...props }: IconButtonProps) {
  return (
    <button
      className={cn("inline-flex size-11 items-center justify-center rounded-full border border-forest-800/10 bg-white/70 text-forest-800 transition hover:border-forest-800/25 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500", className)}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
