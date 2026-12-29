# سایت GID (Next.js)

Next.js 16، React 19 و TypeScript. به Node.js نسخهٔ 20.9 یا بالاتر نیاز دارد.

## اجرا

```bash
npm ci
npm run dev      # توسعه: http://localhost:3000
```

```bash
npm run build
npm start        # نسخهٔ نهایی، پورت 3000 (برای پورت دیگر: npm start -- -p 8080)
```

آدرس اصلی سایت را پیش از build در `.env.local` بگذارید:

```
NEXT_PUBLIC_SITE_URL=https://example.com
```

## پیش از انتشار عمومی

این نسخه بک‌اند ندارد. این چهار مورد باید پیش از انتشار حل شوند:

1. **پنل مدیر رمز ندارد.** `/admin` برای همه باز است و تغییراتش فقط در مرورگر همان شخص ذخیره می‌شود. پشت ورود امن بگذارید یا پوشهٔ `app/admin` و لینک «ورود مدیر» در `components/Footer.tsx` را حذف کنید.
2. **استعلام قیمت به شما نمی‌رسد.** فرم فقط در مرورگر خود مشتری ذخیره می‌شود. جای اتصال به API: تابع `submitQuote` در `components/SiteProvider.tsx`.
3. **پرداخت راپاپورت نمایشی است.** دکمهٔ «شبیه‌سازی تأیید پرداخت» بدون پول فایل را باز می‌کند. جای اتصال: تابع `pay` در `lib/useRapaport.ts`. عددها هم ساختگی‌اند (`demoPrice` در همان فایل).
4. **اطلاعات خالی.** شمارهٔ واتساپ، نشانی دفتر و هزینه در `data/settings.json` هنوز `[...]` هستند. دو کد QR در `public/images` هم نمونه‌اند.

## کجا چه چیزی را عوض کنم

| چه چیزی | کجا |
|---|---|
| شعار، تماس، هزینه، تاریخ هفته | `data/settings.json` |
| سنگ‌های موجود و شناسنامه‌ها | `data/stones.json` |
| دانشنامه | `data/gems.json` |
| نوشته‌های وبلاگ | `data/posts.json` |
| تأمین‌کننده‌ها و بازارها | `data/places.json` (جای پین‌ها: `lib/useTradeNetwork.ts`) |
| متن پرده‌های نقالی | `data/scenes.json` |
| منو | `lib/nav.ts` |
| رنگ‌ها و تم تاریک | متغیرهای `.g` در `app/globals.css` |

در هر فایل داده، فیلدهای `Fa` و `En` متن فارسی و انگلیسی‌اند.

## گذاشتن ایران‌سنس

فعلاً وزیرمتن استفاده شده است. فایل woff2 ایران‌سنس را در `public/fonts` بگذارید و در `app/globals.css` فقط آدرس `src` اولین `@font-face` را عوض کنید. اگر برای هر وزن فایل جدا دارید، برای هر کدام یک `@font-face` با همان نام `Vazirmatn` بنویسید. آدرس preload در `app/layout.tsx` را هم عوض کنید.

## ساختار

- `app/` مسیرها: `/`، `/collection`، `/passport/[code]`، `/encyclopedia`، `/gem/[id]`، `/network`، `/rapaport`، `/journey`، `/blog`، `/blog/[slug]`، `/admin`
- `components/` بخش‌ها، `components/pages/` بدنهٔ هر صفحه، `components/journey/` پنج پردهٔ متحرک
- `lib/` منطق اسلایدرها، نقشه، جدول و وبلاگ
- `data/` محتوا
