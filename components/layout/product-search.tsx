"use client";

import Image from "next/image";
import { useId, useMemo, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";

import { Icon } from "@/lib/icons";
import type { Product, ProductSearchContent } from "@/lib/types";
import { cn, normalizePersianSearch } from "@/lib/utils";

type ProductSearchProps = {
  content: ProductSearchContent;
  products: Product[];
  className?: string;
};

export function ProductSearch({ content, products, className }: ProductSearchProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const instanceId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const normalizedQuery = normalizePersianSearch(query);
  const results = useMemo(() => {
    if (!normalizedQuery) return [];

    return products.filter((product) =>
      normalizePersianSearch([product.name, product.variety, product.description, product.weight].filter(Boolean).join(" ")).includes(normalizedQuery),
    );
  }, [normalizedQuery, products]);
  const inputId = `${instanceId}-product-search`;
  const resultsId = `${instanceId}-product-search-results`;

  const navigateToProduct = (product: Product) => {
    const anchorId = `latest-products-${product.id}`;
    const target = document.getElementById(anchorId);

    setOpen(false);
    window.history.pushState(null, "", `#${anchorId}`);

    if (target) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      window.setTimeout(() => target.focus({ preventScroll: true }), reducedMotion ? 0 : 450);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const product = results[Math.min(activeIndex, Math.max(0, results.length - 1))];
    if (product) navigateToProduct(product);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key === "Enter" && results.length) {
      event.preventDefault();
      navigateToProduct(results[Math.min(activeIndex, results.length - 1)]!);
      return;
    }

    if (!results.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;

    event.preventDefault();
    setOpen(true);
    setActiveIndex((current) => {
      if (event.key === "ArrowDown") return (current + 1) % results.length;
      return (current - 1 + results.length) % results.length;
    });
  };

  return (
    <div
      ref={shellRef}
      className={cn("relative min-w-0", className)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <form role="search" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor={inputId}>
          {content.ariaLabel}
        </label>
        <div className="group flex min-h-11 items-center rounded-xl border border-rice-100/18 bg-[#123d2e] px-3 text-rice-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.055)] transition focus-within:border-amber-300/65 focus-within:bg-[#164735] focus-within:ring-2 focus-within:ring-amber-300/20">
          <Icon name="search" size={18} strokeWidth={1.8} className="shrink-0 text-amber-300" />
          <input
            id={inputId}
            type="search"
            value={query}
            autoComplete="off"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open && Boolean(normalizedQuery)}
            aria-controls={resultsId}
            aria-activedescendant={open && results[activeIndex] ? `${instanceId}-search-result-${results[activeIndex].id}` : undefined}
            placeholder={content.placeholder}
            onFocus={() => setOpen(Boolean(normalizedQuery))}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
              setOpen(Boolean(event.target.value.trim()));
            }}
            onKeyDown={handleKeyDown}
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm font-medium text-white outline-none placeholder:font-normal placeholder:text-rice-100/62 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              aria-label={content.clearLabel}
              onClick={() => {
                setQuery("");
                setOpen(false);
              }}
              className="grid size-8 shrink-0 place-items-center rounded-lg text-rice-100/60 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Icon name="x" size={16} />
            </button>
          ) : null}
        </div>
      </form>

      {open && normalizedQuery ? (
        <div
          id={resultsId}
          role="listbox"
          aria-label={content.resultsLabel}
          className="absolute inset-x-0 top-[calc(100%+0.55rem)] z-[70] overflow-hidden rounded-2xl border border-[#d7c38e] bg-[#fffdf8] p-2 text-forest-950 shadow-[0_24px_65px_rgba(5,25,17,0.34)]"
        >
          {results.length ? (
            <ul className="grid gap-1">
              {results.map((product, index) => (
                <li key={product.id}>
                  <a
                    id={`${instanceId}-search-result-${product.id}`}
                    href={`#latest-products-${product.id}`}
                    role="option"
                    aria-selected={activeIndex === index}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateToProduct(product);
                    }}
                    className={cn(
                      "flex items-center gap-3 rounded-xl p-2 text-start transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500",
                      activeIndex === index ? "bg-[#f4ead4]" : "hover:bg-[#f8f2e6]",
                    )}
                  >
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-[#e4dac4] bg-white">
                      <Image
                        src={product.image.src}
                        alt=""
                        fill
                        sizes="48px"
                        className={product.image.fit === "cover" ? "object-cover" : "object-contain p-1"}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-[#073d2d]">{product.name}</span>
                      <span className="mt-0.5 block truncate text-xs text-[#687a70]">{product.variety}</span>
                    </span>
                    <Icon name="chevronLeft" size={17} className="ms-auto shrink-0 text-amber-600" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-5 text-center text-sm leading-7 text-[#687a70]">{content.emptyLabel}</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
