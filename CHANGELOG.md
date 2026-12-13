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
