# گذاشتن پروژه روی گیت‌هاب

پوشهٔ `GitHub_Repo/` همان چیزی است که باید در مخزن برود. پوشه‌های `Keystore/` و `APK/` عمداً بیرون از آن هستند؛ **کلید امضا هرگز نباید روی گیت‌هاب برود.**

```bash
cd GitHub_Repo
git init -b main
git add .
git status                                   # مرور کنید
git ls-files | grep -E "\.jks$|keystore\.properties|\.env$"   # باید هیچ خروجی نداشته باشد
git commit -m "KomakHamrah 1.0.0"
git remote add origin https://github.com/<نام‌کاربری>/<نام‌مخزن>.git
git push -u origin main
```

- فایل‌های `tools/*.jar` (بعداً خودکار دانلود می‌شوند)، `node_modules/`، `build/`، `dist/`، `*.jks` و `keystore.properties` را `.gitignore` نادیده می‌گیرد.
- **ابتدا مخزن را خصوصی (Private) بسازید.** هنوز مجوزی انتخاب نشده (README را ببینید)؛ محتوای پزشکی هم بازبینی نشده است.
- شناسهٔ بسته و نام برنامه در `package.json` و `android/` هستند؛ نام مخزن می‌تواند هرچه خواستید باشد.

## ساخت خودکار APK با GitHub Actions (نوشته شده، اجرا نشده)
فایل `.github/workflows/build.yml` آزمون‌ها را روی هر push اجرا می‌کند. ساخت APK امضاشده فقط روی شاخهٔ `main` و با Environment به نام `release` انجام می‌شود. در Settings ← Environments ← release این Secrets را بسازید:

| Secret | مقدار |
|---|---|
| `KY_KEYSTORE_B64` | خروجی `base64 -w0 Keystore/komakhamrah-release.jks` |
| `KY_KEYSTORE_PASSWORD` | رمز در `Keystore/KEYSTORE_INFO.txt` |
| `KY_KEY_ALIAS` | `komakhamrah` |
| `KY_KEY_PASSWORD` | رمز کلید (همان فایل) |

اولین اجرا را خودتان بررسی کنید؛ این workflow هیچ‌وقت اجرا نشده است. اگر `npx playwright install` یا مراحل دیگر خطا داد، لاگ را ببینید.
