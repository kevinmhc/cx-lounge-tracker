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
    const d = Object.hasOwn(input, "data") ? input.data : input;
    requireValid(
      d &&
        typeof d === "object" &&
        !Array.isArray(d) &&
        !Object.hasOwn(d, "data"),
    );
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
        (s.nickname == null || typeof s.nickname === "string") &&
        (s.welcome == null || typeof s.welcome === "boolean") &&
        (s.daily == null || typeof s.daily === "boolean") &&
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
    requireValid(!s.primary || out.cycles.some((c) => c.id === s.primary));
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
  // Fields are scalar in the current schema. Compare values independently of JSON key order.
  const groups = ["cycles", "customLounges", "visits", "spends"];
  function planMerge(local, incoming) {
    const additions = {},
      conflicts = [],
      counts = {};
    for (const group of groups) {
      const existing = new Map(local[group].map((row) => [row.id, row]));
      additions[group] = [];
      const tally = (counts[group] = { added: 0, identical: 0, conflicts: 0 });
      for (const row of incoming[group]) {
        const original = existing.get(row.id);
        if (!original) {
          additions[group].push(row);
          tally.added++;
          continue;
        }
        const fields = [
          ...new Set([...Object.keys(original), ...Object.keys(row)]),
        ].filter((k) => original[k] !== row[k]);
        if (fields.length) {
          tally.conflicts++;
          conflicts.push({ group, original, incoming: row, fields });
        } else tally.identical++;
      }
    }
    const favorites = [...new Set([...local.favorites, ...incoming.favorites])];
    return { counts, conflicts, additions, favorites };
  }
  function merge(local, incoming, choices, preset = []) {
    const plan = planMerge(local, incoming);
    requireValid(choices.length === plan.conflicts.length);
    const result = { ...local, favorites: plan.favorites };
    const replacements = new Map();
    plan.conflicts.forEach(({ group, incoming }, i) => {
      requireValid(["local", "incoming"].includes(choices[i]));
      if (choices[i] === "incoming")
        replacements.set(group + ":" + incoming.id, incoming);
    });
    for (const group of groups) {
      result[group] = local[group]
        .map((row) => replacements.get(group + ":" + row.id) ?? row)
        .concat(plan.additions[group]);
    }
    // A chosen cycle may no longer cover a visit from the other file.
    return migrate(result, {}, preset);
  }
  function assignCosts(d, ids, target) {
    const selected = new Set(ids);
    requireValid(
      selected.size > 0 &&
        selected.size === ids.length &&
        d.cycles.some((c) => c.id === target),
    );
    const spends = d.spends.map((row) => {
      if (!selected.delete(row.id)) return row;
      requireValid(!row.cycle);
      return { ...row, cycle: target };
    });
    requireValid(!selected.size);
    return migrate({ ...d, spends });
  }
  // Require a separate explicit destination for each type of linked data.
  // Empty string means clear the association. Undefined never clears anything.
  function removeCycle(d, source, targets) {
    const cycles = d.cycles.filter((c) => c.id !== source);
    requireValid(cycles.length === d.cycles.length - 1);
    function destination(key) {
      const target = targets[key];
      requireValid(target === "" || cycles.some((c) => c.id === target));
      return target;
    }
    const result = { ...d, cycles, settings: { ...d.settings } };
    for (const group of ["visits", "spends"]) {
      result[group] = d[group].map((row) =>
        row.cycle !== source ? row : { ...row, cycle: destination(group) },
      );
    }
    if (d.settings.primary === source)
      result.settings.primary = destination("primary");
    return migrate(result);
  }
  function localDate() {
    const d = new Date();
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0"),
    ].join("-");
  }
  function actual(visits, today = localDate()) {
    return visits.filter((v) => v.date <= today);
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
  function summary(d, c, extra = 0, today = localDate()) {
    const within = actual(d.visits, today).filter((v) => covers(c, v));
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
  // Calendar dates in UTC avoid daylight-saving offsets. Today counts as elapsed.
  function pace(c, result, today = localDate()) {
    const day = 86400000;
    const duration = (Date.parse(c.end)-Date.parse(c.start))/day+1;
    const elapsed = Math.max(0, Math.min(duration, (Date.parse(today)-Date.parse(c.start))/day+1));
    const n = result.eligible.length;
    const remaining = duration-elapsed;
    const monthly = elapsed ? n * 365.2425 / (12*elapsed) : null;
    // A single visit early in a cycle is too little evidence to extrapolate.
    const ready = elapsed >= 14 && n >= 2 && remaining > 0;
    const projected = ready ? Math.floor(n * duration / elapsed) : null;
    const average = projected && result.cost != null ? result.cost/projected : null;
    const wait = ready && result.needed > 0 ? Math.ceil(result.needed*elapsed/n) : null;
    const eta = wait && wait <= remaining ? new Date(Date.parse(today)+wait*day).toISOString().slice(0,10) : null;
    return {duration, elapsed, remaining, monthly, projected, average, eta,
      unique:new Set(result.eligible.map(v=>v.loungeId)).size};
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
    groups,
    planMerge,
    merge,
    assignCosts,
    removeCycle,
    localDate,
    actual,
    membershipMethods,
    migrate,
    calculate,
    summary,
    pace,
    collection,
    methods,
    covers,
  };
})();
if (typeof module !== "undefined") module.exports = Tracker;
