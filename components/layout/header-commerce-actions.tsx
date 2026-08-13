import Link from "next/link";

import { Icon } from "@/lib/icons";
import type { HeaderCommerce } from "@/lib/types";
import { cn } from "@/lib/utils";

type HeaderCommerceActionsProps = {
  commerce: HeaderCommerce;
  className?: string;
};

export function HeaderCommerceActions({ commerce, className }: HeaderCommerceActionsProps) {
  const actionClassName = "inline-flex min-h-11 items-center justify-center rounded-xl border border-rice-100/18 bg-[#123d2e] text-rice-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:border-amber-300/45 hover:bg-[#184936] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300";

  return (
    <nav className={cn("flex items-center gap-2", className)} aria-label="ابزارهای سفارش">
      <a
        href={commerce.support.href}
        aria-label={commerce.support.ariaLabel}
        className={cn(actionClassName, "hidden size-11 xl:inline-flex")}
      >
        <Icon name="phone" size={18} strokeWidth={1.8} />
      </a>
      <Link
        href={commerce.cart.href}
        aria-label={commerce.cart.ariaLabel}
        className={cn(actionClassName, "group gap-2 px-3 sm:px-3.5")}
      >
        <span className="relative grid size-5 place-items-center">
          <Icon name="shoppingCart" size={20} strokeWidth={1.8} />
          <span className="absolute -end-1 -top-1 size-2 rounded-full border border-forest-950 bg-amber-400" aria-hidden="true" />
        </span>
        <span className="hidden text-xs font-bold 2xl:inline">{commerce.cart.label}</span>
      </Link>
    </nav>
  );
}
