# Hero و Navbar — گزارش مرحله

## خروجی

- پس‌زمینه‌ی مستقل Hero: `public/images/hero/amiran-hero-backdrop.png`
- متن، CTAها، Navbar و trust signalها به‌صورت HTML/React باقی مانده‌اند و داخل تصویر bake نشده‌اند.
- Navbar تیره، نیمه‌شفاف و بدون CTA سفارش پیاده‌سازی شد.
- Hero به‌صورت full viewport با overlay سبز و composition راست‌متن/چپ‌محصول پیاده‌سازی شد.

## viewportهای بررسی‌شده

- 360×800
- 768×900
- 1024×768
- 1440×900
- 1680×942

## کنترل‌های انجام‌شده

- بدون horizontal overflow
- یک `h1` در صفحه
- بدون CTA سفارش در Navbar
- Hero و تصاویر محتوایی دارای alt واقعی
- منوی موبایل با Escape بسته می‌شود
- `prefers-reduced-motion` از global CSS به ارث می‌رسد
- RTL و ترتیب بصری Navbar بررسی شد

## وضعیت asset

`amiran-hero-backdrop.png` یک asset طراحیِ reference-derived برای این مرحله است؛ متن و UI ندارد و برای جایگزینی بعدی با عکاسی نهایی آماده است. تصاویر اصلی فروشگاه در `public/images/real/` دست‌نخورده باقی مانده‌اند.

## validation

- `npm.cmd run lint` — passed
- `npm.cmd run typecheck` — passed
- `npm.cmd run build` — passed
