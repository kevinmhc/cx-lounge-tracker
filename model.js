"use strict";
const Tracker = (() => {
  const methods = [
    "Unknown",
    "Airline membership",
    "Cabin entitlement",
    "Credit card",
    "Lounge membership programme",
    "Paid access",
    "Guest invitation",
    "Other",
  ];
  const membershipMethods = [methods[1], methods[3], methods[4]];
  function requireValid(ok) {
    if (!ok) throw Error("Invalid record");
  }
  const money = (x) => Number.isFinite(x) && x >= 0;
  const date = (x) =>
    typeof x === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(x) &&
    Number.isFinite(Date.parse(x)) &&
    new Date(x).toISOString().startsWith(x);
  const id = (x) =>
    typeof x === "string" && /^[\w.-]+$/.test(x) && !(x in Object.prototype);
  const currency = (x) => typeof x === "string" && /^[A-Z]{3}$/.test(x);
  function migrate(input, defaults = {}, preset = []) {
    requireValid(input && (!input.app || input.app === "cx-lounge-tracker"));
    const d = input.data ?? input;
    requireValid(
      [1, 2].includes(d.version) &&
        d.settings &&
        typeof d.settings === "object" &&
        !Array.isArray(d.settings),
    );
    const s = { ...defaults, ...d.settings };
    if (!s.currentTier && s.targetTier && d.version === 1)
      s.currentTier = s.targetTier;
    requireValid(
      (s.backup == null ||
        (typeof s.backup === "string" &&
          Number.isFinite(Date.parse(s.backup)))) &&
        (s.advanced == null || typeof s.advanced === "boolean") &&
        (!s.method || methods.includes(s.method)) &&
        Object.values(s).every(
          (x) =>
            x == null || ["string", "boolean", "number"].includes(typeof x),
        ),
    );
    for (const key of [
      "network",
      "lang",
      "theme",
      "method",
      "primary",
      "view",
      "reminder",
      "currentTier",
      "targetTier",
    ])
      requireValid(s[key] == null || typeof s[key] === "string");
    const out = { ...d, settings: s, version: 2 };
    if (d.version === 1) Object.assign(out, { cycles: [], favorites: [] });
    for (const key of ["cycles", "visits", "spends", "customLounges"]) {
      const rows = out[key];
      requireValid(
        Array.isArray(rows) &&
          new Set(rows.map((r) => r.id)).size === rows.length,
      );
      for (const r of rows) {
        requireValid(id(r.id));
        for (const [k, v] of Object.entries(r))
          if (
            ![
              "amount",
              "target",
              "equivalent",
              "increment",
              "guests",
              "custom",
              "confirmed",
              "food",
              "ambience",
              "shower",
              "overall",
            ].includes(k)
          )
            requireValid(typeof v === "string");
      }
    }
    requireValid(
      Array.isArray(out.favorites) &&
        out.favorites.every(id) &&
        currency(s.currency) &&
        (s.targetSpend == null || money(s.targetSpend)),
    );
    for (const c of out.cycles)
      requireValid(
        c.program &&
          c.tier &&
          date(c.start) &&
          date(c.end) &&
          c.start <= c.end &&
          currency(c.currency) &&
          (c.target == null || (money(c.target) && c.target > 0)) &&
          (c.increment == null || money(c.increment)) &&
          (!c.from || date(c.from)) &&
          (!c.to || date(c.to)) &&
          (!c.from || !c.to || c.from <= c.to),
      );
    for (const r of [...out.visits, ...out.spends])
      requireValid(
        date(r.date) && (!r.cycle || out.cycles.some((c) => c.id === r.cycle)),
      );
    for (const v of out.visits) {
      requireValid(
        id(v.loungeId) &&
          (!v.cycle ||
            out.cycles.some((c) => c.id === v.cycle && covers(c, v))) &&
          (!v.method || methods.includes(v.method)) &&
          (v.guests == null ||
            (Number.isSafeInteger(v.guests) && v.guests >= 0)) &&
          (v.confirmed == null || typeof v.confirmed === "boolean"),
      );
      for (const k of ["food", "ambience", "shower", "overall"])
        requireValid(
          v[k] == null || (Number.isInteger(v[k]) && v[k] >= 1 && v[k] <= 5),
        );
    }
    for (const r of out.spends)
      requireValid(
        currency(r.currency) &&
          money(r.amount) &&
          (r.equivalent == null || (money(r.equivalent) && currency(r.unit))),
      );
    for (const l of out.customLounges)
      requireValid(l.name && l.airport && !preset.some((p) => p.id === l.id));
    return out;
  }
  function calculate(cost, n, target, extra = 0) {
    requireValid(
      (cost == null || money(cost)) &&
        (target == null || (money(target) && target > 0)) &&
        [n, extra].every((x) => Number.isSafeInteger(x) && x >= 0),
    );
    const avg = (count) => (count && cost != null ? cost / count : null);
    const required =
      cost != null && target != null ? Math.ceil(cost / target) : null;
    return {
      average: avg(n),
      next: avg(n + 1),
      required,
      needed: required == null ? null : Math.max(0, required - n),
      total: n + extra,
      forecast: avg(n + extra),
    };
  }
  const covers = (c, v) => c.start <= v.date && v.date <= c.end;
  function summary(d, c, extra = 0) {
    const within = d.visits.filter((v) => covers(c, v));
    const review = within.filter(
      (v) => !v.cycle && d.cycles.filter((x) => covers(x, v)).length > 1,
    );
    const all = within.filter((v) =>
      v.cycle ? v.cycle === c.id : !review.includes(v),
    );
    const attributed = all.filter(
      (v) => v.cycle === c.id && membershipMethods.includes(v.method),
    );
    const eligible = d.settings.advanced ? attributed : all;
    const guests = attributed.reduce(
      (n, v) => n + (v.confirmed ? v.guests || 0 : 0),
      0,
    );
    const rows = d.spends.filter((s) => s.cycle === c.id);
    const values = rows.map((r) =>
      r.currency === c.currency
        ? r.amount
        : r.unit === c.currency
          ? r.equivalent
          : null,
    );
    const pending = values.filter((x) => x == null).length;
    const cost =
      pending || !rows.length ? null : values.reduce((a, b) => a + b, 0);
    return {
      all,
      review,
      attributed,
      eligible,
      guests,
      cost,
      pending,
      ...calculate(cost, eligible.length, c.target, extra),
    };
  }
  function collection(visits, list) {
    const seen = new Set(visits.map((v) => v.loungeId)),
      active = list.filter((l) => l.status === "open");
    return {
      lifetime: seen.size,
      total: active.length,
      count: active.filter((l) => seen.has(l.id)).length,
    };
  }
  return {
    membershipMethods,
    migrate,
    calculate,
    summary,
    collection,
    methods,
    covers,
  };
})();
if (typeof module !== "undefined") module.exports = Tracker;
