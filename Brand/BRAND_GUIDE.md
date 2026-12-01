# راهنمای برند «کمک‌همراه» / KomakHamrah Brand Guide

## مفهوم لوگو / Concept
- **قلب سفید** = مراقبت؛ **خط ضربان** روی قلب = اورژانس و نبض زندگی؛ **کمان زیر قلب** (گهواره، مثل یک لبخند) = «همراه»ی که شما را نگه می‌دارد. زمینه: کاشی گرادیان مرجانی تا کهربایی.
- A white heart = care. The pulse line on it = emergency / life. The cradle arc beneath (it reads like a smile) = the companion that holds you. Background: a coral-to-amber gradient tile.
- نام: **کمک** (کمک‌های اولیه، کمک در بحران) + **همراه** (کنار شما، حتی بی‌اینترنت).

## رنگ‌ها / Palette
| نقش | رنگ | کد |
|---|---|---|
| گرادیان آغاز (مرجانی صورتی) | ■ | `#FF3E6C` |
| گرادیان میانه (مرجانی نارنجی) | ■ | `#FF6B4A` |
| گرادیان پایان (کهربایی) | ■ | `#FFA23D` |
| جوهر (متن تیره روی پس‌زمینهٔ روشن) | ■ | `#2A0F2E` |
| آلویی تیره (پس‌زمینهٔ برنامه و بنر) | ■ | `#1B1038` |

گرادیان زمینهٔ آیکن: از بالا‑چپ `#FF3E6C` به `#FF6B4A` و سپس `#FFA23D` (قلب سفید است).

## فایل‌ها / Files (پوشهٔ Brand)
- `komakhamrah-icon-512.png` — آیکن فروشگاه (تمام‌صفحه؛ بازار گوشه‌ها را خودش گرد می‌کند)
- `komakhamrah-icon-512-rounded.png`, `komakhamrah-icon-1024.png` — نسخهٔ گردگوشه و بزرگ
- `komakhamrah-icon.svg`, `komakhamrah-icon-square.svg` — برداری (قابل چاپ و بزرگ‌کردن)
- `komakhamrah-mark.svg`, `-mark-white.svg`, `-mark-dark.svg` — فقط نشان (بدون پس‌زمینه) برای زمینه‌های مختلف
- `komakhamrah-lockup-for-dark.png`, `-for-light.png` — نشان + نام کنار هم
- `komakhamrah-banner-1024x500.png` — بنر معرفی
- آیکن‌های اندروید (mdpi…xxxhdpi + adaptive) در `GitHub_Repo/android/apktool-shell/res/mipmap-*`

## قلم / Typeface
Vazirmatn (با مجوز آزاد، داخل برنامه موجود است). نام لاتین: حروف بزرگ با فاصله، `KOMAK HAMRAH`.

## فضای خالی و اندازهٔ کوچک / Clear space
- دور نشان دست‌کم ۲۵٪ عرض نشان فضای خالی بگذارید.
- کوچک‌ترین اندازهٔ چاپ/نمایش: ۲۴ پیکسل؛ زیر آن فقط نشان ساده را به‌کار ببرید.

## درست و نادرست / Do & Don't
- ✔ روی آلویی تیره یا سفید استفاده کنید؛ برای زمینهٔ تک‌رنگ از `mark-white.svg` یا `mark-dark.svg` استفاده کنید.
- ✔ نشان را بدون تغییر نسبت بزرگ/کوچک کنید.
- ✘ گرادیان را عوض نکنید، سایه یا خط دور اضافه نکنید، نشان را نچرخانید.
- ✘ نشان را کنار علائم رسمی (هلال‌احمر، وزارت بهداشت، آتش‌نشانی) یا با ادعای «تأییدشده» به‌کار نبرید؛ این برنامه چنین تأییدی ندارد.

## بازتولید / Regenerate
```bash
cd GitHub_Repo
node scripts/make-brand.mjs ../Brand android/apktool-shell/res   # نیاز به Playwright + Chromium
```
رنگ‌ها و نام در ثابت‌های بالای `scripts/make-brand.mjs` هستند. پس از اجرا، `node scripts/build-www.mjs && node scripts/build-apk.mjs` را بزنید.
