import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CommunitySection } from "@/components/sections/community-section";
import { CatalogSection } from "@/components/sections/catalog-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductSection } from "@/components/sections/product-section";
import { TrustStrip } from "@/components/trust/trust-strip";
import { landingContent, siteConfig } from "@/content/landing";

export default function HomePage() {
  const productById = new Map(landingContent.products.map((product) => [product.id, product]));

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection hero={landingContent.hero} />
        {landingContent.productCollections.map((collection) => (
          <ProductSection
            key={collection.id}
            content={collection}
            products={collection.productIds.flatMap((productId) => {
              const product = productById.get(productId);
              return product ? [product] : [];
            })}
            orderLink={siteConfig.primaryOrderLink}
          />
        ))}
        <CatalogSection
          intro={landingContent.categorySection}
          categories={landingContent.categories}
          orderLink={siteConfig.primaryOrderLink}
          orderImage={landingContent.hero.image}
        />
        <TrustStrip content={landingContent.trust} />
        <CommunitySection testimonials={landingContent.testimonials} />
      </main>
      <SiteFooter config={siteConfig} content={landingContent.footer} />
    </>
  );
}
