const test = require("node:test");
const assert = require("node:assert/strict");
const T = require("../model");
const cycle = {
  id: "A",
  program: "Test",
  tier: "Synthetic",
  currency: "HKD",
  start: "2025-01-01",
  end: "2026-12-31",
};
function data() {
  const d = T.migrate(structuredClone(require("./legacy.json")));
  d.cycles = [cycle, { ...cycle, id: "B", currency: "USD" }];
  d.visits[0].cycle = "A";
  d.spends[0].cycle = "A";
  d.settings.primary = "A";
  return d;
}
test("QA-001 malformed envelopes, versions and dangling defaults fail closed", () => {
  const d = data();
  for (const item of [
    null,
    {},
    { ...d, data: null },
    { ...d, version: 99 },
    { ...d, settings: { ...d.settings, primary: "absent" } },
    { ...d, visits: [{ ...d.visits[0], date: "2025-02-29" }] },
  ])
    assert.throws(() => T.migrate(item));
});
test("QA-002 merge compares stable IDs per group, not order, text or dates", () => {
  const a = data(),
    b = data();
  b.visits[0] = Object.fromEntries(Object.entries(b.visits[0]).reverse());
  b.visits.push({ ...b.visits[0], id: "s1" });
  b.settings.lang = "zh-Hant";
  b.favorites = ["personal"];
  const plan = T.planMerge(a, b);
  assert.deepEqual(plan.counts.visits, {
    added: 1,
    identical: 1,
    conflicts: 0,
  });
  const merged = T.merge(a, b, []);
  assert.deepEqual(merged.settings, a.settings);
  assert.deepEqual(merged.favorites, ["personal"]);
  assert.equal(merged.visits.length, 2);
  assert.deepEqual(merged, T.merge(merged, b, []));
  assert.equal(a.visits.length, 1);
});
test("QA-002 all conflicts require explicit choices and joint validation", () => {
  const a = data(),
    b = data(),
    before = structuredClone(a);
  b.cycles[0] = { ...cycle, start: "2026-01-01" };
  b.visits[0].date = "2026-06-01";
  b.spends[0].amount = 20;
  b.customLounges[0].name = "Changed";
  T.migrate(b);
  assert.equal(T.planMerge(a, b).conflicts.length, 4);
  for (const choices of [
    [],
    ["local", "local", "", "local"],
    ["incoming", "local", "local", "local"],
  ])
    assert.throws(() => T.merge(a, b, choices));
  const d = T.merge(a, b, ["local", "incoming", "local", "incoming"]);
  assert.equal(d.spends[0].amount, 20);
  assert.equal(d.customLounges[0].name, "Changed");
  assert.deepEqual(d.cycles, a.cycles);
  assert.deepEqual(a, before);
});
test("QA-003 removal rejects missing choices, invalid destinations and uncovered visits", () => {
  const d = data();
  for (const targets of [
    {},
    { visits: "B", spends: "B" },
    { visits: "A", spends: "", primary: "" },
    { visits: "", spends: "missing", primary: "" },
  ])
    assert.throws(() => T.removeCycle(d, "A", targets));
  d.cycles[1].start = "2026-01-01";
  assert.throws(() =>
    T.removeCycle(d, "A", { visits: "B", spends: "", primary: "" }),
  );
  assert.equal(d.cycles.length, 2);
});
test("QA-003 clear or transfer preserves records, respects FX and updates defaults", () => {
  const d = data();
  Object.assign(d.spends[0], { currency: "EUR", equivalent: 50, unit: "HKD" });
  const next = T.removeCycle(d, "A", {
    visits: "B",
    spends: "B",
    primary: "B",
  });
  assert.equal(next.settings.primary, "B");
  assert.equal(next.visits[0].cycle, "B");
  assert.equal(next.spends[0].equivalent, 50);
  assert.equal(T.summary(next, next.cycles[0]).pending, 1);
  const last = T.removeCycle(next, "B", {
    visits: "",
    spends: "",
    primary: "",
  });
  assert.equal(last.settings.primary, "");
  assert.equal(last.visits[0].id, "v1");
  assert.equal(last.spends[0].amount, 12000);
  assert.equal(last.spends[0].cycle, "");
  assert.equal(d.settings.primary, "A");
});
test("QA-004 batch assignment is explicit, atomic and limited to unassigned costs", () => {
  const d = data();
  d.spends.push({ ...d.spends[0], cycle: "", id: "old" });
  for (const ids of [[], ["old", "old"], ["old", "missing"], ["old", "s1"]])
    assert.throws(() => T.assignCosts(d, ids, "A"));
  assert.throws(() => T.assignCosts(d, ["old"], "missing"));
  const next = T.assignCosts(d, ["old"], "B");
  assert.equal(next.spends[0].cycle, "A");
  assert.equal(next.spends[1].cycle, "B");
  assert.equal(d.spends[1].cycle, "");
  assert.equal(next.spends[1].date, "2024-12-01");
});
test("QA-005 local cutoff applies to both modes, confirmed guests, overlaps and forecast", () => {
  const d = data();
  Object.assign(d.visits[0], {
    method: "Airline membership",
    confirmed: true,
    guests: 1,
  });
  d.visits.push(
    { ...d.visits[0], id: "tomorrow", date: "2025-03-02", guests: 3 },
    { ...d.visits[0], id: "overlap", date: "2025-03-02", cycle: "" },
  );
  for (const advanced of [false, true]) {
    d.settings.advanced = advanced;
    const r = T.summary(d, cycle, 1, "2025-03-01");
    assert.deepEqual(
      [r.eligible.length, r.guests, r.review.length, r.average, r.forecast],
      [1, 1, 0, 12000, 6000],
    );
    const tomorrow = T.summary(d, cycle, 0, "2025-03-02");
    assert.deepEqual(
      [
        tomorrow.eligible.length,
        tomorrow.guests,
        tomorrow.review.length,
        tomorrow.average,
      ],
      [2, 4, 1, 6000],
    );
    assert.equal(T.summary(d, cycle, 0, "2025-02-28").average, null);
  }
  assert.equal(T.migrate(d).visits.length, 3);
});
