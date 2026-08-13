# Amiran Rice Landing

Landing page فارسی و RTL فروشگاه برنج امیران با Next.js App Router، TypeScript و Tailwind CSS.

## اجرا

```powershell
npm.cmd install
npm.cmd run dev
```

سپس آدرس `http://localhost:3000` را باز کنید.

## دستورات بررسی

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd audit
```

## محل تغییر محتوا

- `content/landing.ts`: تنظیمات برند، navigation، محصولات، CTAها و متن‌های صفحه
- `lib/types.ts`: قراردادهای typed محتوا و props داده‌محور
- `components/`: primitiveها و sectionهای reusable
- `public/images/real/`: نسخه‌های web-ready عکس‌های واقعی
- `AGENTS.md`: قرارداد معماری، RTL، accessibility و انتقال کامپوننت‌ها

اطلاعات قیمت، وزن، موجودی و testimonials فعلاً verified نیستند؛ داده‌های فعلی برای preview بصری هستند و باید قبل از انتشار با اطلاعات قطعی جایگزین شوند.
