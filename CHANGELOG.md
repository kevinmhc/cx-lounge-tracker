# 2.0 · Unreleased
Baseline fb6a82d uses cx-lounge-tracker-v1 with version, visits, spends, customLounges and settings, raw or wrapped as app/exportedAt/data. Check calendar navigation, grouped history, flight input, search and custom creation, swipe deletion and undo, cost CRUD and separate currency totals, annual spend target, year rankings, monthly bars, badges, tier, English and Traditional Chinese, backup, restore and reset. The standalone relative-scope PWA uses network-first shell v11 and four local icons.

### Changes
- Added Visits timeline, repeat logging, Passport, named personal collections, optional ratings and favourites. Preset coverage is limited to the 17 entries marked open in the existing source snapshot.
- Added membership cycles, review for overlapping periods, optional attributed tracking, confirmed guests, acquisition cost allocation, confirmed FX equivalents, targets, curve and expiry estimates.
- Added filtered Insights, local PNG recap, appearance and backup controls.
- Validated v2 storage is separate from v1. Restore previews full replacement and saves a local pre-restore copy. Backup date is user confirmed because browsers cannot verify the final filesystem save.
- Shell v20 waits for open pages to close. It only expires tracker caches.

### Verification
Run `node tests/model.test.js` and `python tests/browser.py` from repository root. Browser tests require Python Playwright and /usr/bin/chromium. They serve temporary files on loopback and simulate an update. Screenshots in tests/previews use synthetic data.

### Rollback after an approved deployment
1. Stop rollout and export current v2 data, the original v1 copy and any pre-restore snapshot. Preserve local storage and the existing origin.
2. Prepare a reviewed revert to fb6a82d application assets. Keep the scoped worker logic with a fresh higher cache revision and v1 asset list (omit model.js). Test offline startup and the preserved v1 key before Kevin approves publication. Close all app windows for worker activation.
3. V1 sees only pre-upgrade records. Preserve v2-only changes in exported backups and the v2 key. Avoid parallel edits until a validated forward fix reconciles both versions by ID with explicit review of conflicts. Never restore v2 directly into v1.

### Draft review · 13 December 2026
- Added Traditional Chinese copy for the five tabs, visit and membership sheets, custom collection controls, cost explanations, backup prompts and Wrapped. Stable option values and custom names remain independent of the display language.
- Improved contrast, settings labels, keyboard focus, calendar semantics and tap areas. Shell v21 relies on registration for its update check, avoiding a second unhandled offline request.
- Foreign transactions show the missing currency or confirmed equivalent alongside their original amount. The conversion field appears only when needed. Wrapped follows the selected visit filter and omits the spending badge and full-cycle cost by default. The optional cost requires a cycle with eligible visits in the selected year.
- Executed seven model tests with `node tests/model.test.js`. Ran `python tests/browser.py` in Chromium and `BROWSER=webkit python tests/browser.py` in Linux Playwright WebKit. Both passed the five-tab overflow checks at 320, 375, 390, 430, 768 and 1280 CSS pixels in English and Traditional Chinese. Both passed the scripted visit, membership, FX, privacy, PNG, backup, migration and simulated update checks. For offline reload and editing, the test server closed connections without serving assets. Chromium also emulated offline mode. Playwright WebKit's offline switch produced an internal navigation error, so WebKit used the server outage alone.
- Optional Chromium checks use `AXE_PATH=/path/to/axe.min.js python tests/browser.py`. With axe-core 4.14.1 the English five tabs, calendar, visit sheet and picker had no detected violations of the selected WCAG 2.0/2.1 A/AA rules in light and dark themes. The app does not ship axe-core.
- Outstanding review includes physical iPhone Home Screen and keyboard behaviour, VoiceOver, native image sharing, visual and language review and independent QA. Automated coverage does not establish full WCAG conformance. No production approval.
