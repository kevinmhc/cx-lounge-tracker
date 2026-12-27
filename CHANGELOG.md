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

### Independent QA remediation · 2026-12-13 · draft PR #1

- **QA-001** Recovery exports read each available storage key directly, even if parsing, schema validation or the first migration write fails. Failed saves restore the in-memory snapshot, and a failed restore write attempts to reinstate the previous recovery slot. If storage reads are denied entirely, the retry screen cannot export inaccessible bytes.
- **QA-002** Import defaults to a merge preview. Compare IDs separately for visits, lounges, transactions and cycles. Identical records are skipped. Each conflict shows changed fields and requires a whole-record choice. Merge keeps device settings and combines favourites. Replacement remains a separate confirmed choice. Both paths validate the resulting links and preserve the prior live snapshot. A no-op merge keeps the existing restore point. Duplicate IDs within one malformed file are still rejected.
- **QA-003** Cost → Remove membership requires explicit choices for linked visits, costs and the default membership. Reassign each group or leave it unassigned. Visit destinations must cover all linked dates. Confirmation shows changes to eligible counts. Removing a cycle removes its target and incremental amount, while transaction amounts, currencies and visit history remain. Essential mode continues to count unassigned visits under its validity rules.
- **QA-004** The Cost tab guides existing users through creating a membership and selecting unassigned transactions. Inclusive transaction-date filters support costs before the validity period. Changing dates clears selection. Confirmation shows the destination, count and separate totals per original currency. No costs are assigned automatically.
- **QA-005** Future visits remain editable in Visits and available in backups. Review notices explain exclusion until their local date. Actuals exclude them from membership calculations, guest counts, achievements, collection and recap statistics. Shell cache revision 22 includes the updated model and interface.

#### QA-006 · executed test evidence

| Run | Result |
| --- | --- |
| `node --test`, `node tests/model.test.js`, `node tests/remediation.test.js` | Both files passed, 7 baseline and 7 remediation cases |
| `python tests/browser.py` and `BROWSER=webkit python tests/browser.py` | Passed in Chromium and Linux Playwright WebKit, including English and Traditional Chinese layouts, offline edits, backup replacement, migration and simulated v22 to v23 worker rollover |
| `python tests/remediation.py` and `BROWSER=webkit python tests/remediation.py` | Passed in both engines, including byte comparisons for raw recovery downloads, refused reads, simulated quota exceptions, unresolved and cancelled operations, mixed conflict choices, idempotence, reassignment, filtered batch assignment, future review and date correction |
| Chromium runs with `AXE_PATH=/path/to/axe.min.js` | axe-core 4.14.1 found no violations in the selected A/AA checks on the 16 baseline combinations and three new English sheets. The new sheets also passed 320px overflow checks in both engines. |

Synthetic 375px Chromium previews show [merge](tests/previews/qa-merge.png), [batch assignment](tests/previews/qa-batch.png) and [membership removal](tests/previews/qa-remove.png).

The first future-visit browser assertion incorrectly expected the entire HKD 12,150 acquisition cost as the average. Both engines failed that assertion. The fixture contains two valid same-day visits with distinct IDs. The corrected test asserts two eligible visits and HKD 6,075, then checks Advanced mode before and after correcting the future date. Both reruns passed. Screenshot review also caught hidden native checkboxes, now restored and tested.

Storage exceptions were injected into isolated test profiles. Real disk exhaustion, simultaneous multi-tab writes, device eviction, physical iPhone Safari and Home Screen behaviour, native sharing and VoiceOver remain unverified. WebKit offline tests used server outage, as described above. Independent QA recheck and Kevin's UAT and approval are outstanding.

### Passport, Lounge Cost and star ratings · shell v23

- [Passport](tests/previews/passport.png) uses monochrome destination stamps. Labels use the full selected collection so filtering preserves the distinction between lounges at the same airport.
- [Lounge Cost](tests/previews/cost.png) leads with acquisition cost, eligible visits and average cost per visit. Cost analysis expands to show the curve, forecast, comparison and applicable Advanced metrics.
- [Visit ratings](tests/previews/ratings.png) use five tappable stars and Clear for each category. Existing scores stay numeric and cleared values remain unrated. No changes to the data model or calculation rules.

Both Node suites passed (14 cases). Chromium and WebKit passed tests/browser.py and tests/remediation.py using synthetic records. Checks included stamp labels before and after filtering, collapsed analysis and forecast edits, rating persistence after reload, keyboard selection, clearing a score, Passport averages, 44px targets at 320px and the simulated v23 to v24 cache update. Chromium also passed the selected axe checks. Physical iPhone Safari, Home Screen and VoiceOver remain pending.

### Insights travel profile and Settings gear · shell v24

- Added a local five-visit profile with ordered rules, equivalent-period comparisons, airport and lounge category distributions, exploration and frequency, a skyline feature for the leading lounge, reconstructed cycle averages, badge progress and a Lounge Wrapped card.
- Filtered favourites, badges, rankings, activity and cost trend by selected visits. Unknown airports do not earn outport or network badges. Mixed lounges stay separate from First and Business. Kept the existing eligibility and acquisition cost calculations, stored schema, Passport artwork and Lounge Cost interface.
- Standardised Insights and 洞察 labels. Replaced the navigation sun with an outline gear.

#### Mobile visual review

Synthetic 390 × 844 WebKit captures at three scroll positions. These are simulated viewports.

| Language and appearance | Profile | Habits and top lounge | Cost, milestone and recap |
|---|---|---|---|
| English light | [Profile](tests/previews/stats.png) | [Habits](tests/previews/stats-habits.png) | [Recap](tests/previews/stats-cost.png) |
| English dark | [Profile](tests/previews/dark-stats.png) | [Habits](tests/previews/dark-stats-habits.png) | [Recap](tests/previews/dark-stats-cost.png) |
| Traditional Chinese light | [Profile](tests/previews/zh-stats.png) | [Habits](tests/previews/zh-stats-habits.png) | [Recap](tests/previews/zh-stats-cost.png) |
| Traditional Chinese dark | [Profile](tests/previews/zh-dark-stats.png) | [Habits](tests/previews/zh-dark-stats-habits.png) | [Recap](tests/previews/zh-dark-stats-cost.png) |

#### Test evidence

- Both Node suites passed, 14 cases in total. Chromium and simulated WebKit passed `python tests/insights.py`, `python tests/browser.py` and `python tests/remediation.py`. Use `BROWSER=webkit` for WebKit.
- The new suite fixes the date to 15 June 2026 and checks the profile minimum and order, filtered comparisons, unknown and mixed lounges, future exclusion, overlapping cycles in Advanced mode, cumulative cycle endpoints and the link into Lounge Cost. It compares stored JSON before and after filter changes.
- With all Insights disclosures expanded, neither engine showed horizontal page overflow at 320, 375, 390, 430, 768 or 1280px in either language or theme. Chromium with `AXE_PATH` passed selected axe A/AA checks including the expanded layouts. Offline regression and the v24 to v25 simulated worker update passed.
- Physical iPhone Safari, Home Screen, VoiceOver and final visual acceptance remain open. For a UI rollback restore the shell from 860900b with a fresh worker cache version. Keep both storage keys and backups.

### iPhone UAT follow-up · shell v25

- Set both donut dimensions from one diameter and inset the centre cutout independently. Shortened the featured lounge and ranking labels to show airport codes with distinguishing names and classes where needed.
- Both Node suites passed. Chromium and WebKit passed tests/insights.py and tests/browser.py. Checked outer and inner circle dimensions across six viewport widths in both themes and languages. Verified HKG, LHR, single-lounge and personal labels. Physical iPhone recheck pending.
- WebKit screenshots show the [donuts](tests/previews/dark-stats-habits.png) and expanded ranking in [English](tests/previews/dark-stats-ranking.png) and [Traditional Chinese](tests/previews/zh-dark-stats-ranking.png).

### Final UAT polish · shell v26

- Shortened the navigation tab to Cost / 成本. Kept the Lounge Cost heading and calculations.
- Replaced the Flying DNA paragraph with ordered rules and highlighted the active match. The profile thresholds and tie-break order are unchanged.
- Redesigned the local 1080 × 1920 Wrapped canvas as a travel poster with a flight path, layered landscape and destination artwork. Hiding the lounge also removes its skyline and awards. Financial details remain opt-in. The image shows up to two earned badges.
- WebKit samples with synthetic data show the [guide](tests/previews/guide.png), [poster](tests/previews/wrapped.png), [中文分類方式](tests/previews/zh-guide.png) and [中文年度回顧](tests/previews/zh-wrapped.png).
- 14 Node cases passed. Chromium and WebKit passed tests/insights.py and tests/browser.py including navigation, active profile rules, six widths, both themes and languages, PNG download, finance toggle image restoration, backup migration and service worker update. Selected Chromium axe checks passed. Inspected WebKit exports with and without personal and financial details. Physical iPhone retest and native sharing remain pending.

### Traditional Chinese Wrapped typography · shell v27

- Updated the [Traditional Chinese poster](tests/previews/zh-wrapped.png) to prefer local Songti TC with Traditional Chinese serif fallbacks. The year, standalone numbers and airport codes keep their existing fonts.
- All 14 Node cases and the Chromium and WebKit browser suites passed. WebKit exported 1080 × 1920 PNGs with synthetic data in default, financial and private modes. The English default PNG matched the prior export byte for byte. The Linux sample uses a fallback font. Exact iPhone rendering remains subject to installed fonts and device testing.

### Lounge Wrapped visual trial · shell v28

- Updated only the annual poster preview and export. The original local artwork uses layered jade hills, a warm white field for the figures and a champagne flight path. No airline logos, downloadable fonts or external services were added.
- The [Traditional Chinese poster](tests/previews/zh-wrapped.png) prefers PingFang TC and the [English poster](tests/previews/wrapped.png) prefers Helvetica Neue. Synthetic WebKit samples use available system fallbacks. Exact type rendering on a physical iPhone still needs review.
- Both Node suites passed (14 cases). Chromium and WebKit passed tests/browser.py including font selection, privacy toggles, PNG download, offline persistence and worker update. Chromium passed the selected axe checks. Verified 1080 × 1920 WebKit downloads in both languages for default, financial and hidden personal details.

### Wrapped type review · shell v29

- Increased the title, main visit count and featured lounge to bold, the year and other counts to semibold and captions to medium in both languages. Kept the landscape and all privacy options. Updated both sample exports for visual review.
- Rechecked all 14 Node cases, Chromium and WebKit browser suites and the selected Chromium axe checks. All passed. Verified dimensions of all six WebKit PNG exports at 1080 × 1920. Physical iPhone retest pending.

### Visits visual refresh · shell v30

- Added a jade journey banner with a flight path and the most recently visited airport’s local artwork. Unknown destinations use a landscape. The banner separates the current year’s counts from active collection progress across years.
- Kept Quick Log directly below the banner and added icons to the view selector. Visit rows now lead with the day, weekday and airport code. Existing flight details, future warnings, editing and swipe controls remain available.
- Synthetic mobile WebKit previews show [light](tests/previews/visits.png), [dark](tests/previews/dark-visits.png), [中文淺色](tests/previews/zh-visits.png), [中文深色](tests/previews/zh-dark-visits.png) and [Calendar](tests/previews/visits-calendar.png).
- The initial Chromium accessibility scan flagged a mismatch between visible visit text and the button name. The visit button now uses its visible contents for its name and a separate description for the full date and lounge name.
- All 14 Node cases passed. Chromium and simulated WebKit passed browser.py, remediation.py and insights.py, including future exclusion, Calendar consistency, offline editing and worker updates. Selected Chromium axe checks passed on rerun. A populated WebKit check verified the skyline, Quick Log position, six viewport widths and swipe reveal with pointer input. Physical iPhone and VoiceOver checks remain pending.

### Passport status · shell v31

- Display the English status as Open. Stored values remain `open` and Traditional Chinese remains 開放中. Both Node suites and the Chromium and WebKit browser suites passed, including both display labels.

### Passport ratings · shell v32

- Passport and the visit form share the labels Overall, Food, Ambience and Shower. Stored keys, scores and Chinese translations are unchanged. Both Node suites and the Chromium and WebKit browser checks passed, including new label assertions.

### Visit form · shell v33

- Start optional details collapsed on new and edited visits in Essential and Advanced modes. Cabin is optional and lists First, Business, Premium Economy and Economy. Previously saved non-cabin values stay separate and are retained unless cleared or replaced.
- All 14 Node cases and both Chromium and WebKit browser runs passed. Added checks for the initial disclosure state, exact cabin choices, legacy Transit and Other preservation and replacement, and offline edits.

### Flight entry and Calendar · shell v34

- Show optional flight details below Date in Add and Edit. Notes and ratings stay collapsed. Calendar opens to the whole month, with day selection still available.
- Both Node suites and Chromium and WebKit browser checks passed, including flight persistence, day filtering, re-entering Calendar and reloading with Calendar selected.

### Navigation and JFK · shell v35

- Give all five tabs equal width. At 390px in WebKit the icon centres are 74.8px apart.
- Mark JFK T6 Open at Kevin’s request, bringing the active collection to 18. The earlier source does not independently confirm opening.
- Node, Chromium and WebKit suites passed, including bilingual spacing and touch targets across six widths and JFK detail status. Physical iPhone verification remains with Kevin.

### JFK category · shell v36

- Classify JFK T6 as Business in Passport and Insights. Its Open status and visit IDs remain unchanged.
- Node, Chromium and WebKit suites passed, including the new Passport category check. Physical iPhone testing remains pending.

### Loungely · shell v37

- Kevin passed the previous UAT build and approved **Loungely** and **Make yourself at home.** Updated English and Traditional Chinese branding, About, Wrapped, page and Home Screen titles, manifest and documentation. Cathay Pacific remains the default collection.
- Keep the existing URL, PWA scope and start URL, icons, storage keys, backup IDs and schemas. Ignore a late PNG callback after the Wrapped preview closes.
- Both Node suites and Chromium and WebKit browser suites passed after correcting About casing and the Wrapped callback. Run `python tests/brand_upgrade.py` with Playwright and Git history to repeat the local upgrade test. Both engines passed upgrades from production source fb6a82d and UAT 22ca7be to v37, including offline reopen, unchanged previous storage and retained synthetic visits, costs, preferences and custom lounge.
- The first UAT simulation showed stale branding when started before the old worker controlled the page. The installed-app test now verifies control before updating. Physical Home Screen label refresh is OS-dependent and unverified. No production release.

### Membership programmes · v2.1 draft · shell v38

- Offer Cathay and Qatar Airways Privilege Club with programme-specific tiers and custom alternatives. Official links and review dates live in programmes.js, cached for offline use. British Airways and Qantas remain pending source verification.
- Retain existing text fields in storage and backups. Switching programmes keeps separate drafts in the open form. No entitlement logic, automatic reassignment or calculation changes.
- Both Node suites passed. Chromium and WebKit passed browser.py, remediation.py and brand_upgrade.py including offline upgrades from fb6a82d, 22ca7be and production 26a2350. One local server request disconnected during WebKit reload, with all upgrade assertions passing. Physical iPhone UAT and independent QA pending.

### Cathay status changes · v2.1 draft · shell v39

- Use Cathay’s official English and Traditional Chinese 2027 lists. Add Diamond Exec from 1 January 2027 and identify Diamond Plus as invitation only. Use Valid from for membership setup and the local date for Current tier. Preserve prior records and calculations.
- Node, Chromium and WebKit passed, including the December/January boundary, bilingual labels, backups and six offline upgrade scenarios. Physical iPhone verification pending.

### Alliance filter and membership dates · v2.1 draft · shell v40

- Filter local suggestions by oneworld, Star Alliance or SkyTeam. Include Singapore Airlines KrisFlyer and Delta SkyMiles with official sources. Keep custom entries under All alliances.
- Separate required benefit dates from optional earning dates, show existing earning dates, explain their effect and focus the field needing correction. Remove the standing Diamond Exec note. Keep the effective date check and existing calculations.
- Both Node suites, Chromium and WebKit browser and remediation suites, and six simulated offline upgrades passed. Verified WebKit form width at 320, 375, 390 and 430 px and saved a synthetic membership without earning dates. Physical iPhone UAT pending.

### Cathay-first setup · v2.1 draft · shell v41

- New Essential memberships open at Cathay tier with no status assumed. Advanced Mode retains the alliance filter, programme catalogue and custom setup. Existing non-Cathay memberships remain editable. Passport, stored data and calculations are unchanged.
- Both Node suites, browser and remediation checks in Chromium and WebKit, and six offline upgrade simulations passed. Checked the Essential form at 320, 375, 390 and 430 px in WebKit. Physical iPhone UAT pending.

### First visit to v2.1 · draft · shell v42

- Introduce four tabs with animated skyline scenes, English and Traditional Chinese text, Back, Next and Skip. Respect reduced motion. The one-time flag is local and separate from records and backups.
- Replace the header arrow with an outline sofa. Shorten Heathrow picker labels and avoid repeated airport codes in recent, grouped and selected lounge labels. Preserve full search names and saved data.
- Both Node suites and Chromium and WebKit browser and remediation tests passed. All six offline upgrade simulations passed despite a test-server disconnect during reload. Physical iPhone UAT pending.

### Interactive introduction · v2.1 draft · shell v43

- Replace the banner tour with a guide on the actual four tabs. Let users try Quick Log, open a stamp, inspect or add a membership and filter Insights. Pause for sheets, follow tab changes, and offer Replay tour in Settings.
- Show the interactive version once even if the earlier banner was seen. No synthetic records are written by the tour. Normal save actions remain live.
- Node, Chromium and WebKit browser and remediation checks passed, including opening and cancelling real forms, unchanged records, replay, Skip and reduced motion. Six offline upgrade simulations passed. Verified all four targets clear the guide at 320, 375, 390 and 430 px in WebKit using the UAT fixture. Physical iPhone review pending.

### Guided tour contrast · v2.1 draft · shell v44

- Use a champagne panel, deep jade text and Next button, and a two-tone ring around each highlighted control. No interaction or data changes.
- Node and both browser suites passed. Checked all four steps in light and dark WebKit at 320, 375, 390 and 430 px. A concurrent Chromium upgrade from 22ca7be failed its page-title assertion. All six Chromium and WebKit upgrades passed on an isolated rerun. Physical iPhone UAT pending.

### Traditional Chinese navigation · v2.1 draft · shell v45

- Use 回顧 for the Insights tab, page heading and guided tour. Keep English labels unchanged.
- Node, Chromium and WebKit browser and Insights tests passed, including light and dark layouts at six widths.

### Loungely v2.2 · draft · shell v46

- Added local greetings, optional nickname and visit-based messages in English and Traditional Chinese.
- Added opt-in Smart Check-in, iPhone Shortcuts setup, optional airport detection, a practice mode, quick lounge selection and repeat prompt controls. All visits still require confirmation.
- Added optional three-day snapshot history, snapshot recovery downloads, JSON integrity checks, file sharing and visits CSV export. Preserved v2 records and v1 import support.
- Added synthetic companion tests and the v2.1 release to offline upgrade coverage. Physical iPhone Shortcuts, live positioning and Files sharing await Founder UAT.

### Passport picker · v2.2 draft · shell v47

- Keep the active collection or airport picker mounted while updating Passport results. Avoid forcing focus back to a replacement selector on iOS.
- Node, Chromium and WebKit browser checks passed, including repeated switches to Cathay, selection persistence, invalid airport reset and offline worker update. Physical iPhone picker behaviour awaits UAT.

### v2.3 · Membership Intelligence · draft · shell v48

- Added validity ring, observed pace, estimated expiry count, average and target date, plus per-cycle comparison bars and unique lounge counts.
- Added local Membership Wrapped PNG for completed cycles. Programme and cost sharing are opt-in. Existing eligibility, storage and manual scenarios are unchanged.
- Added synthetic pace and bilingual mobile export tests. Native iPhone sharing requires UAT.

### v2.4 · Loungely identity · draft · shell v49

- Introduced original App and Home Screen icons, a matching header, seasonal banners and local artwork in lounge details.
- Added seven bilingual annual story pages alongside the original poster, with individual PNG downloads and native sharing where available. The membership page requires an applicable cycle and explicit consent.
- Added synthetic story navigation, privacy and PNG dimension tests. Physical iOS icon refresh and native sharing remain for UAT.
