# Loungely v2.0 — Master implementation specification
Approved 2026-12-13 by Kevin · kevinmhc/cx-lounge-tracker · https://kevinmhc.github.io/cx-lounge-tracker/

**Make yourself at home.**

Use Loungely and this exact tagline in both languages, including the Visits header, About and Lounge Wrapped. Use Loungely for page and PWA titles. Cathay Pacific remains the default collection. Keep the repository, deployment URL, manifest scope and start URL, storage keys, backup identifiers and schemas unchanged.

## 1–2 Mission and collaboration
Ship one personal-first aviation companion release. Simple by default, powerful when needed. Combine rapid visit tracking, collection exploration and membership acquisition economics. Audit the entire repository, storage, backups and offline behaviour before implementation. Record the regression baseline in CHANGELOG.md. Follow AGENTS.md. GitHub is authoritative without recurring handovers.

## 3–4 Quiet Aviation Luxury
Deep jade #123D35, green #1B5C52, champagne #C4A36A, ivory #F3F1EC, white surfaces, text #163F39 and #66736C adjusted for AA contrast. System sans hierarchy, tabular finances, 4/8px rhythm, 16–20px mobile margins, 12–16px radii, generous compact spacing, outline icons and 44px controls. Respect safe areas, keyboards and reduced motion. Avoid decorative clutter, excessive capitals, gradients, glass, gold borders and shadows. Complete light and dark themes. Five persistent bottom tabs in order Visits (landing), Passport, Cost, Insights and Settings. Keep the page heading Lounge Cost. Preserve view state.

## 5 Visits
Compact header and jade banner with a local skyline from the latest actual visit where available. Emphasise current-year visits, unique lounges and airports. Separate active collection progress across all years. Keep the champagne Log a Lounge Visit action immediately below the banner, followed by the remembered Timeline/Calendar selector and history. Reverse monthly timeline shows date, airport, name, category and optional flight. View/edit/delete. Require only lounge and local date defaulting today. Prioritise recent and favourite choices, searchable airport groups and custom entries. Calendar starts with the whole displayed month. Selecting a day filters the list and prefills the visit date. Show the optional flight number below Date. Cabin, notes, ratings and advanced attribution start collapsed for new and edited visits in both modes. Offer only First, Business, Premium Economy and Economy as cabin classes. Preserve legacy values separately unless explicitly cleared or replaced. Aim for five seconds on repeat visits. Confirm saves, prevent double submissions and permit distinct same-day visits.

## 6 Passport
Show unique collected, percentage, compact stamps, All/Visited/To Explore, airport and network filters. Detail name, airport, operator, category, status, first/latest, lifetime count, favourite, source and optional food, ambience, shower and overall ratings. Ignore missing ratings. Lifetime includes discontinued IDs. Active completion divides distinct visited open members by known open members of selected network. Explain exclusion of closed, temporarily unavailable and future entries. Preserve Cathay default identities and references. Keep custom collections independent. Never invent facts or imply worldwide coverage.

## 7 Membership economics
For v2.1, offer local programme and tier suggestions in membership setup. Each catalogue entry includes its official source and review date. Allow custom programmes and tiers. Never infer access rights or write back catalogue changes to saved records. Keep programme and tier as text in the existing schema.
Cathay offers Green, Silver, Gold, Diamond, Diamond Exec and Diamond Plus (invitation only). Diamond Exec requires a validity start on or after 1 January 2027. Use the local date for Current tier. Preserve historical entries and keep qualification dates independent.

Show gross acquisition cost, eligible visits, average, validity/expiry, target, additional visits and next average. Allocate acquisition cost only, without implying admission price, budget or complete ROI. Average C/n, undefined shown as —. Distinguish missing from free. Require C ≥ 0 and target T > 0. Need max(0,ceil(C/T) − n). Separate qualification dates from user-defined utilisation dates. Store programme, tier, currency and transactions. Select and compare historical cycles. Review overlaps, renewals, upgrades and legacy assignments explicitly. Retain original annual targets separately. Preserve original currency and amount, accept confirmed equivalent or dated rate. Flag pending conversions and incomplete totals. Never assume FX.
Responsive accessible inverse curve with current, target, required count, future milestones and numerical alternative. Adjustable estimated remaining visits through expiry, projected count and average. Never mutate actuals or encourage extra spending.

## 8 Modes
Essential defaults to one membership and all visits within validity without entitlement, cabin or incremental prompts. Optional Advanced supports multiple programmes, default method and membership, single primary attribution, confirmed guest access and user-entered incremental status cost. Methods include airline membership, cabin entitlement, credit card, lounge programme, paid, guest invitation, other and unknown. Keep historical unknowns unchanged. Explain all-visit, attributed and beneficiary denominators. Preserve data through switches.

## 9–10 Insights and Lounge Wrapped
Filter dates and membership. Prioritise totals, unique lounges, airports, new collections, monthly bars, favourites, rankings, comparable elapsed year comparisons, utilisation trends and existing achievements. No invented metrics. Annual local preview and 1080 × 1920 PNG with totals, top lounge, new lounges, achievements and optional average. Hide personal fields on request and exclude financial data by default. Native share when supported plus download. Handle sparse and empty years.

### Final Insights and navigation refinement

Use the Insights label (洞察) throughout and a 24-unit outline gear for Settings. Preserve the approved Passport stamps, Lounge Cost layout and stored records. Derive the profile locally on demand in both languages. The selected membership uses the same eligible visits as Lounge Cost. All visits includes unattributed records. Exclude dates after today in the device's local calendar.

1. **Your Flying DNA** requires five filtered visits. Show a count below that minimum. Use the first matching rule below and show the supporting counts or share. Show the order as short numbered rules, highlight the first match and explain the repeat-visit fallback. These thresholds are design defaults, not stored preferences.
   - First Class Regular when at least half of visits were to First-only lounges.
   - Creature of Comfort when at least 60% went to one lounge.
   - Home Hub Loyalist when at least 60% were at HKG.
   - Global Nomad when at least five known airports were visited.
   - Lounge Explorer when distinct lounges equal at least half the visit count.
   - Otherwise Creature of Comfort, with repeat visits as the reason.
2. **Your year in perspective** shows visits, distinct lounge IDs, known airports and first-time collections. Compare absolute changes through the same calendar month and day a year earlier for the current year. Compare complete prior years and omit changes for All years. A new collection requires a selected visit on that lounge's earliest recorded date across the full history.
3. **Your travel habits** separates HKG, outports and unknown airports. Keep both donut rings circular at all screen widths. Count First, Business, mixed and unknown categories once per visit using lounge metadata. Never use ticket cabin. Show first-time collections divided by visits and visits per month with activity. Preserve monthly bars, filtered favourites and highlights.
4. **Your second home** shows the leading lounge, count, share and local skyline artwork. Flag joint leaders and break ties by stable ID. Keep expandable lounge and airport rankings. Lead with the airport code and add only the distinguishing short name and lounge category for preset lounges. Preserve custom lounge names.
5. **Lounge Cost Trend** shows the selected period's first and last eligible visit numbers within each cycle, using current recorded acquisition cost divided by cumulative cycle visits at those points. Label reconstructed averages explicitly. Do not combine cycles or currencies. Flag missing costs and pending conversions. Link to Lounge Cost and retain an explicit membership choice.
6. **Your next milestone** shows progress toward existing 5, 10, 25 or 50 visit badges, then five airports and the preset collection. Keep the other existing achievements in a disclosure. Apply the same filters to badges in the recap, including acquisition records for the spending badge.
7. **Lounge Wrapped** opens the annual local recap from an editorial card. Prompt for a year in All years. Keep financial sharing opt-in. Use the same original, locally drawn poster for preview and export. Pair a jade skyline and warm white surface with a fine champagne flight path. Use local sans-serif fonts, preferring PingFang TC for Traditional Chinese. Give the title, year, counts and featured lounge bold or semibold weight, with medium-weight captions. Avoid external branding assets. Show destination artwork where available and omit it along with the top lounge and awards when personal details are hidden.

With no applicable visits, show an empty state and omit ratios, profile and export. Verify collapsed and expanded layouts with synthetic data in both themes and languages.

## 11–14 Settings, architecture, compatibility and PWA
Appearance (system/light/dark), mode, memberships, collection, reporting currency, backup/restore, last successful export, optional reminder and app info. Preserve customisation. Replaceable branding, localisable copy and money, airline-independent data. Keep name, no cloud sync or third-party branding. Commercialisation, further branding changes, pricing, licensing and launch require separate approval.
Release blocker: preserve all keys, preferences, records and backups. Deterministic idempotent version migration with exportable local original, validation and recoverable failure. Validate legacy imports and preview replacement or merge. Require consent and round-trip fidelity. Same URL and origin. Offline launch after caching, offline CRUD, reliable persistence, atomic compatible shell updates, no interrupted forms or storage clearing. Responsive desktop/mobile and iPhone Home Screen. No required external calls.

## 15–17 Acceptance and release
Automate synthetic migration, import/export, invalid input, repeat migration, mode preservation and baseline checks. HKD 12000 / 28 gives 428.57, next 413.79, target 250 requires 48 (+20), forecast +18 gives 46 and 260.87. Cover zero, missing, invalid, FX, overlap and attribution. Check unique, closed, custom and unknown collections. Test 320/375/390/430, tablet and desktop for overflow, charts, touch, focus, dark contrast, safe areas, rapid entry, empty/edit/delete, PNG and motion. Exercise offline persistence, update and migration. Use WebKit or iPhone where available.
Codex commits implementation, docs, tests, fixtures, rendered previews where possible and PR with executed results, limitations and rollback. Draft if incomplete. Return URL and outstanding issues. Independent ChatGPT product/design/code QA then Kevin device UAT and explicit approval before merge, release or deployment.
