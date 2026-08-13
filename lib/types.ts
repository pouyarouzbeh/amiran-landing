import type { IconName } from "@/lib/icons";

export type ContentStatus = "preview" | "published";

export type ImageAsset = {
  src: string;
  alt: string;
  position?: string;
  fit?: "cover" | "contain";
};

export type OrderLink = {
  label: string;
  href: string;
  kind: "anchor" | "phone" | "external";
};

export type NavigationItem = {
  label: string;
  href: string;
};

export type HeaderActionLink = NavigationItem & {
  ariaLabel: string;
};

export type ProductSearchContent = {
  ariaLabel: string;
  placeholder: string;
  resultsLabel: string;
  emptyLabel: string;
  clearLabel: string;
};

export type HeaderCommerce = {
  search: ProductSearchContent;
  cart: HeaderActionLink;
  support: HeaderActionLink;
};

export type AuthLinks = {
  ariaLabel: string;
  account: NavigationItem & { icon: IconName };
};

export type SiteConfig = {
  name: string;
  latinName: string;
  description: string;
  domain: string;
  url: string;
  phoneDisplay: string;
  phoneHref: string;
  navigation: NavigationItem[];
  authLinks: AuthLinks;
  headerCommerce: HeaderCommerce;
  primaryOrderLink: OrderLink;
};

export type HeroContent = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta: OrderLink;
  secondaryCta?: OrderLink;
  image: ImageAsset;
  productImage: ImageAsset;
  trustItems: HeroTrustItem[];
};

export type HeroTrustItem = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
};

export type TrustIconName =
  | "cookingMatch"
  | "cookingGuide"
  | "realProductView"
  | "directAnswers";

export type TrustItem = {
  id: string;
  title: string;
  description: string;
  icon: TrustIconName;
};

export type TrustContent = {
  ariaLabel: string;
  items: TrustItem[];
};

export type Category = {
  id: string;
  title: string;
  description: string;
  image: ImageAsset;
};

export type CategorySectionContent = {
  eyebrow: string;
  title: string;
  description: string;
  background: ImageAsset;
};

export type Product = {
  id: string;
  name: string;
  variety: string;
  description: string;
  weight?: string;
  image: ImageAsset;
  rating?: number;
  price?: ProductPrice;
  status: ContentStatus;
};

export type ProductPrice = {
  amount: number;
  compareAtAmount?: number;
};

export type ProductSectionContent = {
  eyebrow: string;
  title: string;
  description: string;
  railAriaLabel: string;
  railNavigationLabel: string;
  previousProductsLabel: string;
  nextProductsLabel: string;
  priceCurrencyLabel: string;
  pricePendingLabel: string;
  favoriteAddLabel: string;
  favoriteRemoveLabel: string;
  moreProducts: {
    eyebrow: string;
    title: string;
    description: string;
    linkLabel: string;
  };
};

export type ProductCollection = ProductSectionContent & {
  id: string;
  productIds: string[];
  theme: "light" | "dark";
};

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: IconName;
};

export type GuideCardData = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: IconName;
};

export type Testimonial = {
  id: string;
  name: string;
  quote: string;
  status: ContentStatus;
};

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  image: ImageAsset;
  href?: string;
  status: ContentStatus;
};

export type FooterGroup = {
  title: string;
  links: NavigationItem[];
};

export type FooterContent = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  groups: FooterGroup[];
  copyrightText: string;
  signature: string;
  backToTopLabel: string;
};

export type LandingContent = {
  hero: HeroContent;
  trust: TrustContent;
  productCollections: ProductCollection[];
  categorySection: CategorySectionContent;
  categories: Category[];
  products: Product[];
  processSteps: ProcessStep[];
  guides: GuideCardData[];
  testimonials: Testimonial[];
  articles: Article[];
  footer: FooterContent;
};
