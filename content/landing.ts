import type { LandingContent, SiteConfig } from "@/lib/types";

export const siteConfig: SiteConfig = {
  name: "امیران",
  latinName: "AMIRAN",
  description: "برنج ایرانی امیران؛ انتخابی اصیل برای سفره‌های امروز.",
  domain: "amirankesht.ir",
  url: "https://amirankesht.ir",
  phoneDisplay: "۰۹۲۲ ۷۸ ۷۶ ۷۷ ۳",
  phoneHref: "tel:+989227876773",
  navigation: [
    { label: "خانه", href: "#home" },
    { label: "جدیدترین‌ها", href: "#latest-products" },
    { label: "پرتخفیف‌ها", href: "#best-deals" },
    { label: "مقاله‌ها", href: "#categories" },
    { label: "مزیت‌های امیران", href: "#benefits" },
    { label: "نظر مشتریان", href: "#community" },
    { label: "تماس با ما", href: "#contact" },
  ],
  authLinks: {
    ariaLabel: "ورود یا ثبت‌نام",
    account: { label: "ورود / ثبت‌نام", href: "/login", icon: "userPlus" },
  },
  headerCommerce: {
    search: {
      ariaLabel: "جست‌وجوی محصولات امیران",
      placeholder: "نام یا نوع برنج را جست‌وجو کنید…",
      resultsLabel: "نتایج جست‌وجوی محصولات",
      emptyLabel: "محصولی با این عبارت در ویترین فعلی پیدا نشد.",
      clearLabel: "پاک‌کردن عبارت جست‌وجو",
    },
    cart: {
      label: "سبد سفارش",
      ariaLabel: "سبد سفارش؛ مشاهده مسیر ثبت سفارش تلفنی",
      href: "#order",
    },
    support: {
      label: "پشتیبانی سفارش",
      ariaLabel: "تماس با پشتیبانی سفارش امیران",
      href: "tel:+989227876773",
    },
  },
  primaryOrderLink: {
    label: "تماس برای سفارش",
    href: "tel:+989227876773",
    kind: "phone",
  },
};

export const landingContent: LandingContent = {
  hero: {
    title: "عطر واقعی برنج ایرانی",
    description: "انتخاب اصیل برای سفره‌های ایرانی",
    primaryCta: { label: "مشاهده محصولات", href: "#latest-products", kind: "anchor" },
    image: {
      src: "/images/hero/amiran-hero-backdrop.png",
      alt: "کاسه‌ی برنج ایرانی در کنار کیسه‌های برنج و شالیزار",
      position: "center",
    },
    productImage: {
      src: "/images/real/pack-fajr.jpg",
      alt: "بسته‌بندی برنج فجر امیران",
      position: "center",
    },
    trustItems: [
      {
        id: "shipping",
        title: "ارسال به سراسر ایران",
        description: "",
        icon: "truck",
      },
      {
        id: "authenticity",
        title: "ضمانت اصالت کالا",
        description: "",
        icon: "shield",
      },
      {
        id: "hygienic-packaging",
        title: "بسته‌بندی اختصاصی",
        description: "",
        icon: "package",
      },
    ],
  },
  trust: {
    ariaLabel: "امکانات انتخاب و پخت با آمیران",
    items: [
      {
        id: "cooking-match",
        title: "برای هر سبک پخت",
        description: "از مصرف روزانه تا مهمانی، انتخاب متناسب با سفره‌ی شما",
        icon: "cookingMatch",
      },
      {
        id: "cooking-guide",
        title: "فوت‌وفن خوش‌پختی",
        description: "راهنمای ساده برای عطر، بافت و قدکشیدن بهتر",
        icon: "cookingGuide",
      },
      {
        id: "real-product-view",
        title: "تصویر واقعی محصول",
        description: "بسته‌های آمیران را پیش از انتخاب دقیق‌تر ببینید",
        icon: "realProductView",
      },
      {
        id: "direct-answers",
        title: "پاسخ روشن، پیش از خرید",
        description: "اطلاعات محصول را مستقیم و بی‌واسطه دریافت کنید",
        icon: "directAnswers",
      },
    ],
  },
  productCollections: [
    {
      id: "latest-products",
      productIds: ["fajr-field", "ser-lashe", "fajr-sounzi"],
      theme: "light",
      eyebrow: "تازه‌های کاتالوگ امیران",
      title: "جدیدترین محصولات امیران",
      description: "تازه‌ترین انتخاب‌های ویترین فعلی با تصاویر واقعی محصولات امیران نمایش داده شده‌اند.",
      railAriaLabel: "جدیدترین محصولات برنج امیران؛ برای مشاهده موارد بیشتر به صورت افقی پیمایش کنید",
      railNavigationLabel: "کنترل پیمایش جدیدترین محصولات",
      previousProductsLabel: "مشاهده محصولات جدید قبلی",
      nextProductsLabel: "مشاهده محصولات جدید بعدی",
      priceCurrencyLabel: "تومان",
      pricePendingLabel: "در انتظار قیمت قطعی",
      favoriteAddLabel: "افزودن به علاقه‌مندی‌ها",
      favoriteRemoveLabel: "حذف از علاقه‌مندی‌ها",
      moreProducts: {
        eyebrow: "انتخاب‌های بیشتر",
        title: "محصولات بیشتری می‌خواهید؟",
        description: "برای دریافت فهرست کامل محصولات و جزئیات هر بسته، مستقیم با امیران در ارتباط باشید.",
        linkLabel: "دریافت فهرست محصولات",
      },
    },
    {
      id: "best-deals",
      productIds: ["fajr-sounzi"],
      theme: "dark",
      eyebrow: "فرصت‌های خرید فعلی",
      title: "پرتخفیف‌ترین‌های امیران",
      description: "فقط محصولاتی نمایش داده می‌شوند که در داده‌های فعلی، قیمت مقایسه‌ای و تخفیف ثبت‌شده دارند.",
      railAriaLabel: "پرتخفیف‌ترین محصولات فعلی امیران؛ برای مشاهده موارد بیشتر به صورت افقی پیمایش کنید",
      railNavigationLabel: "کنترل پیمایش محصولات پرتخفیف",
      previousProductsLabel: "مشاهده تخفیف قبلی",
      nextProductsLabel: "مشاهده تخفیف بعدی",
      priceCurrencyLabel: "تومان",
      pricePendingLabel: "در انتظار قیمت قطعی",
      favoriteAddLabel: "افزودن به علاقه‌مندی‌ها",
      favoriteRemoveLabel: "حذف از علاقه‌مندی‌ها",
      moreProducts: {
        eyebrow: "استعلام شرایط فروش",
        title: "برای قیمت‌های امروز سؤال دارید؟",
        description: "قیمت و شرایط نهایی هر بسته را پیش از سفارش، مستقیم از امیران بررسی کنید.",
        linkLabel: "تماس و استعلام قیمت",
      },
    },
  ],
  categorySection: {
    eyebrow: "یک انتخاب برای هر سفره",
    title: "چه برنجی برای شما مناسب است؟",
    description: "انتخاب را با موقعیت مصرف شروع کنید؛ جزئیات محصول را هنگام سفارش با امیران بررسی کنید.",
    background: {
      src: "/images/categories/section-background.png",
      alt: "",
      position: "center",
    },
  },
  categories: [
    {
      id: "daily",
      title: "مصرف روزانه",
      description: "برای وعده‌های ساده و دوست‌داشتنی هر روز",
      image: { src: "/images/categories/daily-card-photo.png", alt: "بسته برنج امیران و کاسه برنج برای مصرف روزانه" },
    },
    {
      id: "gathering",
      title: "مهمانی و مجلسی",
      description: "برای وقتی که سفره، مهمان ویژه دارد",
      image: { src: "/images/categories/gathering-card-photo.png", alt: "دیس برنج ایرانی در سفره مهمانی" },
    },
    {
      id: "know-the-choice",
      title: "راهنمای انتخاب",
      description: "قبل از خرید، تفاوت‌ها را ساده‌تر ببینید",
      image: { src: "/images/categories/rice-guide.jpg", alt: "دانه‌های برنج ایرانی در دست و شالیزار" },
    },
  ],
  products: [
    {
      id: "fajr-field",
      name: "برنج فجر امیران",
      variety: "فجر محلی",
      description: "نوع بسته و مشخصات تکمیلی پیش از سفارش بررسی می‌شود.",
      image: {
        src: "/images/real/field-bag.jpg",
        alt: "کیسه برنج امیران در مزرعه",
        fit: "cover",
        position: "center",
      },
      price: {
        amount: 1850000,
      },
      status: "preview",
    },
    {
      id: "ser-lashe",
      name: "برنج سرلاشه امیران",
      variety: "سرلاشه",
      description: "مشخصات دقیق پیش از سفارش بررسی می‌شود.",
      image: {
        src: "/images/real/pack-ser-lashe.jpg",
        alt: "کیسه برنج سرلاشه امیران",
        fit: "contain",
      },
      price: {
        amount: 1640000,
      },
      status: "preview",
    },
    {
      id: "fajr-sounzi",
      name: "برنج فجر سوزنی امیران",
      variety: "فجر محلی سوزنی",
      description: "اطلاعات تکمیلی هنگام سفارش تأیید می‌شود.",
      image: {
        src: "/images/real/pack-fajr.jpg",
        alt: "کیسه برنج فجر سوزنی امیران",
        fit: "contain",
      },
      price: {
        amount: 1980000,
        compareAtAmount: 2100000,
      },
      status: "preview",
    },
  ],
  processSteps: [
    { id: "origin", number: "۰۱", title: "شناخت مبدأ", description: "ببینیم محصول از کجا می‌آید.", icon: "leaf" },
    { id: "selection", number: "۰۲", title: "انتخاب دقیق", description: "نوع مناسب سفره را پیدا کنیم.", icon: "search" },
    { id: "package", number: "۰۳", title: "بسته‌بندی روشن", description: "مشخصات را پیش از سفارش بررسی کنیم.", icon: "package" },
    { id: "contact", number: "۰۴", title: "ارتباط با امیران", description: "برای سفارش، مستقیم گفت‌وگو کنیم.", icon: "phone" },
  ],
  guides: [
    {
      id: "fragrant",
      title: "معطر",
      subtitle: "برای عطر بیشتر",
      description: "اگر عطر برنج برایت اولویت دارد، از تفاوت گونه‌ها و روش پخت شروع کن.",
      icon: "sparkles",
    },
    {
      id: "party",
      title: "مجلسی",
      subtitle: "برای مهمانی",
      description: "برای سفره‌های مهمانی، انتخاب را بر اساس تعداد نفرات و مدل پخت انجام بده.",
      icon: "shoppingBag",
    },
    {
      id: "daily",
      title: "روزانه",
      subtitle: "برای مصرف همیشگی",
      description: "محصولی را انتخاب کن که با برنامه‌ی پخت و سلیقه‌ی خانواده هماهنگ باشد.",
      icon: "wheat",
    },
  ],
  testimonials: [
    {
      id: "preview-one",
      name: "مشتری نمونه ۱",
      quote: "این متن نمونه برای نمایش طراحی بخش نظرات است و پس از تأیید، با تجربه‌ی واقعی مشتری جایگزین می‌شود.",
      status: "preview",
    },
    {
      id: "preview-two",
      name: "مشتری نمونه ۲",
      quote: "این متن نمونه برای نمایش حالت اسلایدر و جایگزینی با نظر تأییدشده‌ی مشتری در نظر گرفته شده است.",
      status: "preview",
    },
    {
      id: "preview-three",
      name: "مشتری نمونه ۳",
      quote: "متن نهایی این بخش پس از جمع‌آوری بازخورد واقعی، با نام مشتری و تجربه‌ی تأییدشده منتشر خواهد شد.",
      status: "preview",
    },
  ],
  articles: [],
  footer: {
    eyebrow: "همراه شما برای یک انتخاب روشن",
    title: "برای انتخاب بسته مناسب، مستقیم با امیران صحبت کنید.",
    description: "نوع مصرف و بسته موردنظرتان را بگویید تا اطلاعات دقیق محصول و شیوه ثبت سفارش را دریافت کنید.",
    ctaLabel: "تماس برای سفارش",
    groups: [
      {
        title: "محصولات",
        links: [
          { label: "جدیدترین محصولات", href: "#latest-products" },
          { label: "پرتخفیف‌ترین‌ها", href: "#best-deals" },
          { label: "راهنمای انتخاب برنج", href: "#categories" },
        ],
      },
      {
        title: "راهنما و مطالب",
        links: [
          { label: "مقاله‌ها", href: "#categories" },
          { label: "راهنمای انتخاب", href: "#categories" },
          { label: "نظر مشتریان", href: "#community" },
        ],
      },
      {
        title: "ارتباط",
        links: [
          { label: `سفارش: ${siteConfig.phoneDisplay}`, href: siteConfig.phoneHref },
          { label: "وب‌سایت امیران کشت", href: siteConfig.url },
        ],
      },
    ],
    copyrightText: "تمام حقوق برای امیران محفوظ است.",
    signature: "از شالیزار تا سفره ایرانی",
    backToTopLabel: "بازگشت به بالا",
  },
};
