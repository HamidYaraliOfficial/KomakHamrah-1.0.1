# Test report (KomakHamrah v1.0.1, run 2026-11-29 in the build container)

| Step | Result |
|---|---|
| Content validation (strict) | 0 errors, 0 warnings, 134 guides |
| Data validation (doses, numbers, refs, quizzes, checklists, 21 daily days) | passed |
| www build + ES-check (es6/es5) + CSS lint | passed |
| UI tests (Playwright/Chromium; 851x393, 640x360, 393x851; fake KYBridge) | 104 / 104 (16 sections; includes the new logo on home, lock screen and about, and a lock-screen check on 360x640, 640x360 and 851x393 screens) |
| Rebuild twice, compare (www SHA-256 identical; APK entries name/size/CRC identical) + verify-apk (v1+v2+v3, no permissions, version 1.0.1 / 10001) | 7 / 7 |
| Visual check of the new logo (home, lock screen, about, launcher icon renders, screenshots 01-07) | done by eye; one blur artefact in the icon found and fixed |

**Not run:** real device or emulator; Gradle build; CI workflow; medical review; TalkBack on a device; real WebView versions (old-WebView behaviour only simulated); modem/router steps were not tried on physical hardware; Google Maps offline availability in Iran was not checked (the guide says it may be unavailable).
The smali shell logic is unchanged from KomakYar 1.1.0; only the package name (com.hamidyarali.komakhamrah), app label, colours, icons and version changed. It has still never run on a device.
Raw data: `test-report.json`, `ui-test-report.json`.
