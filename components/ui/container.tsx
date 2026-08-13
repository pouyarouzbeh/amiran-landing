import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  wide?: boolean;
};

export function Container({ className, wide = false, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        wide ? "max-w-[1536px] px-4 sm:px-6 lg:px-8 2xl:px-0" : "max-w-7xl px-4 sm:px-6 lg:px-8",
        className,
      )}
      {...props}
    />
  );
}
