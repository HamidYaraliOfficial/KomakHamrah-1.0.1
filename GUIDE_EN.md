# KomakHamrah guide (v1.0.1)

## 1. Install
Copy `APK/komakhamrah-1.0.1-release.apk` to an Android 7.0+ phone and open it (allow "install from this source" if asked). Check integrity with `sha256sum -c komakhamrah-1.0.1-release.apk.sha256`. No permissions are requested. It installs alongside the old KomakYar app (different package id) and does not share its data.

## 2. Test on a real device (NOT done — your step)
Launcher icon (round tile and adaptive icon), logo on home/lock/about, back button (inner page → previous; home → toast, second press exits), SOS / 110 / 115 / 125 buttons (dialer only, no auto-call), flashlight (LED, with screen-light fallback), share, print/save-as-PDF, PIN lock (lock after background, emergency buttons on lock screen, 30 s delay after 5 failures), keep-awake, siren, compass, rotation, dark theme, airplane mode, backup/restore.

## 3. Cafe Bazaar
Search the store for the name first (uniqueness was not verified, and "Hamrah" resembles the operator brand "Hamrah-e Avval"). Upload the APK, use `Store/BAZAAR_FIELDS_FA.txt` / `BAZAAR_TEXTS_*.txt`, icon `Screenshots/store-icon-512.png`, images `Screenshots/01…07` (simulated; add real device screenshots if required), banner `Brand/komakhamrah-banner-1024x500.png`. Re-check current market limits. Updates must use the same key and a higher versionCode (major*10000 + minor*100 + patch).

## 4. Rebuild
```bash
cd GitHub_Repo && npm ci            # first APK build downloads apktool + uber-apk-signer (SHA-256 pinned; the two jars (27 MB) are not in this zip; offline, unzip the separate KomakHamrah_build-tools-jars.zip into GitHub_Repo/tools)
node scripts/build-www.mjs
node scripts/build-apk.mjs          # reads ../Keystore/keystore.properties; refuses debug keys
node scripts/verify-apk.mjs build/apk-out/komakhamrah-1.0.1-release.apk --expect-version 1.0.1
npm test                            # needs Playwright + Chromium
```
Rebuilds give identical `dist/www` (SHA-256) and identical APK entries (names/sizes/CRC); APK bytes differ only by zip timestamps. To change the logo or name, edit the constants at the top of `scripts/make-brand.mjs` and run `node scripts/make-brand.mjs ../Brand android/apktool-shell/res` (see `Brand/BRAND_GUIDE.md`).

## 5. Key backup
Keep `Keystore/komakhamrah-release.jks` and `KEYSTORE_INFO.txt` in two separate safe places, never in git. Losing them means you cannot update the listing. This key is new and different from the old KomakYar key.

## 6. Limitations
- Never run on a real device or emulator. APK structure, signature, manifest and class logic (via decompile) were verified; the smali shell is hand-written because no SDK/javac→dex existed. `android/reference-gradle` is an uncompiled reference.
- The original Kotlin/Compose/Room spec was replaced by the WebView-template approach you chose.
- All 134 guides are "unreviewed" by medical professionals; no doses; no military routes/locations; no UXO instructions. 112 is inactive; 194/121/122 are limited-verification. Modem/router advice is generic and was not tried on hardware.
- Local storage is not encrypted; the PIN only hides the UI.
- CI workflow written, not run. Store images (including Screenshots/app) are simulated, not real screenshots; no real photographs are bundled. Exact market text/image limits and name availability were not verified.
- Internal identifiers (`KYBridge`, `window.KYDATA`, `ky1:` storage prefix) intentionally keep the pre-rename names; users never see them.

## 7. What changed
**1.0.1:** fixed the PIN lock screen / first-run intro whose top (logo and title) was clipped on ordinary phone screens; now safely centred and scrollable (automated test added). The PIN keypad was accidentally 2 columns wide and pushed the emergency buttons off-screen; it is now the usual 3x4 pad. 28 plain 1080x2400 app screenshots in `Screenshots/app/`.

**1.0.0 (rebrand of KomakYar 1.1.0):**
New name, package id and signing key. New logo (white heart with a pulse line above a smile-like cradle arc on a coral-to-amber tile), adaptive launcher icon, banner, lockups, brand guide; logo shown on home, lock screen and About; theme colour now plum `#1B1038`. Content unchanged: 134 guides, 21-day plan, quizzes, checklists.
