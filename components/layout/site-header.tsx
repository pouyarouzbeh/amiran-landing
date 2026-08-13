import { AuthActions } from "@/components/layout/auth-actions";
import { BrandMark } from "@/components/layout/brand-mark";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { HeaderCommerceActions } from "@/components/layout/header-commerce-actions";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ProductSearch } from "@/components/layout/product-search";
import { landingContent, siteConfig } from "@/content/landing";

export function SiteHeader() {
  return (
    <header className="sticky inset-x-0 top-0 z-50 m-0 w-full bg-[#061b13] px-3 py-2.5 shadow-[0_16px_42px_rgba(2,16,11,0.3)] sm:px-5 sm:py-3 lg:px-7 lg:py-3.5">
      <div className="relative mx-auto max-w-[90rem] overflow-visible rounded-[1.25rem] bg-[linear-gradient(145deg,#123e2d_0%,#0a2c20_56%,#071f17_100%)] shadow-[inset_0_1px_0_rgba(240,211,145,0.16),inset_0_-1px_0_rgba(0,0,0,0.3),0_18px_42px_rgba(2,15,10,0.28)]">
        <div className="grid min-h-16 grid-cols-[auto_1fr_auto] items-center gap-3 px-3 sm:px-4 lg:min-h-[4.25rem] lg:grid-cols-[10.5rem_minmax(16rem,1fr)_auto] lg:gap-5 lg:px-5 2xl:grid-cols-[12rem_minmax(22rem,1fr)_auto]">
          <div className="flex h-16 shrink-0 items-center lg:h-[4.25rem]">
            <BrandMark variant="horizontal" />
          </div>
          <ProductSearch content={siteConfig.headerCommerce.search} products={landingContent.products} className="hidden w-full max-w-[34rem] justify-self-center lg:block" />
          <div className="ms-auto flex items-center gap-2 lg:ms-0">
            <HeaderCommerceActions commerce={siteConfig.headerCommerce} />
            <AuthActions links={siteConfig.authLinks} className="hidden xl:flex" />
            <MobileNav
              items={siteConfig.navigation}
              authLinks={siteConfig.authLinks}
              commerce={siteConfig.headerCommerce}
              products={landingContent.products}
            />
          </div>
        </div>
        <div className="relative hidden min-h-12 items-center justify-center bg-[#09291e]/90 px-4 before:pointer-events-none before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-amber-200/25 before:to-transparent before:content-[''] lg:flex">
          <DesktopNav items={siteConfig.navigation} />
        </div>
      </div>
    </header>
  );
}
