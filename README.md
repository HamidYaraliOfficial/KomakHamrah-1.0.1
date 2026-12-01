<div align="center">

<img src="docs/img/icon.png" width="120" alt="KomakHamrah logo"/>

# کمک‌همراه · KomakHamrah

**راهنمای آفلاین کمک‌های اولیه، زلزله و شرایط اضطراری — بدون اینترنت، بدون مجوز، بدون ردیاب**
*Offline Persian first-aid & emergency guide for Android — no internet, no permissions, no trackers.*

<img src="docs/img/banner.jpg" width="640" alt="banner"/>

</div>

## امکانات / Features
- ۱۳۴ راهنمای مرحله‌به‌مرحله در ۹ دسته (کمک‌های اولیه، اضطراری، زلزله، بلایا، قطع برق/آب/اینترنت و مودم، سلامت روان، گروه‌های آسیب‌پذیر، سفر، آمادگی غیرنظامی) — 134 guides in 9 categories
- دکمهٔ اضطراری ۱۱۰/۱۱۵/۱۲۵ (فقط شماره‌گیر را باز می‌کند) · جستجوی فارسی آفلاین · کیف اضطراری · طرح خانوادگی · چراغ‌قوه، قطب‌نما، آژیر، کرنومتر · آزمون و برنامهٔ ۲۱ روزه · قفل PIN اختیاری
- هیچ مجوز اندرویدی، هیچ درخواست شبکه (CSP سخت‌گیرانه)، بدون تبلیغ و حساب کاربری

| | | |
|---|---|---|
| ![home](docs/img/01-home.jpg) | ![emergency](docs/img/02-emergency.jpg) | ![first aid](docs/img/03-first-aid.jpg) |
| ![search](docs/img/04-search.jpg) | ![bag](docs/img/05-bag.jpg) | ![modem](docs/img/07-modem.jpg) |

> تصاویر بالا شبیه‌سازی‌شده‌اند (رابط وب در مرورگر Chromium)، نه عکس از گوشی واقعی.
> The screenshots are simulated (the web UI in Chromium), not photos of a real phone.

## ⚠ هشدار / Disclaimer
آموزش عمومی است؛ جایگزین اورژانس، پزشک یا آموزش عملی نیست. محتوا هنوز **بازبینی پزشکی تخصصی نشده** و هر راهنما برچسب «بازبینی‌نشده» دارد. برنامه دوز دارو توصیه نمی‌کند.
General education only. Content has **not** been reviewed by medical professionals.

## ساخت / Build
نیازها: Node 18+ (آزموده با 22) و JDK 11+ (آزموده با 17). بار اول، `apktool` و `uber-apk-signer` از GitHub دانلود و با SHA-256 ثابت بررسی می‌شوند (یا jarها را در `tools/` بگذارید).

```bash
npm ci
npm run validate          # اعتبارسنجی سخت‌گیرانهٔ محتوا و داده‌ها
npm run build:www         # dist/www
npm run build:apk         # apktool + امضا؛ کلید از ../Keystore/keystore.properties یا متغیرهای KY_*
npm run verify:apk -- build/apk-out/komakhamrah-1.0.1-release.apk --expect-version 1.0.1
npm test                  # آزمون رابط (Playwright + Chromium) و آزمون بازسازی
```

**پوستهٔ اندروید:** چون در محیط ساخت SDK و `javac→dex` نبود، پوستهٔ WebView با smali دست‌نویس در `android/apktool-shell` ساخته شده است. معادل Java و یک پروژهٔ Gradle (آزموده‌نشده) در `android/reference-gradle` است.
**The Android shell** is hand-written smali (`android/apktool-shell`); a Java twin + Gradle project (never compiled) is in `android/reference-gradle`.

## ساختار / Layout
| مسیر | محتوا |
|---|---|
| `content/` | راهنماها، منابع، چک‌لیست‌ها، آزمون‌ها (منبع و JSON ساخته‌شده) |
| `src/` | وب‌اپ (ES modules، بدون فریم‌ورک) |
| `scripts/` | ساخت محتوا/وب/APK، اعتبارسنجی، کیت برند (`make-brand.mjs`) |
| `tests/` | آزمون رابط (۱۰۲ بررسی) و آزمون بازسازی |
| `android/` | پوستهٔ smali، مرجع Gradle، آیکن‌ها |
| `docs/` | معماری، قوانین محتوا، حریم خصوصی و ایمنی، گزارش آزمون، تغییرات |
| `.github/workflows/` | CI (نوشته شده ولی اجرا نشده) |

## کلید امضا / Signing key
**هرگز** فایل `.jks` یا `keystore.properties` را در گیت نگذارید (`.gitignore` آن‌ها را نادیده می‌گیرد). برای CI از Secrets استفاده کنید: `KY_KEYSTORE_B64`، `KY_KEYSTORE_PASSWORD`، `KY_KEY_ALIAS`، `KY_KEY_PASSWORD` و یک Environment به نام `release`.

## مجوز / License
هنوز مجوزی انتخاب نشده است؛ بدون فایل LICENSE، همهٔ حقوق محفوظ است. پیش از عمومی‌کردن مخزن یک مجوز انتخاب کنید. فونت Vazirmatn با مجوز SIL OFL است؛ منابع محتوا در `content/sources.mjs` فهرست شده‌اند.
No license has been chosen yet (all rights reserved by default). Pick one before making the repo public.
