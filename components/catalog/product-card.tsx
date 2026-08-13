import { MediaFrame } from "@/components/ui";
import type { Product, ProductSectionContent } from "@/lib/types";
import { cn, formatPersianNumber, getDiscountPercentage } from "@/lib/utils";

import { ProductFavorite } from "./product-favorite";

type ProductCardProps = {
  id?: string;
  product: Product;
  labels: Pick<
    ProductSectionContent,
    | "priceCurrencyLabel"
    | "pricePendingLabel"
    | "favoriteAddLabel"
    | "favoriteRemoveLabel"
  >;
  className?: string;
};

export function ProductCard({ id, product, labels, className }: ProductCardProps) {
  const isPhoto = product.image.fit === "cover";
  const discountPercentage = product.price
    ? getDiscountPercentage(product.price.amount, product.price.compareAtAmount)
    : null;

  return (
    <article
      id={id}
      tabIndex={id ? -1 : undefined}
      className={cn(
        "group relative isolate flex h-full min-h-[31rem] scroll-mt-40 flex-col overflow-hidden rounded-[1.5rem] border border-[#e5dece]/90 bg-[rgba(255,254,250,0.94)] p-2.5 shadow-[0_18px_50px_rgba(24,54,40,0.1)] outline-none backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-[#ccb579]/75 hover:shadow-[0_24px_60px_rgba(20,52,38,0.15)] focus-visible:ring-4 focus-visible:ring-amber-400/70",
        className,
      )}
    >
      <div className="relative aspect-[1.18] overflow-hidden rounded-[1.1rem] bg-[#ded8ca]">
        <MediaFrame
          asset={product.image}
          sizes="(min-width: 1280px) 360px, (min-width: 768px) 44vw, 82vw"
          className="absolute inset-0 h-full w-full"
          imageClassName={cn(
            "transition duration-700 ease-out group-hover:scale-[1.035]",
            isPhoto ? "object-cover" : "object-contain p-3 mix-blend-multiply",
          )}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092f22]/10 via-transparent to-white/5" aria-hidden="true" />

        <ProductFavorite
          productName={product.name}
          addLabel={labels.favoriteAddLabel}
          removeLabel={labels.favoriteRemoveLabel}
          className="absolute start-3 top-3 z-10"
        />
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4 text-start sm:px-4">
        <div>
          <p className="text-[0.6875rem] font-bold tracking-[0.06em] text-[#9a7b36]">{product.variety}</p>
          <h3 className="mt-1.5 text-xl font-bold leading-8 tracking-[-0.02em] text-[#073d2d]">{product.name}</h3>
        </div>

        <p className="mt-2 min-h-12 text-[0.8125rem] leading-6 text-[#727a75]">{product.description}</p>

        <div className="mt-auto border-t border-[#e6dfd2] pt-4">
          {product.price ? (
            discountPercentage && product.price.compareAtAmount ? (
              <div className="min-h-[5.25rem]">
                <p className="flex items-baseline gap-1.5 text-[#8d938f] line-through decoration-[#ad7866]/70 decoration-2">
                  <strong className="text-[1.4rem] font-bold leading-none tracking-[-0.025em]">
                    {formatPersianNumber(product.price.compareAtAmount)}
                  </strong>
                  <span className="text-[0.6875rem] font-medium">{labels.priceCurrencyLabel}</span>
                </p>

                <div className="mt-3 flex items-end justify-between gap-3">
                  <p className="flex items-baseline gap-1.5 text-[#0b7651]">
                    <strong className="text-[1.75rem] font-bold leading-none tracking-[-0.04em]">
                      {formatPersianNumber(product.price.amount)}
                    </strong>
                    <span className="text-[0.6875rem] font-bold">{labels.priceCurrencyLabel}</span>
                  </p>
                  <span className="inline-flex min-h-7 shrink-0 items-center rounded-full border border-[#b9dec9] bg-[#edf8f1] px-2.5 text-[0.6875rem] font-bold text-[#0b6d4a]">
                    ٪{formatPersianNumber(discountPercentage)} تخفیف
                  </span>
                </div>
              </div>
            ) : (
              <p className="flex min-h-[4.25rem] items-end gap-1.5 text-[#073d2d]">
                <strong className="text-[1.75rem] font-bold leading-none tracking-[-0.04em]">
                  {formatPersianNumber(product.price.amount)}
                </strong>
                <span className="text-[0.6875rem] font-bold">{labels.priceCurrencyLabel}</span>
              </p>
            )
          ) : (
            <p className="py-4 text-sm font-medium text-[#6f7772]">{labels.pricePendingLabel}</p>
          )}
        </div>
      </div>
    </article>
  );
}
