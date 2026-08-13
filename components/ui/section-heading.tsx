import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  notice?: string;
  align?: "start" | "center";
  action?: ReactNode;
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  notice,
  align = "center",
  action,
  light = false,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("mb-10 w-full sm:mb-12 lg:mb-14", centered ? "text-center" : "text-start", className)}>
      {eyebrow ? (
        <p className={cn("text-sm font-bold sm:text-base", light ? "text-rice-200" : "text-[#173f31]")}>{eyebrow}</p>
      ) : null}

      <div
        className={cn(
          "mt-2.5 flex w-36 items-center gap-1.5",
          centered && "mx-auto",
          light ? "text-rice-300" : "text-[#c99c36]",
        )}
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-current" />
        <span className="size-1.5 rotate-45 bg-current" />
        <span className="size-2 rotate-45 bg-current" />
        <span className="size-1.5 rotate-45 bg-current" />
        <span className="h-px flex-1 bg-current" />
      </div>

      <div className={cn("mt-4 w-full", action ? "grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end" : undefined)}>
        <div className={cn("max-w-3xl", centered && "mx-auto")}>
          <h2
            id={id}
            className={cn(
              "text-3xl font-bold leading-[1.25] tracking-[-0.035em] sm:text-4xl lg:text-[2.75rem]",
              light ? "text-white" : "text-[#06402e]",
            )}
          >
            {title}
          </h2>
          {description ? (
            <p
              className={cn(
                "mt-4 max-w-2xl text-sm font-medium leading-7 sm:text-base sm:leading-8",
                centered && "mx-auto",
                light ? "text-white/70" : "text-[#607a6d]",
              )}
            >
              {description}
            </p>
          ) : null}
          {notice ? (
            <p className={cn("mt-1 text-xs leading-6", light ? "text-white/50" : "text-[#788c82]")}>{notice}</p>
          ) : null}
        </div>
        {action ? <div className={cn("shrink-0", centered && "sm:justify-self-center")}>{action}</div> : null}
      </div>
    </div>
  );
}
