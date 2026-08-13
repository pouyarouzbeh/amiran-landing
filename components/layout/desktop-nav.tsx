"use client";

import Link from "next/link";

import type { NavigationItem } from "@/lib/types";
import { cn } from "@/lib/utils";

import { useActiveSection } from "./use-active-section";

type DesktopNavProps = {
  items: NavigationItem[];
};

export function DesktopNav({ items }: DesktopNavProps) {
  const activeHref = useActiveSection(items);

  return (
    <nav aria-label="ناوبری اصلی">
      <ul className="flex items-center justify-center gap-0.5 xl:gap-1.5 2xl:gap-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={cn(
                "relative inline-flex min-h-10 items-center whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[0.78rem] font-medium text-rice-50/[0.86] transition hover:bg-white/[0.065] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:origin-center after:rounded-full after:bg-amber-400 after:transition-transform xl:px-3 xl:text-[0.82rem] 2xl:px-3.5 2xl:text-sm",
                activeHref === item.href ? "bg-white/[0.075] font-bold text-amber-200 after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
