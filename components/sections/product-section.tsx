import { MoreProductsCard } from "@/components/catalog/more-products-card";
import { ProductCard } from "@/components/catalog/product-card";
import { ProductRail } from "@/components/catalog/product-rail";
import { RiceSprig } from "@/components/ui";
import { Container, Section, SectionHeading } from "@/components/ui";
import type { OrderLink, Product, ProductCollection } from "@/lib/types";
import { cn } from "@/lib/utils";

type ProductSectionProps = {
  content: ProductCollection;
  products: Product[];
  orderLink: OrderLink;
  className?: string;
};

export function ProductSection({ content, products, orderLink, className }: ProductSectionProps) {
  const dark = content.theme === "dark";
  const labels = {
    priceCurrencyLabel: content.priceCurrencyLabel,
    pricePendingLabel: content.pricePendingLabel,
    favoriteAddLabel: content.favoriteAddLabel,
    favoriteRemoveLabel: content.favoriteRemoveLabel,
  };

  return (
    <Section
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      tone={dark ? "forest" : "cream"}
      className={cn(
        "scroll-mt-6",
        dark
          ? "isolate border-[#d6bd78]/20 !bg-[#0b3023] text-white"
          : "!bg-[var(--landing-surface)]",
        className,
      )}
    >
      {dark ? (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="absolute -end-40 -top-52 size-[32rem] rounded-full border border-amber-300/10" />
          <div className="absolute -bottom-56 -start-36 size-[34rem] rounded-full bg-amber-300/[0.07] blur-3xl" />
          <RiceSprig className="absolute -end-10 bottom-0 w-72 -rotate-12 text-amber-300/[0.08]" />
        </div>
      ) : null}

      <Container className="relative">
        <SectionHeading
          id={`${content.id}-title`}
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          light={dark}
        />

        <ProductRail
          id={`${content.id}-list`}
          ariaLabel={content.railAriaLabel}
          navigationLabel={content.railNavigationLabel}
          previousLabel={content.previousProductsLabel}
          nextLabel={content.nextProductsLabel}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={`${content.id}-${product.id}`}
              product={product}
              labels={labels}
            />
          ))}
          <MoreProductsCard key="more-products" content={content.moreProducts} link={orderLink} />
        </ProductRail>
      </Container>
    </Section>
  );
}
