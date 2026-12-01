# فایل‌های اندروید / Android files

این پوشه **کپی راحتی** از بخش اندروید است. نسخهٔ اصلی که ساخت APK از آن می‌خواند در `../GitHub_Repo/android/` است؛
اگر چیزی را اینجا ویرایش کردید، باید در همان‌جا هم اعمال کنید.

| پوشه | چیست |
|---|---|
| `apktool-shell/` | پوستهٔ واقعی APK: `AndroidManifest.xml`، کد smali (WebView، پل جاوااسکریپت، دکمهٔ برگشت، چراغ‌قوه)، `res/` با آیکن‌های همهٔ تراکم‌ها و آیکن تطبیقی، رشته‌ها و رنگ‌ها. `scripts/build-apk.mjs` این را با apktool می‌سازد و امضا می‌کند. |
| `reference-gradle/` | پروژهٔ Android Studio / Gradle با `MainActivity.java` (معادل خوانای smali). **هرگز کامپایل نشده**؛ نقطهٔ شروع است، نه محصول آزموده‌شده. |
| `apktool-shell/res/mipmap-*` | آیکن‌ها: `ic_launcher.png` (گرد)، `ic_launcher_foreground.png` و `ic_launcher_background.png` (آیکن تطبیقی) برای mdpi تا xxxhdpi؛ `mipmap-anydpi-v26/ic_launcher.xml` |

## مشخصات برنامه
- شناسهٔ بسته: `com.hamidyarali.komakhamrah` · نسخه 1.0.1 (versionCode 10001) · minSdk 24 · targetSdk 34
- مجوزها: هیچ · `allowBackup=false` · `debuggable=false` · ترافیک متنی (cleartext) ممنوع
- محتوا: `assets/www` (ساخته‌شده توسط `npm run build:www`) که از `https://appassets.androidplatform.net/` سرو می‌شود؛ درخواست به هر میزبان دیگر مسدود است.
- پل `KYBridge`: `dial` (فقط ACTION_DIAL)، `share`، `print`، `keepOn`، `exit`، `torch` (CameraManager.setTorchMode)

## استفاده در Android Studio (آزموده نشده)
1. در `GitHub_Repo`: `npm ci && npm run build:www` تا `dist/www` ساخته شود.
2. پوشهٔ `GitHub_Repo/android/reference-gradle` را در Android Studio باز کنید (AGP 8.5.x، JDK 17؛ Gradle wrapper را با `gradle wrapper --gradle-version 8.7` بسازید).
3. اگر کلید انتشار می‌خواهید: `Keystore/keystore.properties` (کنار `GitHub_Repo`) یا متغیرهای `KY_*`. با کلید debug هرگز منتشر نکنید.
4. توجه: کلید و شناسهٔ این پروژه باید همان APK موجود در `APK/` باشند تا بازار آن را نسخهٔ بعدی همان اپ بداند.

⚠ آیکن‌های `reference-gradle` با آیکن جدید یکی شده‌اند (در نسخهٔ قبلی این پروژه آیکن قدیمی داشت).
