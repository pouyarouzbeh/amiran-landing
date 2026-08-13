"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { AuthActions } from "@/components/layout/auth-actions";
import { ProductSearch } from "@/components/layout/product-search";
import { Icon } from "@/lib/icons";
import type { AuthLinks, HeaderCommerce, NavigationItem, Product } from "@/lib/types";
import { cn } from "@/lib/utils";

import { useActiveSection } from "./use-active-section";

type MobileNavProps = {
  items: NavigationItem[];
  authLinks: AuthLinks;
  commerce: HeaderCommerce;
  products: Product[];
};

export function MobileNav({ items, authLinks, commerce, products }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const activeHref = useActiveSection(items);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "بستن منو" : "باز کردن منو"}
        onClick={() => setOpen((current) => !current)}
        className="grid size-10 place-items-center rounded-lg border border-rice-100/18 bg-[#123d2e] text-rice-50 transition hover:border-amber-300/40 hover:bg-[#184936] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <Icon name={open ? "x" : "menu"} size={20} />
      </button>

      {open ? (
        <div id="mobile-navigation" className="fixed inset-0 z-50 bg-forest-950/70 p-3 backdrop-blur-sm sm:p-5" role="dialog" aria-modal="true" aria-label="منوی موبایل">
          <div className="ms-auto flex h-full w-full max-w-md flex-col overflow-hidden rounded-[1.5rem] border border-amber-300/22 bg-[#071f17] p-5 text-rice-50 shadow-float">
            <div className="flex items-center justify-between border-b border-rice-100/15 pb-5">
              <span className="text-sm font-bold text-rice-50">منوی امیران</span>
              <button ref={closeButtonRef} type="button" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-lg text-rice-100/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400" aria-label="بستن منو">
                <Icon name="x" size={19} />
              </button>
            </div>
            <ProductSearch content={commerce.search} products={products} className="mt-5" />
            <nav className="min-h-0 flex-1 overflow-y-auto py-5 pe-1" aria-label="ناوبری موبایل">
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={activeHref === item.href ? "location" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-[0.9375rem] font-medium text-rice-50 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:py-3.5 sm:text-base",
                        activeHref === item.href && "bg-white/[0.09] text-amber-300",
                      )}
                    >
                      {item.label}
                      <Icon name="chevronLeft" size={18} className="text-amber-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-3 border-t border-rice-100/15 pt-5">
              <a
                href={commerce.cart.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-rice-100/20 bg-white/[0.07] px-4 text-sm font-bold text-rice-50 transition hover:border-amber-300/45 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Icon name="shoppingCart" size={19} />
                {commerce.cart.label}
              </a>
              <AuthActions links={authLinks} stretch onNavigate={() => setOpen(false)} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
