import { CategoryGrid } from "@/components/catalog/category-grid";
import { OrderCTA } from "@/components/catalog/order-cta";
import { Container, Section, SectionHeading } from "@/components/ui";
import type { Category, CategorySectionContent, ImageAsset, OrderLink } from "@/lib/types";

type CatalogSectionProps = {
  intro: CategorySectionContent;
  categories: Category[];
  orderLink: OrderLink;
  orderImage: ImageAsset;
};

export function CatalogSection({ intro, categories, orderLink, orderImage }: CatalogSectionProps) {
  return (
    <>
      <section
        id="categories"
        aria-labelledby="categories-title"
        className="relative min-h-[100svh] overflow-hidden border-t border-[#e7dfd0]/70 bg-[var(--landing-surface)] py-14 sm:py-16 lg:py-24"
      >
        <Container className="relative z-10">
          <SectionHeading
            id="categories-title"
            eyebrow={intro.eyebrow}
            title={intro.title}
            description={intro.description}
          />
          <CategoryGrid categories={categories} />
        </Container>
      </section>
      <Section tone="cream" className="border-t-0 !bg-[var(--landing-surface)] pt-0">
        <OrderCTA image={orderImage} title="برای انتخاب بهتر، یک گفت‌وگوی کوتاه کافی است." description="نوع مصرف و بسته‌ی موردنظرتان را بگویید تا اطلاعات دقیق‌تر را از امیران دریافت کنید." link={orderLink} />
      </Section>
    </>
  );
}
