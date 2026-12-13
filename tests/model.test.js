const test = require("node:test"),
  assert = require("node:assert/strict");
const { migrate, summary, calculate, collection } = require("../model");
const fixture = require("./legacy.json");
const cycle = {
  id: "A",
  program: "Test",
  tier: "Sample",
  start: "2025-02-01",
  end: "2026-01-31",
  currency: "HKD",
};
test("legacy wrapper and raw preserve data, repeat migration and round trip", () => {
  const d = migrate(fixture);
  assert.deepEqual(d, migrate(fixture.data));
  assert.deepEqual(d, migrate(d));
  assert.deepEqual(
    d,
    migrate(JSON.parse(JSON.stringify({ app: fixture.app, data: d }))),
  );
  for (const k of ["visits", "spends", "customLounges"])
    assert.deepEqual(d[k], fixture.data[k]);
  assert.equal(d.settings.targetSpend, 321);
  assert.equal(d.settings.currentTier, "Gold");
  assert.deepEqual(d.cycles, []);
});
test("invalid imports rejected without mutating input", () => {
  const d = migrate(fixture),
    before = JSON.stringify(d);
  for (const patch of [
    { visits: [{}] },
    { visits: [...d.visits, ...d.visits] },
    { version: 3 },
    { spends: [{ ...d.spends[0], amount: -1 }] },
    { settings: { currency: "HKD", backup: 42 } },
    { cycles: [{ ...cycle, target: 0 }] },
  ])
    assert.throws(() => migrate({ ...d, ...patch }));
  assert.equal(JSON.stringify(d), before);
});
test("specified average, target, forecast", () => {
  const r = calculate(12000, 28, 250, 18);
  assert.deepEqual(
    [
      r.average.toFixed(2),
      r.next.toFixed(2),
      r.required,
      r.needed,
      r.total,
      r.forecast.toFixed(2),
    ],
    ["428.57", "413.79", 48, 20, 46, "260.87"],
  );
});
test("missing, free, zero visits, invalid inputs", () => {
  assert.equal(calculate(null, 1).average, null);
  assert.equal(calculate(0, 1).average, 0);
  assert.equal(calculate(1, 0).average, null);
  for (const args of [
    [-1, 1],
    [1, 1, 0],
    [1, 1, -2],
    [1, -1],
    [Infinity, 0],
  ])
    assert.throws(() => calculate(...args));
});
test("overlap review, unknown, attribution, guests and mode preservation", () => {
  const d = structuredClone(migrate(fixture)),
    c = cycle;
  d.cycles = [c];
  assert.equal(summary(d, c).eligible.length, 1);
  d.settings.advanced = true;
  assert.equal(summary(d, c).eligible.length, 0);
  assert.deepEqual(d.visits, fixture.data.visits);
  d.settings.advanced = false;
  const b = { ...c, id: "B" };
  d.cycles.push(b);
  assert.equal(summary(d, c).review.length, 1);
  assert.equal(summary(d, c).eligible.length, 0);
  Object.assign(d.visits[0], {
    cycle: "A",
    method: "Airline membership",
    guests: 2,
  });
  d.settings.advanced = true;
  assert.equal(summary(d, b).eligible.length, 0);
  assert.equal(summary(d, c).eligible.length, 1);
  assert.equal(summary(d, c).guests, 0);
  d.visits[0].confirmed = true;
  assert.equal(summary(d, c).guests, 2);
  d.visits[0].method = "Cabin entitlement";
  assert.equal(summary(d, c).eligible.length, 0);
});
test("unassigned and foreign costs require explicit equivalent", () => {
  const d = structuredClone(migrate(fixture));
  assert.equal(summary(d, cycle).cost, null);
  Object.assign(d.spends[0], { cycle: "A", currency: "USD" });
  assert.equal(summary(d, cycle).pending, 1);
  assert.equal(summary(d, cycle).cost, null);
  Object.assign(d.spends[0], { unit: "HKD", equivalent: 100 });
  assert.equal(summary(d, cycle).cost, 100);
});
test("preset coverage excludes custom, closed, future and unknown", () => {
  require("../lounges");
  const visits = [
    "hkg-wing-first",
    "hkg-wing-first",
    "hkg-wing-business",
    "jfk-t6",
    "personal",
    "unknown",
  ].map((loungeId) => ({ loungeId }));
  assert.deepEqual(collection(visits, global.CX_PRESET_LOUNGES), {
    total: 18,
    count: 2,
    lifetime: 5,
  });
});
