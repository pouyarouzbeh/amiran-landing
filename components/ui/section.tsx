import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SectionProps = HTMLAttributes<HTMLElement> & {
  tone?: "cream" | "white" | "forest" | "transparent";
};

const tones = {
  cream: "bg-[var(--landing-surface)]",
  white: "bg-[var(--landing-surface)]",
  forest: "bg-[#173d2b] text-white",
  transparent: "bg-transparent",
};

export function Section({ className, tone = "cream", ...props }: SectionProps) {
  return (
    <section
      className={cn("relative overflow-hidden border-t border-[#e7dfd0]/70 py-16 sm:py-20 lg:py-24", tones[tone], className)}
      {...props}
    />
  );
}
