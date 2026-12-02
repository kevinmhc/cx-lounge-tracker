/* CX Lounge Tracker — all user data stays in localStorage. */
(function () {
  "use strict";

  var STORAGE_KEY = "cx-lounge-tracker-v1";
  var APP_ID = "cx-lounge-tracker";
  var CURRENCIES = ["HKD", "USD", "JPY", "CNY", "GBP", "EUR", "CAD", "SGD", "THB", "TWD", "AUD"];
  var TIERS = ["Green", "Silver", "Gold", "Diamond"];
  var CABINS = ["First", "Business", "Premium Economy", "Economy", "Transit", "Other"];

  var I18N = {
    en: {
      "app.name": "CX Lounge Tracker",
      "header.eyebrow": "Cathay Pacific",
      "tab.visits": "Visits",
      "tab.cost": "Status cost",
      "tab.stats": "Stats",
      "tab.settings": "Settings",
      "visits.title": "Visits",
      "visits.empty.title": "No visits yet",
      "visits.empty.body": "Log a Cathay lounge visit and start your collection.",
      "visits.empty.cta": "Log a visit",
      "visits.add": "Log visit",
      "visits.edit": "Edit visit",
      "visits.lounge": "Lounge",
      "visits.pickLounge": "Choose a lounge",
      "visits.date": "Date",
      "visits.flight": "Flight no.",
      "visits.cabin": "Cabin / purpose",
      "visits.notes": "Notes",
      "visits.delete": "Delete visit",
      "visits.saved": "Visit saved",
      "visits.deleted": "Visit deleted",
      "visits.search": "Search lounges or airports",
      "visits.custom": "Add a custom lounge",
      "visits.showMonth": "Show whole month",
      "visits.emptyDay.title": "No visits on this day",
      "visits.emptyDay.body": "Log a visit, or view the whole month.",
      "visits.emptyMonth.title": "No visits this month",
      "visits.emptyMonth.body": "Swipe the calendar for another month, or log a visit.",
      "visits.emptyToday.title": "No visits today",
      "visits.emptyToday.body": "Log a visit, or view the whole month.",
      "visits.calPrev": "Previous month",
      "visits.calNext": "Next month",
      "visits.jumpToday": "Jump to today",
      "visits.deletedUndo": "Deleted",
      "cost.title": "Status cost",
      "cost.empty.title": "No spend logged",
      "cost.empty.body": "Track what you spend to run or keep Cathay status. This is your cost, not official status points.",
      "cost.empty.cta": "Add spend",
      "cost.add": "Add spend",
      "cost.edit": "Edit spend",
      "cost.total": "Status-run total",
      "cost.allTime": "All time",
      "cost.desc": "Description",
      "cost.amount": "Amount",
      "cost.currency": "Currency",
      "cost.target": "Target · {year}",
      "cost.noTarget": "Set a target spend in Settings if you want a progress bar.",
      "cost.over": "Past your target — nicely done.",
      "cost.delete": "Delete entry",
      "cost.saved": "Spend saved",
      "cost.deleted": "Entry deleted",
      "cost.descPh": "e.g. CX580 HKG–NRT",
      "stats.title": "Stats",
      "stats.empty": "Log a visit to unlock your stats.",
      "stats.visits": "Total visits",
      "stats.unique": "Lounges visited",
      "stats.collection": "Collection",
      "stats.ofPresets": "{n} of {total} Cathay lounges",
      "stats.avg": "Cost per visit",
      "stats.avgHint": "{currency} status spend ÷ visits",
      "stats.avgEmpty": "Add status spend to see this.",
      "stats.avgMixed": "Average uses {currency} entries only. Also logged: {other}.",
      "stats.mostLounge": "Most visited lounge",
      "stats.mostAirport": "Most visited airport",
      "stats.rankingLounges": "Lounge ranking",
      "stats.rankingAirports": "Airport ranking",
      "stats.byMonth": "Visits by month",
      "stats.first": "First visit",
      "stats.last": "Latest visit",
      "stats.streak": "Longest monthly streak",
      "stats.streakVal": "{n} months",
      "stats.busiest": "Busiest month",
      "stats.noRank": "—",
      "stats.badges": "Badges",
      "stats.allYears": "All years",
      "settings.title": "Settings",
      "settings.language": "Language",
      "settings.lang.en": "English",
      "settings.lang.zh": "繁體中文",
      "settings.currency": "Display currency",
      "settings.tier": "Current tier",
      "settings.none": "None",
      "settings.spendGoal": "Spend target",
      "settings.targetYear": "Target year",
      "settings.targetSpend": "Target spend",
      "settings.targetSpendHint": "Optional. Same currency as display currency.",
      "settings.custom": "Custom lounges",
      "settings.customEmpty": "None yet. Useful for a closed or one-off lounge.",
      "settings.data": "Data",
      "settings.export": "Export JSON backup",
      "settings.import": "Import JSON backup",
      "settings.clear": "Clear all data",
      "settings.about": "About",
      "settings.aboutBody": "This page logs Cathay Pacific–operated lounges only. All of your visits, spend and notes stay in this browser (localStorage). Nothing is uploaded. Export a JSON backup if you switch phones. No passport, membership or card details are stored in the app itself.",
      "settings.presetCount": "{n} official Cathay lounges are preset, including temporarily closed ones and the new JFK Terminal 6 lounge (opening soon as of 1 Dec 2026).",
      "settings.exported": "Backup downloaded",
      "settings.imported": "Backup restored",
      "settings.importBad": "That file doesn’t look like a tracker backup.",
      "settings.cleared": "All data cleared",
      "settings.clearConfirm": "Delete all visits, spend and custom lounges on this device? This cannot be undone unless you have a backup.",
      "settings.importConfirm": "Replace all data on this device with the backup?",
      "settings.deleteCustom": "Remove this custom lounge? Visits logged against it will be kept, but the lounge name may show as unknown if you delete it.",
      "common.cancel": "Cancel",
      "common.save": "Save",
      "common.delete": "Delete",
      "common.undo": "Undo",
      "common.required": "Choose a lounge and date first.",
      "common.amountRequired": "Enter a description and a valid amount.",
      "class.First": "First",
      "class.Business": "Business",
      "class.First & Business": "First & Business",
      "cabin.First": "First",
      "cabin.Business": "Business",
      "cabin.Premium Economy": "Premium Economy",
      "cabin.Economy": "Economy (status)",
      "cabin.Transit": "Transit",
      "cabin.Other": "Other",
      "status.closed": "Temporarily closed",
      "status.opening-soon": "Opening soon",
      "badge.firstSip": "First visit",
      "badge.regular5": "Regular · 5 visits",
      "badge.regular10": "Frequent · 10 visits",
      "badge.regular25": "Devotee · 25 visits",
      "badge.regular50": "Lounge fixture · 50",
      "badge.hkgAll": "Hong Kong complete",
      "badge.hkgOpen": "All open HKG lounges",
      "badge.outport": "First outport",
      "badge.network": "Network explorer · 5 airports",
      "badge.collector": "Full collection",
      "badge.jfk": "JFK inaugural",
      "badge.runner": "Status runner",
      "plus": "Add",
      "name.label": "Name",
      "airport.label": "Airport code",
      "city.label": "City",
      "terminal.label": "Terminal",
      "class.label": "Class",
      "entries": "Entries",
      "noMatch": "No matching lounges",
      "deleteLounge": "Delete lounge",
      "nameRequired": "Please enter a name."
    },
    "zh-Hant": {}
  };
  I18N["zh-Hant"] = {
    "app.name": "國泰貴賓室記錄",
    "header.eyebrow": "國泰航空",
    "tab.visits": "到訪",
    "tab.cost": "會籍花費",
    "tab.stats": "統計",
    "tab.settings": "設定",
    "visits.title": "到訪記錄",
    "visits.empty.title": "尚未有到訪記錄",
    "visits.empty.body": "先記一筆國泰貴賓室到訪，開始你的收集。",
    "visits.empty.cta": "記錄到訪",
    "visits.add": "記錄到訪",
    "visits.edit": "編輯到訪",
    "visits.lounge": "貴賓室",
    "visits.pickLounge": "選擇貴賓室",
    "visits.date": "日期",
    "visits.flight": "航班編號",
    "visits.cabin": "客艙／用途",
    "visits.notes": "備註",
    "visits.delete": "刪除此記錄",
    "visits.saved": "已儲存到訪",
    "visits.deleted": "已刪除到訪",
    "visits.search": "搜尋貴賓室或機場",
    "visits.custom": "新增自訂貴賓室",
    "visits.showMonth": "顯示整個月份",
    "visits.emptyDay.title": "這天沒有到訪記錄",
    "visits.emptyDay.body": "可以記錄一筆到訪，或查看整個月份。",
    "visits.emptyMonth.title": "這個月沒有到訪記錄",
    "visits.emptyMonth.body": "可滑動月曆查看其他月份，或記錄一筆到訪。",
    "visits.emptyToday.title": "今天尚未有到訪",
    "visits.emptyToday.body": "可以記錄今天的到訪，或查看整個月份。",
    "visits.calPrev": "上個月",
    "visits.calNext": "下個月",
    "visits.jumpToday": "跳到今天",
    "visits.deletedUndo": "已刪除",
    "cost.title": "會籍花費",
    "cost.empty.title": "尚未有花費記錄",
    "cost.empty.body": "記下你為了跑或保持國泰會籍而花的錢。此處是你的成本，不是官方積分。",
    "cost.empty.cta": "新增花費",
    "cost.add": "新增花費",
    "cost.edit": "編輯花費",
    "cost.total": "會籍花費總額",
    "cost.allTime": "全部時間",
    "cost.desc": "說明",
    "cost.amount": "金額",
    "cost.currency": "貨幣",
    "cost.target": "目標 · {year}",
    "cost.noTarget": "可在設定中填寫目標金額，以顯示進度。",
    "cost.over": "已超過目標，做得好。",
    "cost.delete": "刪除此記錄",
    "cost.saved": "已儲存花費",
    "cost.deleted": "已刪除記錄",
    "cost.descPh": "例如 CX580 HKG–NRT",
    "stats.title": "趣味統計",
    "stats.empty": "先記一筆到訪，再開統計。",
    "stats.visits": "總到訪次數",
    "stats.unique": "到過的貴賓室",
    "stats.collection": "收集進度",
    "stats.ofPresets": "已到 {n} / {total} 間國泰貴賓室",
    "stats.avg": "平均每次花費",
    "stats.avgHint": "{currency} 會籍花費 ÷ 到訪次數",
    "stats.avgEmpty": "加入會籍花費後即可計算。",
    "stats.avgMixed": "平均值只計算 {currency} 記錄。其他貨幣：{other}。",
    "stats.mostLounge": "最常去的貴賓室",
    "stats.mostAirport": "最常去的機場",
    "stats.rankingLounges": "貴賓室排行",
    "stats.rankingAirports": "機場排行",
    "stats.byMonth": "按月到訪",
    "stats.first": "首次到訪",
    "stats.last": "最近到訪",
    "stats.streak": "最長連續月份",
    "stats.streakVal": "{n} 個月",
    "stats.busiest": "最繁忙月份",
    "stats.noRank": "—",
    "stats.badges": "徽章",
    "stats.allYears": "所有年份",
    "settings.title": "設定",
    "settings.language": "語言",
    "settings.lang.en": "English",
    "settings.lang.zh": "繁體中文",
    "settings.currency": "顯示貨幣",
    "settings.tier": "現時會籍級別",
    "settings.none": "未設定",
    "settings.spendGoal": "花費目標",
    "settings.targetYear": "目標年份",
    "settings.targetSpend": "目標金額",
    "settings.targetSpendHint": "可選。以顯示貨幣計算。",
    "settings.custom": "自訂貴賓室",
    "settings.customEmpty": "尚未新增。可用於已關閉或非預設的貴賓室。",
    "settings.data": "資料",
    "settings.export": "匯出 JSON 備份",
    "settings.import": "匯入 JSON 備份",
    "settings.clear": "清除所有資料",
    "settings.about": "關於",
    "settings.aboutBody": "本頁只預設國泰自行營運的貴賓室。你的到訪、花費及備註只儲存在這個瀏覽器（localStorage），不會上傳。換機前請匯出 JSON 備份。應用本身不會要求或儲存護照、會籍或信用卡資料。",
    "settings.presetCount": "已預設 {n} 間官方國泰貴賓室，包括暫時關閉的，以及尚未開幕的紐約 JFK 6 號航廈貴賓室（截至 2026 年 12 月 1 日官方仍寫即將開放）。",
    "settings.exported": "已下載備份",
    "settings.imported": "已還原備份",
    "settings.importBad": "這個檔案不像本應用的備份。",
    "settings.cleared": "已清除所有資料",
    "settings.clearConfirm": "刪除此裝置上所有到訪、花費及自訂貴賓室？若沒有備份，將無法還原。",
    "settings.importConfirm": "要用備份取代此裝置上的所有資料嗎？",
    "settings.deleteCustom": "移除這個自訂貴賓室？已記下的到訪會保留，但刪除後名稱可能顯示為未知。",
    "common.cancel": "取消",
    "common.save": "儲存",
    "common.delete": "刪除",
    "common.undo": "復原",
    "common.required": "請先選擇貴賓室和日期。",
    "common.amountRequired": "請填寫說明及有效金額。",
    "class.First": "頭等",
    "class.Business": "商務",
    "class.First & Business": "頭等及商務",
    "cabin.First": "頭等",
    "cabin.Business": "商務",
    "cabin.Premium Economy": "特選經濟",
    "cabin.Economy": "經濟（會籍）",
    "cabin.Transit": "過境",
    "cabin.Other": "其他",
    "status.closed": "暫時關閉",
    "status.opening-soon": "即將開放",
    "badge.firstSip": "初訪",
    "badge.regular5": "常客 · 5 次",
    "badge.regular10": "熟客 · 10 次",
    "badge.regular25": "忠實 · 25 次",
    "badge.regular50": "貴賓室常駐 · 50",
    "badge.hkgAll": "香港全制霸",
    "badge.hkgOpen": "香港現開全到齊",
    "badge.outport": "首間外站",
    "badge.network": "網絡探險家 · 5 個機場",
    "badge.collector": "全集達成",
    "badge.jfk": "JFK 首訪",
    "badge.runner": "會籍跑手",
    "plus": "新增",
    "name.label": "名稱",
    "airport.label": "機場代碼",
    "city.label": "城市",
    "terminal.label": "航廈",
    "class.label": "等級",
    "entries": "記錄",
    "noMatch": "沒有符合的貴賓室",
    "deleteLounge": "刪除貴賓室",
    "nameRequired": "請填寫名稱。"
  };

  var state = null;
  var currentTab = "visits";
  var sheetStack = [];
  var calCursor = "";
  var selectedYmd = "";
  var swipeOpen = null;
  var undoTimer = 0;
  var suppressClick = false;

  function lang() {
    return (state && state.settings && state.settings.lang) === "zh-Hant" ? "zh-Hant" : "en";
  }
  function t(key, vars) {
    var table = I18N[lang()] || I18N.en;
    var s = table[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]);
      });
    }
    return s;
  }
  function isZh() { return lang() === "zh-Hant"; }
  function preferLang() {
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      if (/^zh\b/i.test(langs[i] || "")) return "zh-Hant";
    }
    return "en";
  }
  function defaultState() {
    return {
      version: 1,
      visits: [],
      spends: [],
      customLounges: [],
      settings: {
        currency: "HKD",
        currentTier: "",
        targetYear: new Date().getFullYear(),
        targetSpend: null,
        lang: preferLang()
      }
    };
  }
  function load() {
    var raw;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (err) { raw = null; }
    var data = defaultState();
    var persist = false;
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        data = migrate(parsed);
        var prev = (parsed && parsed.settings) || {};
        if (prev.targetTier && !prev.currentTier) persist = true;
      } catch (err) { data = defaultState(); }
    }
    state = data;
    if (persist) save();
    return state;
  }
  function migrate(parsed) {
    var base = defaultState();
    if (!parsed || typeof parsed !== "object") return base;
    base.visits = Array.isArray(parsed.visits) ? parsed.visits.map(normalizeVisit).filter(Boolean) : [];
    base.spends = Array.isArray(parsed.spends) ? parsed.spends.map(normalizeSpend).filter(Boolean) : [];
    base.customLounges = Array.isArray(parsed.customLounges) ? parsed.customLounges.map(normalizeCustom).filter(Boolean) : [];
    var s = parsed.settings || {};
    base.settings.currency = CURRENCIES.indexOf(s.currency) >= 0 ? s.currency : "HKD";
    var incomingTier = s.currentTier;
    if (incomingTier == null || incomingTier === "") incomingTier = s.targetTier;
    base.settings.currentTier = TIERS.indexOf(incomingTier) >= 0 ? incomingTier : "";
    var y = parseInt(s.targetYear, 10);
    base.settings.targetYear = y >= 2000 && y <= 2100 ? y : new Date().getFullYear();
    var ts = s.targetSpend;
    base.settings.targetSpend = (ts === null || ts === "" || ts === undefined) ? null : (isFinite(Number(ts)) && Number(ts) >= 0 ? Number(ts) : null);
    base.settings.lang = (s.lang === "zh-Hant" || s.lang === "en") ? s.lang : preferLang();
    return base;
  }
  function normalizeVisit(v) {
    if (!v || typeof v !== "object") return null;
    return {
      id: String(v.id || uid()),
      loungeId: String(v.loungeId || ""),
      date: String(v.date || "").slice(0, 10),
      flightNo: String(v.flightNo || ""),
      cabin: CABINS.indexOf(v.cabin) >= 0 ? v.cabin : "",
      notes: String(v.notes || ""),
      createdAt: v.createdAt || nowIso(),
      updatedAt: v.updatedAt || v.createdAt || nowIso()
    };
  }
  function normalizeSpend(v) {
    if (!v || typeof v !== "object") return null;
    var amount = Number(v.amount);
    return {
      id: String(v.id || uid()),
      date: String(v.date || "").slice(0, 10),
      description: String(v.description || ""),
      amount: isFinite(amount) ? amount : 0,
      currency: CURRENCIES.indexOf(v.currency) >= 0 ? v.currency : "HKD",
      createdAt: v.createdAt || nowIso(),
      updatedAt: v.updatedAt || v.createdAt || nowIso()
    };
  }
  function normalizeCustom(v) {
    if (!v || typeof v !== "object" || !v.name) return null;
    return {
      id: String(v.id || uid()),
      airport: String(v.airport || "XXX").toUpperCase().slice(0, 8),
      city: String(v.city || ""),
      cityZh: String(v.cityZh || v.city || ""),
      name: String(v.name),
      nameZh: String(v.nameZh || v.name),
      terminal: String(v.terminal || ""),
      terminalZh: String(v.terminalZh || v.terminal || ""),
      location: String(v.location || ""),
      locationZh: String(v.locationZh || v.location || ""),
      class: v.class || "Business",
      status: "open",
      custom: true
    };
  }
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        visits: state.visits,
        spends: state.spends,
        customLounges: state.customLounges,
        settings: state.settings
      }));
    } catch (err) {
      toast("Could not save to this browser.");
    }
  }
  function uid() { return "id_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8); }
  function nowIso() { return new Date().toISOString(); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function todayYmd() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function parseYmd(ymd) {
    var p = String(ymd || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return isNaN(d.getTime()) ? null : d;
  }
  function formatDate(ymd) {
    var d = parseYmd(ymd);
    if (!d) return ymd || "";
    if (isZh()) return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function formatDateShort(ymd) {
    var d = parseYmd(ymd);
    if (!d) return ymd || "";
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    if (isZh()) return y + "/" + m + "/" + day;
    var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return day + " " + months[d.getMonth()] + " " + String(y).slice(2);
  }
  function parseFlightNo(raw) {
    var s = String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
    if (!s) return { code: "CX", num: "" };
    var m = s.match(/^([A-Z]{1,3})(\d.*)$/);
    if (m) return { code: m[1], num: m[2].replace(/[^0-9A-Z]/g, "") };
    if (/^[A-Z]{1,3}$/.test(s)) return { code: s, num: "" };
    return { code: "CX", num: s };
  }
  function joinFlightNo(code, num) {
    code = String(code || "").trim().toUpperCase().replace(/[^A-Z]/g, "").slice(0, 3);
    num = String(num || "").trim().toUpperCase().replace(/\s+/g, "");
    if (!num) return "";
    return (code || "CX") + num;
  }
  function formatMonth(ym) {
    var p = String(ym || "").split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1, 1);
    if (isZh()) return d.getFullYear() + "年" + (d.getMonth() + 1) + "月";
    return d.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
  }
  function formatMoney(amount, currency) {
    var cur = currency || state.settings.currency;
    var n = Number(amount) || 0;
    try {
      return new Intl.NumberFormat(isZh() ? "zh-HK" : "en-HK", {
        style: "currency",
        currency: cur,
        maximumFractionDigits: cur === "JPY" ? 0 : 2
      }).format(n);
    } catch (err) {
      return cur + " " + n.toLocaleString();
    }
  }
  function presets() {
    return (window.CX_PRESET_LOUNGES || []).map(function (l) {
      return Object.assign({}, l, { custom: false });
    });
  }
  function allLounges() { return presets().concat(state.customLounges || []); }
  function getLounge(id) {
    var list = allLounges();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function stripCornerQuotes(str) {
    return String(str || "").replace(/[「」]/g, " ").replace(/\s+/g, " ").trim();
  }
  function loungeName(l) {
    if (!l) return isZh() ? "未知貴賓室" : "Unknown lounge";
    var n = stripCornerQuotes(isZh() ? (l.nameZh || l.name) : l.name);
    var zhName = stripCornerQuotes(l.nameZh || "");
    if (l.name === "Cathay Pacific Lounge" || (isZh() && zhName === "國泰航空貴賓室")) {
      n = n + " · " + l.airport;
    }
    return n;
  }
  function roomClassLabel(cls) {
    if (cls === "First") return isZh() ? "頭等" : "First";
    if (cls === "Business") return isZh() ? "商務" : "Business";
    return "";
  }
  function mostLoungeDisplay(l) {
    if (!l) return { title: t("stats.noRank"), subtitle: "" };
    var families = {
      "hkg-wing-first": { en: "The Wing", zh: "寰宇堂", room: "First" },
      "hkg-wing-business": { en: "The Wing", zh: "寰宇堂", room: "Business" },
      "hkg-pier-first": { en: "The Pier", zh: "玉衡堂", room: "First" },
      "hkg-pier-business": { en: "The Pier", zh: "玉衡堂", room: "Business" },
      "hkg-deck": { en: "The Deck", zh: "玲瓏堂", room: "" },
      "hkg-bridge": { en: "The Bridge", zh: "逸連堂", room: "" }
    };
    if (families[l.id]) {
      var f = families[l.id];
      return { title: isZh() ? f.zh : f.en, subtitle: f.room ? roomClassLabel(f.room) : "" };
    }
    var airport = l.airport || "";
    var siblings = allLounges().filter(function (x) { return x.airport === airport; });
    var subtitle = siblings.length > 1 ? roomClassLabel(l.class) : "";
    return { title: airport || (isZh() ? "未知" : "Unknown"), subtitle: subtitle };
  }
  function loungeShortName(l) {
    return mostLoungeDisplay(l).title;
  }
  function airportShortName(row) {
    if (!row) return t("stats.noRank");
    var l = allLounges().find(function (x) { return x.airport === row.key; });
    var city = l ? cityName(l) : "";
    if (!city) return row.key;
    return row.key + " · " + city;
  }
  function cityName(l) { return l ? (isZh() ? (l.cityZh || l.city) : l.city) : ""; }
  function terminalName(l) { return l ? (isZh() ? (l.terminalZh || l.terminal) : l.terminal) : ""; }
  function locationName(l) { return l ? (isZh() ? (l.locationZh || l.location) : l.location) : ""; }
  function classLabel(c) { return t("class." + c) || c; }
  function cabinLabel(c) { return c ? (t("cabin." + c) || c) : ""; }
  function classBadge(c) {
    var kind = c === "First" ? "badge-first" : (c === "First & Business" ? "badge-mixed" : "badge-business");
    return '<span class="badge ' + kind + '">' + esc(classLabel(c)) + "</span>";
  }
  function statusBadge(l) {
    if (!l || l.status === "open") return "";
    var kind = l.status === "closed" ? "badge-closed" : "badge-soon";
    return '<span class="badge ' + kind + '">' + esc(t("status." + l.status)) + "</span>";
  }
  function chevron() {
    return '<span class="chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></span>';
  }
  function plusSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  }
  function tierName(tier) {
    if (!tier) return t("settings.none");
    if (isZh()) return ({ Green: "綠卡", Silver: "銀卡", Gold: "金卡", Diamond: "鑽石卡" })[tier] || tier;
    return tier;
  }
  function setTab(tab) {
    currentTab = tab;
    document.querySelectorAll(".view").forEach(function (el) {
      var on = el.getAttribute("data-tab") === tab;
      el.hidden = !on;
      el.classList.toggle("is-active", on);
    });
    document.querySelectorAll(".tab").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-tab") === tab);
    });
    render();
    var active = document.querySelector(".view.is-active");
    if (active) active.scrollTop = 0;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }
  function updateChrome() {
    document.documentElement.lang = isZh() ? "zh-Hant" : "en";
    document.title = t("app.name");
    document.querySelectorAll(".tab").forEach(function (btn) {
      var label = btn.querySelector(".tab-label");
      if (label) label.textContent = t("tab." + btn.getAttribute("data-tab"));
    });
    var action = document.getElementById("fab-add");
    if (!action) return;
    if (currentTab === "visits" || currentTab === "cost") {
      action.classList.remove("hidden");
      action.innerHTML = plusSvg();
      action.setAttribute("aria-label", t("plus"));
    } else {
      action.classList.add("hidden");
      action.innerHTML = "";
    }
  }
  function render() {
    updateChrome();
    if (currentTab === "visits") renderVisits();
    if (currentTab === "cost") renderCost();
    if (currentTab === "stats") renderStats();
    if (currentTab === "settings") renderSettings();
  }
  function visitsSorted() {
    return state.visits.slice().sort(function (a, b) {
      if (a.date === b.date) return (b.createdAt || "").localeCompare(a.createdAt || "");
      return b.date.localeCompare(a.date);
    });
  }
  function ensureCalState() {
    if (calCursor) return;
    var today = todayYmd();
    calCursor = today.slice(0, 7);
    selectedYmd = today;
  }
  function weekStart() {
    /* zh-Hant (HK): Sunday. en follows en-GB: Monday. */
    return isZh() ? 0 : 1;
  }
  function weekdayLabels() {
    var src = isZh()
      ? ["日", "一", "二", "三", "四", "五", "六"]
      : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    var start = weekStart();
    var out = [];
    for (var i = 0; i < 7; i++) out.push(src[(start + i) % 7]);
    return out;
  }
  function ymdFromDate(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function shiftYm(ym, delta) {
    var p = String(ym || "").split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1 + delta, 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }
  function monthCells(ym) {
    var p = String(ym || "").split("-");
    var year = Number(p[0]);
    var month = Number(p[1]) - 1;
    var first = new Date(year, month, 1);
    var lead = (first.getDay() - weekStart() + 7) % 7;
    var start = new Date(year, month, 1 - lead);
    var cells = [];
    for (var i = 0; i < 42; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      cells.push({
        ymd: ymdFromDate(d),
        day: d.getDate(),
        other: d.getMonth() !== month
      });
    }
    return cells;
  }
  function visitCounts() {
    var map = {};
    (state.visits || []).forEach(function (v) {
      if (v && v.date) map[v.date] = (map[v.date] || 0) + 1;
    });
    return map;
  }
  function chevronLeft() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>';
  }
  function chevronRight() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>';
  }
  function visitRowHtml(v) {
    var l = getLounge(v.loungeId);
    var bits = [formatDate(v.date), v.flightNo].filter(Boolean).join(" · ");
    var where = l ? (l.airport + " · " + cityName(l)) : "";
    return '<div class="swipe-row" data-swipe="visit:' + esc(v.id) + '">' +
      '<button type="button" class="swipe-delete" data-delete-visit="' + esc(v.id) + '">' + esc(t("common.delete")) + "</button>" +
      '<button type="button" class="row swipe-front" data-edit-visit="' + esc(v.id) + '">' +
        '<div class="row-main"><p class="row-title">' + esc(loungeName(l)) + "</p>" +
        '<p class="row-sub">' + esc(where + (bits ? " · " + bits : "")) + "</p></div>" +
        (l ? classBadge(l.class) : "") + chevron() + "</button></div>";
  }
  function visitAirportKey(v) {
    var l = getLounge(v.loungeId);
    return l && l.airport ? l.airport : "?";
  }
  function visitAirportLabel(v) {
    var l = getLounge(v.loungeId);
    if (!l || !l.airport) return "—";
    var city = cityName(l);
    return city ? (l.airport + " · " + city) : l.airport;
  }
  /* Groups already date-sorted visits by airport. Groups ordered by newest visit first. */
  function groupVisitsByAirport(list) {
    var order = [];
    var map = {};
    list.forEach(function (v) {
      var key = visitAirportKey(v);
      if (!map[key]) {
        map[key] = { key: key, label: visitAirportLabel(v), visits: [] };
        order.push(map[key]);
      }
      map[key].visits.push(v);
    });
    order.forEach(function (g) {
      g.visits.sort(function (a, b) {
        if (a.date === b.date) return (b.createdAt || "").localeCompare(a.createdAt || "");
        return b.date.localeCompare(a.date);
      });
    });
    order.sort(function (a, b) {
      var av = a.visits[0];
      var bv = b.visits[0];
      if (av.date !== bv.date) return bv.date.localeCompare(av.date);
      return (bv.createdAt || "").localeCompare(av.createdAt || "") || a.key.localeCompare(b.key);
    });
    return order;
  }
  function visitGroupsHtml(list) {
    var html = "";
    groupVisitsByAirport(list).forEach(function (g) {
      html += '<div class="airport-head"><span class="airport-head-label">' + esc(g.label) +
        '</span><span class="airport-head-count">' + g.visits.length + "</span></div>";
      html += '<div class="group">';
      g.visits.forEach(function (v) { html += visitRowHtml(v); });
      html += "</div>";
    });
    return html;
  }
  function renderVisits() {
    ensureCalState();
    var root = document.getElementById("view-visits");
    var today = todayYmd();
    var counts = visitCounts();
    var all = visitsSorted();
    var html = '<div class="view-inner visits-layout">';
    html += '<div class="cal-wrap" id="cal-wrap">';
    html += '<div class="cal-head">';
    html += '<button type="button" class="cal-nav" data-cal-nav="-1" aria-label="' + esc(t("visits.calPrev")) + '">' + chevronLeft() + "</button>";
    html += '<button type="button" class="cal-title" data-cal-today aria-label="' + esc(t("visits.jumpToday")) + '">' + esc(formatMonth(calCursor)) + "</button>";
    html += '<button type="button" class="cal-nav" data-cal-nav="1" aria-label="' + esc(t("visits.calNext")) + '">' + chevronRight() + "</button>";
    html += "</div>";
    html += '<div class="cal-weekdays" aria-hidden="true">';
    weekdayLabels().forEach(function (lab) { html += "<span>" + esc(lab) + "</span>"; });
    html += "</div>";
    html += '<div class="cal-grid" role="grid" aria-labelledby="cal-wrap">';
    monthCells(calCursor).forEach(function (cell) {
      var n = counts[cell.ymd] || 0;
      var cls = "cal-day";
      if (cell.other) cls += " is-other";
      if (cell.ymd === today) cls += " is-today";
      if (selectedYmd && cell.ymd === selectedYmd) cls += " is-selected";
      if (n) cls += " has-visits";
      var label = formatDate(cell.ymd) + (n ? (" · " + n) : "");
      html += '<button type="button" class="' + cls + '" data-cal-day="' + esc(cell.ymd) + '" aria-label="' + esc(label) + '"' +
        (cell.ymd === selectedYmd ? ' aria-pressed="true"' : "") + ">";
      html += '<span class="cal-num">' + cell.day + "</span>";
      html += '<span class="cal-dots">';
      if (n === 1) html += "<i></i>";
      else if (n >= 2) html += "<i></i><i></i>";
      html += "</span></button>";
    });
    html += "</div></div>";

    var filtered;
    var headTitle;
    var showMonthBtn = false;
    var emptyTitle;
    var emptyBody;
    if (selectedYmd) {
      filtered = all.filter(function (v) { return v.date === selectedYmd; });
      headTitle = formatDate(selectedYmd);
      showMonthBtn = true;
      var isToday = selectedYmd === today;
      emptyTitle = isToday ? t("visits.emptyToday.title") : t("visits.emptyDay.title");
      emptyBody = isToday ? t("visits.emptyToday.body") : t("visits.emptyDay.body");
    } else {
      filtered = all.filter(function (v) { return String(v.date || "").slice(0, 7) === calCursor; });
      headTitle = formatMonth(calCursor);
      emptyTitle = t("visits.emptyMonth.title");
      emptyBody = t("visits.emptyMonth.body");
    }

    html += '<div class="visits-detail">';
    html += '<div class="detail-head">';
    html += '<p class="detail-title">' + esc(headTitle) + "</p>";
    if (showMonthBtn) {
      html += '<button type="button" class="text-link" data-cal-show-month>' + esc(t("visits.showMonth")) + "</button>";
    }
    html += "</div>";
    if (!filtered.length) {
      html += emptyState(emptyTitle, emptyBody, t("visits.empty.cta"), "add-visit");
      if (showMonthBtn) {
        html += '<button type="button" class="cta secondary block month-fallback" data-cal-show-month>' + esc(t("visits.showMonth")) + "</button>";
      }
    } else {
      html += visitGroupsHtml(filtered);
    }
    html += "</div></div>";
    root.innerHTML = html;
    bindCalendarSwipe(root.querySelector("#cal-wrap"));
    bindSwipeRows(root);
  }
  function goCalToday() {
    var today = todayYmd();
    calCursor = today.slice(0, 7);
    selectedYmd = today;
    renderVisits();
  }
  function shiftCalendar(delta) {
    calCursor = shiftYm(calCursor, delta);
    selectedYmd = null;
    renderVisits();
  }
  function toggleCalDay(ymd) {
    if (selectedYmd === ymd) {
      selectedYmd = null;
    } else {
      selectedYmd = ymd;
      calCursor = ymd.slice(0, 7);
    }
    renderVisits();
  }
  function emptyState(title, body, cta, action) {
    return '<div class="card empty"><div class="empty-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V7.6c0-.4.2-.8.6-1l7-3.4c.3-.1.6-.1.8 0l7 3.4c.4.2.6.6.6 1V19"/><path d="M4 19h16"/><path d="M8 19v-6h8v6"/></svg></div>' +
      "<h2>" + esc(title) + "</h2>" + (body ? "<p>" + esc(body) + "</p>" : "") +
      (cta ? '<button type="button" class="cta" data-action="' + esc(action) + '">' + esc(cta) + "</button>" : "") +
      "</div>";
  }
  function fieldRow(label, control) {
    return '<div class="field"><span class="field-label">' + esc(label) + "</span>" + control + "</div>";
  }
  function openVisitSheet(existing) {
    var v = existing || { id: "", loungeId: "", date: selectedYmd || todayYmd(), flightNo: "", cabin: "", notes: "" };
    var l = getLounge(v.loungeId);
    var fl = parseFlightNo(v.flightNo);
    var body = '<div class="group form-group">' +
      fieldRow(t("visits.lounge"), '<button type="button" class="picker-btn' + (l ? "" : " placeholder") + '" id="pick-lounge-btn">' +
        esc(l ? loungeName(l) + " · " + l.airport : t("visits.pickLounge")) + "</button>") +
      fieldRow(t("visits.date"), '<input type="date" id="visit-date" value="' + esc(v.date) + '" required>') +
      fieldRow(t("visits.flight"), '<div class="flight-input"><input type="text" id="visit-flight-code" value="' + esc(fl.code) + '" maxlength="3" autocapitalize="characters" autocomplete="off" aria-label="' + esc(isZh() ? "航空公司代號" : "Airline code") + '"><input type="text" id="visit-flight-num" value="' + esc(fl.num) + '" inputmode="numeric" pattern="[0-9]*" maxlength="5" placeholder="123" autocomplete="off" aria-label="' + esc(isZh() ? "航班號碼" : "Flight number") + '"></div>') +
      '<div class="field stacked"><label for="visit-notes">' + esc(t("visits.notes")) + '</label><textarea id="visit-notes" maxlength="500">' + esc(v.notes) + "</textarea></div>" +
      "</div>";
    if (existing) {
      body += '<div class="sheet-actions"><button type="button" class="cta danger block" id="delete-visit">' + esc(t("visits.delete")) + "</button></div>";
    }
    openSheet({
      title: existing ? t("visits.edit") : t("visits.add"),
      body: body,
      saveLabel: t("common.save"),
      onMount: function (sheet) {
        sheet.querySelector("#pick-lounge-btn").addEventListener("click", function () {
          openLoungePicker(function (id) {
            sheet.dataset.loungeId = id;
            var picked = getLounge(id);
            var btn = sheet.querySelector("#pick-lounge-btn");
            btn.textContent = picked ? loungeName(picked) + " · " + picked.airport : t("visits.pickLounge");
            btn.classList.toggle("placeholder", !picked);
          });
        });
        var code = sheet.querySelector("#visit-flight-code");
        var num = sheet.querySelector("#visit-flight-num");
        if (code) {
          code.addEventListener("input", function () {
            var start = code.selectionStart;
            code.value = code.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 3);
            try { code.setSelectionRange(start, start); } catch (err) {}
          });
        }
        if (num) {
          num.addEventListener("input", function () {
            num.value = num.value.toUpperCase().replace(/[^0-9]/g, "").slice(0, 5);
          });
          if (!existing) num.focus();
        }
        if (existing) {
          sheet.querySelector("#delete-visit").addEventListener("click", function () {
            state.visits = state.visits.filter(function (x) { return x.id !== v.id; });
            save();
            closeSheet();
            render();
            toast(t("visits.deleted"));
          });
        }
      },
      onSave: function (sheet) {
        var loungeId = sheet.dataset.loungeId || "";
        var date = sheet.querySelector("#visit-date").value;
        if (!loungeId || !date) { toast(t("common.required")); return false; }
        var rec = {
          id: v.id || uid(),
          loungeId: loungeId,
          date: date,
          flightNo: joinFlightNo(sheet.querySelector("#visit-flight-code").value, sheet.querySelector("#visit-flight-num").value),
          cabin: v.cabin || "",
          notes: sheet.querySelector("#visit-notes").value.trim(),
          createdAt: v.createdAt || nowIso(),
          updatedAt: nowIso()
        };
        if (existing) state.visits = state.visits.map(function (x) { return x.id === rec.id ? rec : x; });
        else state.visits.push(rec);
        save();
        toast(t("visits.saved"));
        return true;
      }
    });
    var sheetEl = document.querySelector("#sheet-root .sheet:last-of-type");
    if (sheetEl) sheetEl.dataset.loungeId = v.loungeId || "";
  }
  function loungeClassPickRank(l) {
    var c = (l && l.class) || "";
    if (c === "Business") return 0;
    if (c === "First & Business") return 1;
    if (c === "First") return 2;
    return 3;
  }
  function groupByAirport(list) {
    var order = [];
    var map = {};
    list.forEach(function (l) {
      var key = l.airport + "|" + (l.city || "");
      if (!map[key]) {
        map[key] = { lounges: [] };
        order.push(map[key]);
      }
      map[key].lounges.push(l);
    });
    var tier = (state && state.settings && state.settings.currentTier) || "";
    if (tier === "Silver" || tier === "Gold") {
      order.forEach(function (g) {
        g.lounges.sort(function (a, b) {
          var ra = loungeClassPickRank(a);
          var rb = loungeClassPickRank(b);
          if (ra !== rb) return ra - rb;
          return 0;
        });
      });
    }
    order.sort(function (a, b) {
      var aa = a.lounges[0];
      var bb = b.lounges[0];
      if (aa.airport === "HKG" && bb.airport !== "HKG") return -1;
      if (bb.airport === "HKG" && aa.airport !== "HKG") return 1;
      return cityName(aa).localeCompare(cityName(bb)) || aa.airport.localeCompare(bb.airport);
    });
    return order;
  }
  function loungePickerHtml(query) {
    function norm(s) {
      return String(s || "").toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, " ").trim();
    }
    var q = norm(query);
    var tokens = q ? q.split(/\s+/) : [];
    var list = allLounges().filter(function (l) {
      if (!tokens.length) return true;
      var blob = norm([l.name, l.nameZh, l.airport, l.city, l.cityZh, l.terminal, l.terminalZh, l.class, l.id].join(" "));
      return tokens.every(function (tok) { return blob.indexOf(tok) >= 0; });
    });
    var html = '<div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg><input type="search" id="lounge-q" placeholder="' + esc(t("visits.search")) + '" value="' + esc(query || "") + '"></div>';
    if (!list.length) html += '<p class="muted">' + esc(t("noMatch")) + "</p>";
    groupByAirport(list).forEach(function (g) {
      var sample = g.lounges[0];
      html += '<div class="airport-label">' + esc(sample.airport + " · " + cityName(sample)) + '</div><div class="group">';
      g.lounges.forEach(function (l) {
        html += '<button type="button" class="row" data-pick="' + esc(l.id) + '"><div class="row-main"><p class="row-title">' + esc(loungeName(l)) + "</p><p class=\"row-sub\">" +
          esc([terminalName(l), locationName(l)].filter(Boolean).join(" · ")) + "</p></div>" +
          classBadge(l.class) + " " + statusBadge(l) + chevron() + "</button>";
      });
      html += "</div>";
    });
    html += '<div class="sheet-actions"><button type="button" class="cta secondary block" id="add-custom-from-picker">' + esc(t("visits.custom")) + "</button></div>";
    return html;
  }
  function openLoungePicker(onPick) {
    openSheet({
      title: t("visits.pickLounge"),
      body: loungePickerHtml(""),
      hideSave: true,
      onMount: function (sheet) {
        var body = sheet.querySelector(".sheet-body");
        function bind() {
          var input = body.querySelector("#lounge-q");
          if (input) {
            input.addEventListener("input", function () {
              var val = input.value;
              var start = input.selectionStart;
              body.innerHTML = loungePickerHtml(val);
              var next = body.querySelector("#lounge-q");
              if (next) { next.focus(); next.setSelectionRange(start, start); }
              bind();
            });
          }
          body.querySelectorAll("[data-pick]").forEach(function (btn) {
            btn.addEventListener("click", function () {
              onPick(btn.getAttribute("data-pick"));
              closeSheet();
            });
          });
          var add = body.querySelector("#add-custom-from-picker");
          if (add) add.addEventListener("click", function () {
            openCustomLoungeSheet(function (id) { onPick(id); closeSheet(); });
          });
        }
        bind();
        var q = body.querySelector("#lounge-q");
        if (q) q.focus();
      }
    });
  }
  function openCustomLoungeSheet(onCreated, existing) {
    var l = existing || { name: "", airport: "", city: "", terminal: "", class: "Business" };
    var classOpts = ["First", "Business", "First & Business"].map(function (c) {
      return '<option value="' + c + '"' + (l.class === c ? " selected" : "") + ">" + esc(classLabel(c)) + "</option>";
    }).join("");
    var body = '<div class="group form-group">' +
      fieldRow(t("name.label"), '<input type="text" id="c-name" value="' + esc(l.name || "") + '" required>') +
      fieldRow(t("airport.label"), '<input type="text" id="c-airport" value="' + esc(l.airport || "") + '" placeholder="HKG" maxlength="8" autocapitalize="characters">') +
      fieldRow(t("city.label"), '<input type="text" id="c-city" value="' + esc(l.city || "") + '">') +
      fieldRow(t("terminal.label"), '<input type="text" id="c-terminal" value="' + esc(l.terminal || "") + '">') +
      fieldRow(t("class.label"), '<select id="c-class">' + classOpts + "</select>") +
      "</div>";
    if (existing) {
      body += '<div class="sheet-actions"><button type="button" class="cta danger block" id="delete-custom">' + esc(t("deleteLounge")) + "</button></div>";
    }
    openSheet({
      title: t("visits.custom"),
      body: body,
      saveLabel: t("common.save"),
      onMount: function (sheet) {
        if (existing) {
          sheet.querySelector("#delete-custom").addEventListener("click", function () {
            if (!confirm(t("settings.deleteCustom"))) return;
            state.customLounges = state.customLounges.filter(function (x) { return x.id !== l.id; });
            save();
            closeSheet();
            render();
          });
        }
      },
      onSave: function (sheet) {
        var name = sheet.querySelector("#c-name").value.trim();
        if (!name) { toast(t("nameRequired")); return false; }
        var rec = normalizeCustom({
          id: l.id || uid(),
          name: name,
          nameZh: name,
          airport: sheet.querySelector("#c-airport").value.trim().toUpperCase() || "XXX",
          city: sheet.querySelector("#c-city").value.trim(),
          terminal: sheet.querySelector("#c-terminal").value.trim(),
          class: sheet.querySelector("#c-class").value
        });
        if (existing) state.customLounges = state.customLounges.map(function (x) { return x.id === rec.id ? rec : x; });
        else state.customLounges.push(rec);
        save();
        if (onCreated) onCreated(rec.id);
        return true;
      }
    });
  }
  function spendsSorted() {
    return state.spends.slice().sort(function (a, b) {
      if (a.date === b.date) return (b.createdAt || "").localeCompare(a.createdAt || "");
      return b.date.localeCompare(a.date);
    });
  }
  function sumsByCurrency(rows) {
    var map = {};
    rows.forEach(function (s) {
      map[s.currency] = (map[s.currency] || 0) + Number(s.amount || 0);
    });
    return map;
  }
  function yearOf(ymd) { return String(ymd || "").slice(0, 4); }
  function otherCurrencyNote(map, cur) {
    var others = Object.keys(map).filter(function (k) { return k !== cur && map[k]; });
    if (!others.length) return "";
    return " · " + others.map(function (k) { return formatMoney(map[k], k); }).join(" · ");
  }
  function renderCost() {
    var root = document.getElementById("view-cost");
    var year = String(state.settings.targetYear || new Date().getFullYear());
    var all = spendsSorted();
    var yearRows = all.filter(function (s) { return yearOf(s.date) === year; });
    var cur = state.settings.currency;
    var yearSum = sumsByCurrency(yearRows);
    var allSum = sumsByCurrency(all);
    var yearTotal = yearSum[cur] || 0;
    var allTotal = allSum[cur] || 0;
    var target = state.settings.targetSpend;
    var pct = (target && target > 0) ? Math.min(100, Math.round((yearTotal / target) * 100)) : null;
    var hero = '<div class="hero-card"><p class="kicker">' + esc(t("cost.total")) + " · " + esc(year) + "</p>" +
      '<p class="big">' + esc(formatMoney(yearTotal, cur)) + "</p>" +
      '<p class="sub">' + esc(t("cost.allTime") + " · " + formatMoney(allTotal, cur)) + otherCurrencyNote(yearSum, cur) + "</p>";
    if (target) {
      var label = t("cost.target", { year: year });
      hero += '<p class="sub" style="margin-top:10px">' + esc(label) + " · " + esc(formatMoney(target, cur)) + "</p>";
      if (pct !== null) {
        hero += '<div class="progress" aria-label="' + pct + '%"><span style="width:' + pct + '%"></span></div>';
        hero += '<p class="sub" style="margin-top:8px">' + (yearTotal >= target ? esc(t("cost.over")) : esc(pct + "%")) + "</p>";
      }
    } else {
      hero += '<p class="sub" style="margin-top:10px">' + esc(t("cost.noTarget")) + "</p>";
    }
    hero += "</div>";
    var html = '<div class="view-inner">' + hero;
    if (!all.length) {
      html += '<div style="height:16px"></div>' + emptyState(t("cost.empty.title"), t("cost.empty.body"), t("cost.empty.cta"), "add-spend");
    } else {
      html += '<div class="section-title">' + esc(t("entries")) + '</div><div class="group">';
      all.forEach(function (s) {
        html += '<div class="swipe-row" data-swipe="spend:' + esc(s.id) + '">' +
          '<button type="button" class="swipe-delete" data-delete-spend="' + esc(s.id) + '">' + esc(t("common.delete")) + "</button>" +
          '<button type="button" class="row swipe-front" data-edit-spend="' + esc(s.id) + '"><div class="row-main"><p class="row-title">' + esc(s.description || "—") + '</p><p class="row-sub">' +
          esc(formatDate(s.date)) + '</p></div><div class="row-meta">' + esc(formatMoney(s.amount, s.currency)) + "</div>" + chevron() + "</button></div>";
      });
      html += "</div>";
    }
    html += "</div>";
    root.innerHTML = html;
    bindSwipeRows(root);
  }
  function openSpendSheet(existing) {
    var s = existing || { id: "", date: todayYmd(), description: "", amount: "", currency: state.settings.currency };
    var curOpts = CURRENCIES.map(function (c) {
      return '<option value="' + c + '"' + (s.currency === c ? " selected" : "") + ">" + c + "</option>";
    }).join("");
    var body = '<div class="group form-group">' +
      fieldRow(t("visits.date"), '<input type="date" id="spend-date" value="' + esc(s.date) + '">') +
      fieldRow(t("cost.desc"), '<input type="text" id="spend-desc" value="' + esc(s.description) + '" placeholder="' + esc(t("cost.descPh")) + '">') +
      fieldRow(t("cost.amount"), '<input type="number" id="spend-amount" inputmode="decimal" step="0.01" min="0" value="' + esc(s.amount === "" ? "" : s.amount) + '">') +
      fieldRow(t("cost.currency"), '<select id="spend-cur">' + curOpts + "</select>") +
      "</div>";
    if (existing) {
      body += '<div class="sheet-actions"><button type="button" class="cta danger block" id="delete-spend">' + esc(t("cost.delete")) + "</button></div>";
    }
    openSheet({
      title: existing ? t("cost.edit") : t("cost.add"),
      body: body,
      saveLabel: t("common.save"),
      onMount: function (sheet) {
        if (existing) {
          sheet.querySelector("#delete-spend").addEventListener("click", function () {
            state.spends = state.spends.filter(function (x) { return x.id !== s.id; });
            save();
            closeSheet();
            render();
            toast(t("cost.deleted"));
          });
        }
      },
      onSave: function (sheet) {
        var description = sheet.querySelector("#spend-desc").value.trim();
        var amount = Number(sheet.querySelector("#spend-amount").value);
        var date = sheet.querySelector("#spend-date").value;
        if (!description || !date || !isFinite(amount) || amount < 0) { toast(t("common.amountRequired")); return false; }
        var rec = {
          id: s.id || uid(),
          date: date,
          description: description,
          amount: amount,
          currency: sheet.querySelector("#spend-cur").value,
          createdAt: s.createdAt || nowIso(),
          updatedAt: nowIso()
        };
        if (existing) state.spends = state.spends.map(function (x) { return x.id === rec.id ? rec : x; });
        else state.spends.push(rec);
        save();
        toast(t("cost.saved"));
        return true;
      }
    });
  }
  function computeStats(yearFilter) {
    var visits = visitsSorted();
    if (yearFilter && yearFilter !== "all") {
      visits = visits.filter(function (v) { return yearOf(v.date) === String(yearFilter); });
    }
    var loungeCounts = {};
    var airportCounts = {};
    var monthCounts = {};
    var unique = {};
    visits.forEach(function (v) {
      loungeCounts[v.loungeId] = (loungeCounts[v.loungeId] || 0) + 1;
      var l = getLounge(v.loungeId);
      var ap = l ? l.airport : "?";
      airportCounts[ap] = (airportCounts[ap] || 0) + 1;
      var ym = String(v.date || "").slice(0, 7);
      monthCounts[ym] = (monthCounts[ym] || 0) + 1;
      unique[v.loungeId] = true;
    });
    function rank(map, nameFn) {
      return Object.keys(map).map(function (k) {
        return { key: k, name: nameFn(k), count: map[k] };
      }).sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
    }
    var loungeRank = rank(loungeCounts, function (id) {
      var l = getLounge(id);
      return l ? loungeName(l) : id;
    });
    var airportRank = rank(airportCounts, function (ap) {
      var l = allLounges().find(function (x) { return x.airport === ap; });
      return ap + (l ? " · " + cityName(l) : "");
    });
    var months = Object.keys(monthCounts).sort();
    var busiest = months.slice().sort(function (a, b) {
      return monthCounts[b] - monthCounts[a] || b.localeCompare(a);
    })[0] || null;
    var presetIds = presets().map(function (l) { return l.id; });
    var uniquePreset = presetIds.filter(function (id) { return unique[id]; });
    return {
      visits: visits,
      total: visits.length,
      loungeRank: loungeRank,
      airportRank: airportRank,
      monthCounts: monthCounts,
      months: months,
      busiest: busiest,
      streak: longestMonthStreak(months),
      first: visits.length ? visits[visits.length - 1] : null,
      last: visits.length ? visits[0] : null,
      uniqueCount: Object.keys(unique).length,
      uniquePresetCount: uniquePreset.length,
      presetTotal: presetIds.length
    };
  }
  function allTimeUniqueIds() {
    var u = {};
    state.visits.forEach(function (v) { u[v.loungeId] = true; });
    return u;
  }
  function longestMonthStreak(monthsSorted) {
    if (!monthsSorted.length) return 0;
    var best = 1, cur = 1;
    for (var i = 1; i < monthsSorted.length; i++) {
      if (monthDiff(monthsSorted[i - 1], monthsSorted[i]) === 1) {
        cur += 1;
        if (cur > best) best = cur;
      } else cur = 1;
    }
    return best;
  }
  function monthDiff(a, b) {
    var pa = a.split("-").map(Number);
    var pb = b.split("-").map(Number);
    return (pb[0] - pa[0]) * 12 + (pb[1] - pa[1]);
  }
  function badgeIcon(id) {
    var paths = {
      firstSip: '<path d="M7 10h8a3.8 3.8 0 0 1 0 7.6H7V10z"/><path d="M15 12.2h1.4a2.6 2.6 0 1 1 0 5.2H15"/><path d="M9.2 8.6c.4-1.3 1.4-2.1 2.8-2.3"/><path d="M6 20.2h12"/>',
      regular5: '<circle cx="12" cy="7.2" r="1.45"/><circle cx="16.8" cy="10.6" r="1.45"/><circle cx="15.1" cy="16.2" r="1.45"/><circle cx="8.9" cy="16.2" r="1.45"/><circle cx="7.2" cy="10.6" r="1.45"/>',
      regular10: '<rect x="5.5" y="6.5" width="13" height="8" rx="1.6"/><rect x="5.5" y="10.5" width="13" height="8" rx="1.6"/><path d="M8 13.5h5"/>',
      regular25: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="5.6"/><path d="M12 9.4v3.2h2.3"/>',
      regular50: '<path d="M7 15.5V10.2c0-2.4 1.6-4.2 4-4.2h.8"/><path d="M11.6 7.5h4.4c1.8 0 2.8 1.3 2.8 2.8V15.5"/><path d="M6 15.5h13.2"/><path d="M8 15.5v3M17.2 15.5v3"/>',
      hkgAll: '<circle cx="12" cy="6.8" r="1.4"/><circle cx="16.5" cy="9.4" r="1.4"/><circle cx="16.5" cy="14.6" r="1.4"/><circle cx="12" cy="17.2" r="1.4"/><circle cx="7.5" cy="14.6" r="1.4"/><circle cx="7.5" cy="9.4" r="1.4"/>',
      hkgOpen: '<path d="M8 20V5.5h7v14.5"/><path d="M15 5.5l4.5 2.2V20H15"/><circle cx="17.6" cy="13" r=".7" fill="currentColor" stroke="none"/>',
      outport: '<path d="M3.8 16.8h16.4"/><path d="M5.5 16.8l5.2-7.2h2.3l1.6 3 4.2-1.1-1.2 2.6-4.2.5-1.7 3.4-1.3-2.6H5.5z"/>',
      network: '<circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="5.2" r="1.5"/><circle cx="18.8" cy="12" r="1.5"/><circle cx="12" cy="18.8" r="1.5"/><circle cx="5.2" cy="12" r="1.5"/><path d="M12 7.2v2.8M15 12h2.8M12 14.2v2.8M9 12H6.2"/>',
      collector: '<rect x="4.8" y="4.8" width="4.2" height="4.2" rx="0.9"/><rect x="9.9" y="4.8" width="4.2" height="4.2" rx="0.9"/><rect x="15" y="4.8" width="4.2" height="4.2" rx="0.9"/><rect x="4.8" y="9.9" width="4.2" height="4.2" rx="0.9"/><rect x="9.9" y="9.9" width="4.2" height="4.2" rx="0.9"/><rect x="15" y="9.9" width="4.2" height="4.2" rx="0.9"/><rect x="4.8" y="15" width="4.2" height="4.2" rx="0.9"/><rect x="9.9" y="15" width="4.2" height="4.2" rx="0.9"/><rect x="15" y="15" width="4.2" height="4.2" rx="0.9"/>',
      jfk: '<path d="M4 18.5h16"/><path d="M6 18.5v-6.2h3.1V18.5"/><path d="M10.2 18.5V7.2h2l1.1-1.7 1.2 1.7v11.3"/><path d="M15.6 18.5v-5.4H19V18.5"/>',
      runner: '<path d="M4 18h16"/><path d="M5 14v4M10 11v7M15 8v10"/><path d="M14.2 6.2 19 5.4 18.3 10"/>'
    };
    var body = paths[id] || '<circle cx="12" cy="12" r="7"/>';
    return '<svg class="award-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }
  function badgeDefs(uniqueMap, totalVisits, totalSpends) {
    var hkg = presets().filter(function (l) { return l.airport === "HKG"; });
    var hkgOpen = hkg.filter(function (l) { return l.status === "open"; });
    var allHkg = hkg.every(function (l) { return uniqueMap[l.id]; });
    var allOpenHkg = hkgOpen.every(function (l) { return uniqueMap[l.id]; });
    var airports = {};
    Object.keys(uniqueMap).forEach(function (id) {
      var l = getLounge(id);
      if (l) airports[l.airport] = true;
    });
    var outport = Object.keys(uniqueMap).some(function (id) {
      var l = getLounge(id);
      return l && l.airport !== "HKG";
    });
    var allPresets = presets().every(function (l) { return uniqueMap[l.id]; });
    return [
      { id: "firstSip", earned: totalVisits >= 1, gold: false },
      { id: "regular5", earned: totalVisits >= 5, gold: false },
      { id: "regular10", earned: totalVisits >= 10, gold: false },
      { id: "regular25", earned: totalVisits >= 25, gold: false },
      { id: "regular50", earned: totalVisits >= 50, gold: true },
      { id: "hkgAll", earned: allHkg, gold: true },
      { id: "hkgOpen", earned: allOpenHkg && !allHkg, gold: false },
      { id: "outport", earned: outport, gold: false },
      { id: "network", earned: Object.keys(airports).length >= 5, gold: false },
      { id: "jfk", earned: !!uniqueMap["jfk-t6"], gold: true },
      { id: "collector", earned: allPresets, gold: true },
      { id: "runner", earned: totalSpends >= 1, gold: false }
    ].filter(function (b) { return !(b.id === "hkgOpen" && allHkg); });
  }
  function renderStats() {
    var root = document.getElementById("view-stats");
    var years = Array.from(new Set(state.visits.map(function (v) { return yearOf(v.date); }).filter(Boolean))).sort();
    var selected = root.dataset.year || "all";
    if (selected !== "all" && years.indexOf(selected) < 0) selected = "all";
    var st = computeStats(selected);
    var cur = state.settings.currency;
    var spendRows = state.spends.filter(function (s) { return selected === "all" || yearOf(s.date) === selected; });
    var spendMap = sumsByCurrency(spendRows);
    var spendTotal = spendMap[cur] || 0;
    var avg = (st.total > 0 && spendRows.some(function (s) { return s.currency === cur; })) ? (spendTotal / st.total) : null;
    var html = '<div class="view-inner">';
    if (years.length > 1) {
      html += '<div class="group" style="margin-bottom:14px">';
      html += '<button type="button" class="row" data-stats-year="all"><div class="row-main"><p class="row-title">' + esc(t("stats.allYears")) + "</p></div>" +
        (selected === "all" ? '<span class="badge badge-business">✓</span>' : "") + "</button>";
      years.slice().reverse().forEach(function (y) {
        html += '<button type="button" class="row" data-stats-year="' + esc(y) + '"><div class="row-main"><p class="row-title">' + esc(y) + "</p></div>" +
          (selected === y ? '<span class="badge badge-business">✓</span>' : "") + "</button>";
      });
      html += "</div>";
    }
    if (!st.total) {
      html += emptyState(t("stats.empty"), "", "", "") + "</div>";
      root.innerHTML = html;
      return;
    }
    var topL = st.loungeRank[0];
    var topA = st.airportRank[0];
    var collectionPct = st.presetTotal ? Math.round((st.uniquePresetCount / st.presetTotal) * 100) : 0;
    html += '<div class="stats-grid">';
    html += tile(t("stats.visits"), String(st.total));
    html += tile(t("stats.collection"), collectionPct + "%", t("stats.ofPresets", { n: st.uniquePresetCount, total: st.presetTotal }));
    html += tile(t("stats.unique"), String(st.uniqueCount));
    html += avg !== null
      ? tile(t("stats.avg"), formatMoney(avg, cur), t("stats.avgHint", { currency: cur }))
      : tile(t("stats.avg"), "—", t("stats.avgEmpty"));
    var topLoungeDisp = topL ? mostLoungeDisplay(getLounge(topL.key)) : { title: t("stats.noRank"), subtitle: "" };
    html += tile(t("stats.mostLounge"), topLoungeDisp.title, topLoungeDisp.subtitle, "lounge-main", topLoungeDisp.subtitle ? "room-line" : "");
    html += tile(t("stats.mostAirport"), topA ? airportShortName(topA) : t("stats.noRank"), topA ? String(topA.count) : "", "one-line");
    html += tile(t("stats.first"), st.first ? formatDateShort(st.first.date) : "—", st.first ? loungeName(getLounge(st.first.loungeId)) : "", "date-value");
    html += tile(t("stats.last"), st.last ? formatDateShort(st.last.date) : "—", st.last ? loungeName(getLounge(st.last.loungeId)) : "", "date-value");
    html += tile(t("stats.streak"), t("stats.streakVal", { n: st.streak }));
    html += tile(t("stats.busiest"), st.busiest ? formatMonth(st.busiest) : "—", st.busiest ? String(st.monthCounts[st.busiest]) : "");
    html += "</div>";
    var mixed = Object.keys(spendMap).filter(function (k) { return k !== cur && spendMap[k]; });
    if (mixed.length) {
      html += '<p class="foot-note">' + esc(t("stats.avgMixed", { currency: cur, other: mixed.map(function (k) { return formatMoney(spendMap[k], k); }).join(" · ") })) + "</p>";
    }
    html += '<div class="section-title">' + esc(t("stats.byMonth")) + '</div><div class="card month-chart">' + monthChart(st.monthCounts, selected) + "</div>";
    html += '<div class="section-title">' + esc(t("stats.rankingLounges")) + '</div><div class="card bar-list">' + barList(st.loungeRank.slice(0, 8)) + "</div>";
    html += '<div class="section-title">' + esc(t("stats.rankingAirports")) + '</div><div class="card bar-list">' + barList(st.airportRank) + "</div>";
    var badges = badgeDefs(allTimeUniqueIds(), state.visits.length, state.spends.length);
    html += '<div class="section-title">' + esc(t("stats.badges")) + '</div><div class="card badges">';
    badges.forEach(function (b) {
      html += '<span class="award' + (b.earned ? " is-earned" : "") + (b.gold && b.earned ? " gold" : "") + '">' +
        badgeIcon(b.id) + '<span class="award-label">' + esc(t("badge." + b.id)) + "</span></span>";
    });
    html += "</div></div>";
    root.innerHTML = html;
    root.dataset.year = selected;
  }
  function tile(label, value, hint, valueClass, hintClass) {
    return '<div class="stat-tile"><p class="label">' + esc(label) + '</p><p class="value' + (valueClass ? " " + esc(valueClass) : "") + '">' + esc(value) + "</p>" +
      (hint ? '<p class="hint' + (hintClass ? " " + esc(hintClass) : "") + '">' + esc(hint) + "</p>" : "") + "</div>";
  }
  function barList(rows) {
    if (!rows.length) return '<p class="muted">' + esc(t("stats.noRank")) + "</p>";
    var max = rows[0].count || 1;
    return rows.map(function (r) {
      var w = Math.max(6, Math.round((r.count / max) * 100));
      return '<div class="bar-row"><div class="bar-name">' + esc(r.name) + '</div><div class="bar-track"><div class="bar-fill" style="width:' + w + '%"></div></div><div class="bar-val">' + r.count + "</div></div>";
    }).join("");
  }
  function monthChart(monthCounts, yearFilter) {
    var keys = Object.keys(monthCounts).sort();
    if (!keys.length) return "";
    var start, end;
    if (yearFilter && yearFilter !== "all") {
      start = yearFilter + "-01";
      end = yearFilter + "-12";
    } else {
      end = keys[keys.length - 1];
      var p = end.split("-").map(Number);
      var sd = new Date(p[0], p[1] - 12, 1);
      start = sd.getFullYear() + "-" + String(sd.getMonth() + 1).padStart(2, "0");
      if (keys[0] < start) start = keys[0];
    }
    var months = [];
    var curM = start;
    while (curM <= end) {
      months.push(curM);
      var parts = curM.split("-").map(Number);
      var nd = new Date(parts[0], parts[1], 1);
      curM = nd.getFullYear() + "-" + String(nd.getMonth() + 1).padStart(2, "0");
      if (months.length > 36) break;
    }
    var max = 1;
    months.forEach(function (m) { if ((monthCounts[m] || 0) > max) max = monthCounts[m]; });
    var w = 1000, h = 140, padL = 8, padR = 8, padT = 12, padB = 28;
    var slot = (w - padL - padR) / months.length;
    var barW = Math.max(4, Math.min(28, slot * 0.62));
    var partsSvg = ['<svg viewBox="0 0 ' + w + " " + h + '" role="img">'];
    months.forEach(function (m, i) {
      var c = monthCounts[m] || 0;
      var bh = c === 0 ? 0 : Math.max(4, (c / max) * (h - padT - padB));
      var x = padL + i * slot + (slot - barW) / 2;
      var y = h - padB - bh;
      partsSvg.push('<rect class="' + (c ? "col" : "col-muted") + '" x="' + x + '" y="' + y + '" width="' + barW + '" height="' + (c ? bh : 3) + '" rx="3"></rect>');
      var show = months.length <= 12 || i === 0 || i === months.length - 1 || m.endsWith("-01") || m.endsWith("-07");
      if (show) {
        var label = isZh() ? (Number(m.slice(5, 7)) + "月") : m.slice(5, 7);
        if (m.endsWith("-01") || months.length > 12) label = isZh() ? m.slice(0, 4) + "/" + Number(m.slice(5, 7)) : m.slice(2, 4) + "/" + m.slice(5, 7);
        partsSvg.push('<text class="axis" x="' + (x + barW / 2) + '" y="' + (h - 8) + '" text-anchor="middle">' + esc(label) + "</text>");
      }
    });
    partsSvg.push("</svg>");
    return partsSvg.join("");
  }
  function renderSettings() {
    var root = document.getElementById("view-settings");
    var s = state.settings;
    var html = '<div class="view-inner">';
    html += '<div class="section-title">' + esc(t("settings.language")) + '</div><div class="group">';
    html += settingRow("lang", "en", t("settings.lang.en"), s.lang === "en");
    html += settingRow("lang", "zh-Hant", t("settings.lang.zh"), s.lang === "zh-Hant");
    html += "</div>";
    html += '<div class="section-title">' + esc(t("settings.currency")) + '</div><div class="group">';
    html += '<div class="field"><span class="field-label">' + esc(t("settings.currency")) + '</span><select id="set-currency">';
    CURRENCIES.forEach(function (c) {
      html += '<option value="' + c + '"' + (s.currency === c ? " selected" : "") + ">" + c + "</option>";
    });
    html += "</select></div></div>";
    html += '<div class="section-title">' + esc(t("settings.tier")) + '</div><div class="group">';
    html += '<div class="field"><span class="field-label">' + esc(t("settings.tier")) + '</span><select id="set-tier">';
    html += '<option value="">' + esc(t("settings.none")) + "</option>";
    TIERS.forEach(function (tier) {
      html += '<option value="' + tier + '"' + (s.currentTier === tier ? " selected" : "") + ">" + esc(tierName(tier)) + "</option>";
    });
    html += "</select></div></div>";
    html += '<div class="section-title">' + esc(t("settings.spendGoal")) + '</div><div class="group">';
    html += '<div class="field"><span class="field-label">' + esc(t("settings.targetYear")) + '</span><input type="number" id="set-year" min="2000" max="2100" value="' + esc(s.targetYear) + '"></div>';
    html += '<div class="field"><span class="field-label">' + esc(t("settings.targetSpend")) + '</span><input type="number" id="set-target" min="0" step="1" inputmode="decimal" value="' + esc(s.targetSpend == null ? "" : s.targetSpend) + '"></div>';
    html += "</div><p class=\"foot-note\">" + esc(t("settings.targetSpendHint")) + "</p>";
    html += '<div class="section-title">' + esc(t("settings.custom")) + "</div>";
    if (!state.customLounges.length) {
      html += '<div class="group"><div class="row"><div class="row-main"><p class="row-sub" style="margin:0">' + esc(t("settings.customEmpty")) + "</p></div></div></div>";
    } else {
      html += '<div class="group">';
      state.customLounges.forEach(function (l) {
        html += '<button type="button" class="row" data-edit-custom="' + esc(l.id) + '"><div class="row-main"><p class="row-title">' + esc(loungeName(l)) + '</p><p class="row-sub">' +
          esc(l.airport + (cityName(l) ? " · " + cityName(l) : "")) + "</p></div>" + chevron() + "</button>";
      });
      html += "</div>";
    }
    html += '<div class="cta-row"><button type="button" class="cta secondary" data-action="add-custom">' + esc(t("visits.custom")) + "</button></div>";
    html += '<div class="section-title">' + esc(t("settings.data")) + '</div><div class="group">';
    html += '<button type="button" class="row" data-action="export"><div class="row-main"><p class="row-title">' + esc(t("settings.export")) + "</p></div>" + chevron() + "</button>";
    html += '<button type="button" class="row" data-action="import"><div class="row-main"><p class="row-title">' + esc(t("settings.import")) + "</p></div>" + chevron() + "</button>";
    html += '<button type="button" class="row" data-action="clear"><div class="row-main"><p class="row-title" style="color:var(--danger)">' + esc(t("settings.clear")) + "</p></div></button>";
    html += "</div>";
    html += '<div class="section-title">' + esc(t("settings.about")) + "</div>";
    html += '<p class="foot-note">' + esc(t("settings.aboutBody")) + "</p>";
    html += '<p class="foot-note">' + esc(t("settings.presetCount", { n: presets().length })) + "</p>";
    html += '<input type="file" id="import-file" accept="application/json,.json" hidden>';
    html += "</div>";
    root.innerHTML = html;
    root.querySelector("#set-currency").addEventListener("change", function (e) { state.settings.currency = e.target.value; save(); });
    root.querySelector("#set-tier").addEventListener("change", function (e) { state.settings.currentTier = e.target.value; save(); });
    root.querySelector("#set-year").addEventListener("change", function (e) {
      var y = parseInt(e.target.value, 10);
      if (y >= 2000 && y <= 2100) { state.settings.targetYear = y; save(); }
    });
    root.querySelector("#set-target").addEventListener("change", function (e) {
      var v = e.target.value;
      state.settings.targetSpend = v === "" ? null : (isFinite(Number(v)) && Number(v) >= 0 ? Number(v) : null);
      save();
    });
  }
  function settingRow(kind, value, label, on) {
    return '<button type="button" class="row" data-set-' + kind + '="' + esc(value) + '"><div class="row-main"><p class="row-title">' + esc(label) + "</p></div>" +
      (on ? '<span class="badge badge-business">✓</span>' : "") + "</button>";
  }
  function exportJson() {
    var payload = {
      app: APP_ID,
      exportedAt: nowIso(),
      data: { version: 1, visits: state.visits, spends: state.spends, customLounges: state.customLounges, settings: state.settings }
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cx-lounge-tracker-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast(t("settings.exported"));
  }
  function importJsonFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var payload = JSON.parse(String(reader.result || ""));
        var data = payload && payload.data ? payload.data : payload;
        if (payload && payload.app && payload.app !== APP_ID) throw new Error("bad app");
        if (!data || typeof data !== "object") throw new Error("bad");
        if (!confirm(t("settings.importConfirm"))) return;
        state = migrate(data);
        save();
        render();
        toast(t("settings.imported"));
      } catch (err) {
        toast(t("settings.importBad"));
      }
    };
    reader.readAsText(file);
  }
  function clearAll() {
    if (!confirm(t("settings.clearConfirm"))) return;
    var langKeep = state.settings.lang;
    var curKeep = state.settings.currency;
    state = defaultState();
    state.settings.lang = langKeep;
    state.settings.currency = curKeep;
    save();
    render();
    toast(t("settings.cleared"));
  }
  function openSheet(opts) {
    var root = document.getElementById("sheet-root");
    var backdrop = document.createElement("div");
    backdrop.className = "sheet-backdrop";
    var sheet = document.createElement("div");
    sheet.className = "sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.innerHTML =
      '<div class="sheet-handle"></div><div class="sheet-bar">' +
        '<button type="button" class="sheet-link muted" data-sheet-close>' + esc(t("common.cancel")) + "</button>" +
        "<h2>" + esc(opts.title || "") + "</h2>" +
        (opts.hideSave ? '<span class="sheet-link muted" style="min-width:64px"></span>' :
          '<button type="button" class="sheet-link" data-sheet-save>' + esc(opts.saveLabel || t("common.save")) + "</button>") +
      '</div><div class="sheet-body">' + (opts.body || "") + "</div>";
    root.appendChild(backdrop);
    root.appendChild(sheet);
    sheetStack.push({ backdrop: backdrop, sheet: sheet });
    backdrop.addEventListener("click", closeSheet);
    sheet.querySelector("[data-sheet-close]").addEventListener("click", closeSheet);
    var saveBtn = sheet.querySelector("[data-sheet-save]");
    if (saveBtn) saveBtn.addEventListener("click", function () {
      if (!opts.onSave || opts.onSave(sheet) !== false) closeSheet();
      if (opts.onSave) render();
    });
    if (opts.onMount) opts.onMount(sheet);
  }
  function closeSheet() {
    var handle = sheetStack.pop();
    if (!handle) return;
    handle.backdrop.remove();
    handle.sheet.remove();
  }
  var DELETE_WIDTH = 88;
  function closeAllSwipes() {
    document.querySelectorAll(".swipe-row.is-open .swipe-front, .swipe-row.is-swiping .swipe-front").forEach(function (front) {
      front.style.transform = "";
      front.style.transition = "";
    });
    document.querySelectorAll(".swipe-row.is-open, .swipe-row.is-swiping").forEach(function (row) {
      row.classList.remove("is-open");
      row.classList.remove("is-swiping");
    });
    swipeOpen = null;
  }
  function bindCalendarSwipe(wrap) {
    if (!wrap) return;
    var startX = 0, startY = 0, axis = null, tracking = false;
    wrap.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      tracking = true;
      axis = null;
      startX = e.clientX;
      startY = e.clientY;
    });
    wrap.addEventListener("pointermove", function (e) {
      if (!tracking) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (!axis) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        axis = Math.abs(dx) > Math.abs(dy) * 1.1 ? "h" : "v";
      }
      if (axis === "h") {
        e.preventDefault();
        suppressClick = true;
      }
    }, { passive: false });
    function endCal(e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - startX;
      if (axis === "h" && Math.abs(dx) > 50) {
        shiftCalendar(dx < 0 ? 1 : -1);
      }
      setTimeout(function () { suppressClick = false; }, 0);
    }
    wrap.addEventListener("pointerup", endCal);
    wrap.addEventListener("pointercancel", function () { tracking = false; axis = null; });
  }
  function bindSwipeRows(root) {
    if (!root) return;
    root.querySelectorAll(".swipe-row").forEach(function (row) {
      var front = row.querySelector(".swipe-front");
      if (!front) return;
      var startX = 0, startY = 0, axis = null, tracking = false, lastX = 0, opened = false, pid = 0;
      function currentOpen() {
        return row.classList.contains("is-open");
      }
      function snap(open, instantaneous) {
        front.style.transition = instantaneous ? "none" : "transform 0.22s ease";
        if (open) {
          if (swipeOpen && swipeOpen !== row) closeAllSwipes();
          row.classList.add("is-open");
          row.classList.remove("is-swiping");
          front.style.transform = "translateX(-" + DELETE_WIDTH + "px)";
          swipeOpen = row;
        } else {
          row.classList.remove("is-open");
          row.classList.remove("is-swiping");
          front.style.transform = "translateX(0)";
          if (swipeOpen === row) swipeOpen = null;
        }
      }
      front.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        tracking = true;
        axis = null;
        opened = currentOpen();
        startX = e.clientX;
        startY = e.clientY;
        lastX = opened ? -DELETE_WIDTH : 0;
        pid = e.pointerId;
      });
      front.addEventListener("pointermove", function (e) {
        if (!tracking) return;
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        if (!axis) {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? "h" : "v";
          if (axis === "h") {
            try { front.setPointerCapture(pid); } catch (err) {}
            if (swipeOpen && swipeOpen !== row) closeAllSwipes();
            row.classList.add("is-swiping");
            front.style.transition = "none";
          }
        }
        if (axis !== "h") return;
        e.preventDefault();
        suppressClick = true;
        var base = opened ? -DELETE_WIDTH : 0;
        var x = base + dx;
        if (x > 0) x = x * 0.2;
        if (x < -DELETE_WIDTH) x = -DELETE_WIDTH + (x + DELETE_WIDTH) * 0.35;
        lastX = x;
        front.style.transform = "translateX(" + x + "px)";
      }, { passive: false });
      function endSwipe(e) {
        if (!tracking) return;
        tracking = false;
        if (axis !== "h") {
          row.classList.remove("is-swiping");
          setTimeout(function () { suppressClick = false; }, 0);
          return;
        }
        var dx = e.clientX - startX;
        var width = row.getBoundingClientRect().width || 360;
        var abs = Math.abs(lastX);
        /* Full swipe past ~55% of the row (or 160px) deletes. */
        if (lastX < -Math.min(width * 0.55, 200) && lastX < -DELETE_WIDTH - 24) {
          var visitId = row.getAttribute("data-swipe") || "";
          if (visitId.indexOf("visit:") === 0) deleteVisitWithUndo(visitId.slice(6));
          else if (visitId.indexOf("spend:") === 0) deleteSpendWithUndo(visitId.slice(6));
          return;
        }
        snap(lastX < -DELETE_WIDTH * 0.45 || (opened && dx < 20));
        setTimeout(function () { suppressClick = false; }, 0);
      }
      front.addEventListener("pointerup", endSwipe);
      front.addEventListener("pointercancel", function () {
        if (!tracking) return;
        tracking = false;
        snap(currentOpen());
        row.classList.remove("is-swiping");
      });
    });
  }
  function deleteVisitWithUndo(id) {
    var rec = state.visits.find(function (x) { return x.id === id; });
    if (!rec) return;
    state.visits = state.visits.filter(function (x) { return x.id !== id; });
    save();
    closeAllSwipes();
    render();
    showUndoToast(t("visits.deletedUndo"), function () {
      state.visits.push(rec);
      save();
      render();
    });
  }
  function deleteSpendWithUndo(id) {
    var rec = state.spends.find(function (x) { return x.id === id; });
    if (!rec) return;
    state.spends = state.spends.filter(function (x) { return x.id !== id; });
    save();
    closeAllSwipes();
    render();
    showUndoToast(t("visits.deletedUndo"), function () {
      state.spends.push(rec);
      save();
      render();
    });
  }
  function showUndoToast(message, onUndo) {
    var root = document.getElementById("toast-root");
    if (!root) return;
    root.innerHTML = "";
    if (undoTimer) clearTimeout(undoTimer);
    var el = document.createElement("div");
    el.className = "toast toast-action";
    el.innerHTML = "<span>" + esc(message) + '</span><span class="toast-dot" aria-hidden="true">·</span><button type="button" class="toast-undo">' + esc(t("common.undo")) + "</button>";
    root.appendChild(el);
    function dismiss() {
      el.remove();
      undoTimer = 0;
    }
    el.querySelector(".toast-undo").addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (undoTimer) clearTimeout(undoTimer);
      dismiss();
      if (onUndo) onUndo();
    });
    undoTimer = setTimeout(dismiss, 5000);
  }
  function toast(msg) {
    var root = document.getElementById("toast-root");
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }
  function onClick(e) {
    if (suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    var delV = e.target.closest("[data-delete-visit]");
    if (delV) {
      e.preventDefault();
      deleteVisitWithUndo(delV.getAttribute("data-delete-visit"));
      return;
    }
    var delS = e.target.closest("[data-delete-spend]");
    if (delS) {
      e.preventDefault();
      deleteSpendWithUndo(delS.getAttribute("data-delete-spend"));
      return;
    }
    var nav = e.target.closest("[data-cal-nav]");
    if (nav) {
      shiftCalendar(Number(nav.getAttribute("data-cal-nav")));
      return;
    }
    if (e.target.closest("[data-cal-today]")) { goCalToday(); return; }
    if (e.target.closest("[data-cal-show-month]")) {
      selectedYmd = null;
      renderVisits();
      return;
    }
    var dayBtn = e.target.closest("[data-cal-day]");
    if (dayBtn) {
      toggleCalDay(dayBtn.getAttribute("data-cal-day"));
      return;
    }
    /* Tapping an already-open swipe row (not Delete) closes it instead of editing. */
    var openRow = e.target.closest(".swipe-row.is-open");
    if (openRow && !e.target.closest(".swipe-delete")) {
      closeAllSwipes();
      return;
    }
    if (swipeOpen && !e.target.closest(".swipe-row.is-open") && !e.target.closest(".swipe-delete")) {
      closeAllSwipes();
      /* Fall through so a clean tap on another control still works, except another row
         is allowed to open edit below. */
    }
    var tab = e.target.closest(".tab");
    if (tab) { setTab(tab.getAttribute("data-tab")); return; }
    if (e.target.closest("#fab-add")) {
      if (currentTab === "visits") openVisitSheet();
      if (currentTab === "cost") openSpendSheet();
      return;
    }
    var ev = e.target.closest("[data-edit-visit]");
    if (ev) {
      var visit = state.visits.find(function (x) { return x.id === ev.getAttribute("data-edit-visit"); });
      if (visit) openVisitSheet(visit);
      return;
    }
    var es = e.target.closest("[data-edit-spend]");
    if (es) {
      var spend = state.spends.find(function (x) { return x.id === es.getAttribute("data-edit-spend"); });
      if (spend) openSpendSheet(spend);
      return;
    }
    var act = e.target.closest("[data-action]");
    if (act) {
      var a = act.getAttribute("data-action");
      if (a === "add-visit") openVisitSheet();
      if (a === "add-spend") openSpendSheet();
      if (a === "add-custom") openCustomLoungeSheet(null);
      if (a === "export") exportJson();
      if (a === "import") document.getElementById("import-file").click();
      if (a === "clear") clearAll();
      return;
    }
    var langBtn = e.target.closest("[data-set-lang]");
    if (langBtn) {
      state.settings.lang = langBtn.getAttribute("data-set-lang");
      save();
      render();
      return;
    }
    var yearBtn = e.target.closest("[data-stats-year]");
    if (yearBtn) {
      document.getElementById("view-stats").dataset.year = yearBtn.getAttribute("data-stats-year");
      renderStats();
      return;
    }
    var customBtn = e.target.closest("[data-edit-custom]");
    if (customBtn) {
      var cl = state.customLounges.find(function (x) { return x.id === customBtn.getAttribute("data-edit-custom"); });
      if (cl) openCustomLoungeSheet(null, cl);
    }
  }
  function init() {
    load();
    document.getElementById("app").addEventListener("click", onClick);
    window.addEventListener("scroll", function () {
      if (swipeOpen) closeAllSwipes();
    }, { passive: true });
    document.addEventListener("change", function (e) {
      if (e.target && e.target.id === "import-file") {
        importJsonFile(e.target.files && e.target.files[0]);
        e.target.value = "";
      }
    });
    render();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then(function (reg) {
        if (reg && reg.update) reg.update();
      }).catch(function () {});
      if (!window.__cxSwReloadBound) {
        window.__cxSwReloadBound = true;
        navigator.serviceWorker.addEventListener("controllerchange", function () {
          if (window.__cxSwReloading) return;
          window.__cxSwReloading = true;
          location.reload();
        });
      }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__cxLoungeTracker = {
    load: load,
    getState: function () { return state; },
    presets: presets,
    computeStats: function () { return computeStats("all"); },
    migrate: migrate,
    formatMoney: function (a, c) { state = state || defaultState(); return formatMoney(a, c); },
    badgeIcon: badgeIcon,
    badgeDefs: function (u, v, s) { return badgeDefs(u || {}, v || 0, s || 0); },
    groupByAirport: groupByAirport,
    t: t
  };
})();
