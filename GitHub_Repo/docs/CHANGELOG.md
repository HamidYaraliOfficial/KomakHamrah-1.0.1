# Changelog
## KomakHamrah 1.0.1 (2026-11-29)
- Fix: on phone-sized screens the PIN lock screen (and first-run intro) had its top (logo and title) clipped and unreachable, because the vertically centred flex column could not scroll. It is now safely centred and scrollable on every size (new UI test checks 360x640, 640x360 and 851x393).
- Fix: the PIN keypad was laid out in 2 columns (keys 98px wide in a 290px box) and pushed the emergency buttons off-screen; it is now the usual 3x4 pad (new test).
- New: `scripts/make-app-screenshots.mjs` - plain 1080x2400 phone screenshots of 28 app screens (light and dark, lock screen, onboarding).
- No content change (134 guides). versionCode 10001.
## KomakHamrah 1.0.0 (2026-11-28) - rebrand of KomakYar 1.1.0
- New name: KomakHamrah (کمک‌همراه). New package com.hamidyarali.komakhamrah (the store treats it as a new app) and a NEW signing key (OU=KomakHamrah).
- New logo: a white heart with a pulse line, above a "cradle" arc that reads like a smile (care that holds you), on a coral-to-amber gradient tile. Full brand kit in Brand/ (icons, adaptive icon, banner, lockups, SVGs, BRAND_GUIDE.md).
- App UI: logo on home, lock screen and about; navy theme colour changed to plum #1B1038.
- Content unchanged: 134 guides, 21-day plan, same quizzes and checklists.
- Version reset to 1.0.0 / versionCode 10000 because it is a new store listing.
## KomakYar history (superseded name)
## 1.1.0 (2026-11-26)
- New guides (9): in-modem-power, in-modem-restart, in-modem-settings-backup, in-hotspot, in-offline-prep, in-phone-emergency-settings, in-phone-charging, in-radio, in-elevator.
- New SVG illustrations: modem-back, restart-order, ups-modem.
- New checklists: cl-modem-home, cl-phone-prep. New quiz q-infra (9 questions). New scenarios: sc-blackout-net, sc-elevator-blackout.
- Daily plan 14 -> 21 days. Search synonyms for modem/router/UPS/hotspot/elevator/radio.
- New sources (9): Google Android Help (emergency info), Google Maps Help (offline maps), CDC CO pages (2), Telstra UPS page, SlashGear (media), Otis, FCC/FEMA tips (listed only), vendor-docs (org-level).
- Tests: +15 checks (section 16); rebuild test is version-agnostic.
## 1.0.0 (2026-11-24)
- First release: 125 guides, tools, quizzes, PIN lock, offline Persian search.
