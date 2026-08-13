import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex w-fit items-center rounded-full border border-forest-800/10 bg-white/75 px-3 py-1.5 text-[11px] font-bold text-forest-700", className)} {...props} />;
}
