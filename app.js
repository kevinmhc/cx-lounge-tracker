/* Loungely — all user data stays in localStorage. */
(function () {
  "use strict";

  const brand = { name: "Loungely", tagline: "Make yourself at home." };
  var STORAGE_KEY = "cx-lounge-tracker-v1";
  var APP_ID = "cx-lounge-tracker";
  var CURRENCIES = ["HKD", "USD", "JPY", "CNY", "GBP", "EUR", "CAD", "SGD", "THB", "TWD", "AUD"];
  const cathay = window.LOUNGELY_PROGRAMMES?.find(p => p.name === "Cathay");
  var CABINS = ["First", "Business", "Premium Economy", "Economy"];

  var I18N = {
    en: {
      "app.name": brand.name,
      "tab.visits": "Visits",
      "tab.cost": "Cost",
      "tab.stats": "Insights",
      "tab.settings": "Settings",
      "visits.title": "Visits",
      "visits.empty.title": "No visits yet",
      "visits.empty.body": "Log a lounge visit and start your collection.",
      "visits.empty.cta": "Log a visit",
      "visits.add": "Log visit",
      "visits.edit": "Edit visit",
      "visits.lounge": "Lounge",
      "visits.pickLounge": "Choose a lounge",
      "visits.date": "Date",
      "visits.flight": "Flight no.",
      "visits.cabin": "Cabin",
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
      "cost.title": "Lounge Cost",
      "cost.empty.title": "No spend logged",
      "cost.empty.body": "Add the cost of obtaining your membership to see your average per visit.",
      "cost.empty.cta": "Add spend",
      "cost.add": "Add spend",
      "cost.edit": "Edit spend",
      "cost.total": "Annual acquisition cost",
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
      "stats.title": "Insights",
      "stats.empty": "Log a visit to unlock your insights.",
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
      "settings.aboutBody": "The preset collection covers known Cathay Pacific lounges. You can add personal lounges. All of your visits, spend and notes stay in this browser (localStorage). Nothing is uploaded. Export a JSON backup if you switch phones. No passport, membership or card details are stored in the app itself.",
      "settings.presetCount": "{n} Cathay lounges are preset, including closed lounges and JFK Terminal 6.",
      "settings.exported": "Backup downloaded",
      "settings.imported": "Backup restored",
      "settings.importBad": "That file doesn’t look like a tracker backup.",
      "settings.cleared": "All data cleared",
      "settings.clearConfirm": "Reset live data, memberships and preferences? Recovery copies and original v1 data will remain.",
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
      "cabin.Economy": "Economy",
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
    "app.name": brand.name,
    "tab.visits": "到訪",
    "tab.cost": "成本",
    "tab.stats": "回顧",
    "tab.settings": "設定",
    "visits.title": "到訪記錄",
    "visits.empty.title": "尚未有到訪記錄",
    "visits.empty.body": "先記一筆貴賓室到訪，開始你的收集。",
    "visits.empty.cta": "記錄到訪",
    "visits.add": "記錄到訪",
    "visits.edit": "編輯到訪",
    "visits.lounge": "貴賓室",
    "visits.pickLounge": "選擇貴賓室",
    "visits.date": "日期",
    "visits.flight": "航班編號",
    "visits.cabin": "機艙等級",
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
    "cost.title": "貴賓室成本",
    "cost.empty.title": "尚未有花費記錄",
    "cost.empty.body": "記錄取得會籍的成本，即可查看每次到訪的平均成本。",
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
    "stats.title": "回顧",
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
    "settings.presetCount": "已預設 {n} 間國泰貴賓室，包括已關閉的貴賓室及紐約 JFK 6 號航廈貴賓室。",
    "settings.exported": "已下載備份",
    "settings.imported": "已還原備份",
    "settings.importBad": "這個檔案不像本應用的備份。",
    "settings.cleared": "已清除所有資料",
    "settings.clearConfirm": "重設所有記錄、會籍及偏好設定嗎？還原副本及原有 v1 資料會保留。",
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
    "cabin.Economy": "經濟艙",
    "cabin.Transit": "過境",
    "cabin.Other": "其他",
    "status.closed": "已關閉",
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

  const zhV2 = {
    "Visits": "到訪次數",
    "Lounges": "貴賓室",
    "Airports": "機場",
    "New": "新收藏",
    "Your journey": "年度旅程",
    "Cathay": "國泰",
    "Personal": "個人",
    "＋  Log a Lounge Visit": "＋  記錄到訪",
    "Timeline": "時間軸",
    "Calendar": "月曆",
    "Consider exporting a backup in Settings.": "建議到「設定」匯出備份。",
    "Your first visit will appear here.": "首次到訪記錄將顯示於此。",
    "Notes & ratings": "備註及評分",
    "Access": "進入方式",
    "Recent & favourites": "最近到訪及最愛",
    "Access method": "進入方式",
    "Unknown": "未知",
    "Airline membership": "航空公司會籍",
    "Cabin entitlement": "機艙等級權益",
    "Credit card": "信用卡",
    "Lounge membership programme": "貴賓室會籍",
    "Paid access": "付費入場",
    "Guest invitation": "受邀賓客",
    "Other": "其他",
    "Unknown / other": "未知／其他",
    "Guests": "同行賓客人數",
    "Membership provided guest access": "同行賓客使用此會籍入場",
    "Cabin": "機艙等級",
    "overall": "整體體驗",
    "food": "餐飲",
    "ambience": "環境",
    "shower": "淋浴設施",
    "Collection": "收藏系列",
    "Lounge Passport": "貴賓室護照",
    "Active network completion": "開放中貴賓室收藏進度",
    "Only known open lounges in this collection count toward completion. Closed, unavailable and future lounges are excluded. Lifetime includes all recorded IDs.": "進度只計算此系列已知開放中的貴賓室，不包括已關閉、暫停開放及尚未開幕的地點。歷來收藏包括所有曾到訪的貴賓室。",
    "Airport": "機場",
    "All airports": "所有機場",
    "All": "全部",
    "Visited": "已到訪",
    "To Explore": "待探索",
    "No matching lounges": "沒有符合條件的貴賓室",
    "Add personal lounge": "新增個人貴賓室",
    "Operator": "營運商",
    "Personal collection name": "個人收藏系列名稱",
    "Category": "類別",
    "Status": "營運狀態",
    "open": "開放中",
    "closed": "已關閉",
    "temporarily unavailable": "暫停開放",
    "opening-soon": "即將開幕",
    "First visit": "首次到訪",
    "Latest visit": "最近到訪",
    "Lifetime visits": "歷來到訪次數",
    "Remove favourite": "從最愛移除",
    "Mark favourite": "加入最愛",
    "Personal entry": "個人記錄",
    "Cathay sources · 1 Dec 2026": "國泰資料來源 · 2026 年 12 月 1 日",
    "Membership": "會籍",
    "Programme": "會籍計劃",
    "Tier or name": "級別或名稱",
    "Qualification start · optional": "資格累積開始日（選填）",
    "Qualification end · optional": "資格累積結束日（選填）",
    "Valid from": "生效日期",
    "Expiry": "到期日期",
    "Reporting currency": "報表貨幣",
    "Target per visit": "每次目標成本",
    "Incremental acquisition cost": "取得會籍的額外成本",
    "Keep the original currency or add a cycle": "請保留原有貨幣或新增會籍週期",
    "Check programme, dates, costs and positive target": "請檢查會籍、日期及成本。目標必須大於零。",
    "Reassign visits outside these dates first": "請先重新分配有效期以外的到訪記錄",
    "Overlapping visits will be excluded until assigned. Continue?": "重疊期間的到訪須先指定會籍才會計算。繼續嗎？",
    "＋ Add membership": "＋ 新增會籍",
    "Add membership": "新增會籍",
    "Edit membership": "編輯會籍",
    "Add a membership to allocate acquisition costs across lounge visits. Select an existing transaction to assign it.": "新增會籍後，即可按到訪次數分攤取得會籍的成本。選擇現有交易即可指定會籍。",
    "Average cost per lounge visit": "每次到訪平均成本",
    "Membership acquisition cost": "取得會籍總成本",
    "No entries": "尚無記錄",
    "Eligible visits": "合資格到訪次數",
    "After next visit": "下次到訪後的平均成本",
    "Additional visits needed": "尚需到訪次數",
    "Total needed": "所需總次數",
    "Acquisition cost allocation only. Excludes admission fees and wider membership benefits.": "只反映取得會籍的成本分攤，並非實際入場費或整體會籍回報。",
    "Counts visits explicitly assigned to this cycle via airline, card or lounge membership. Confirmed guests count only for beneficiary cost.": "只計算已指定此週期並透過航空會籍、信用卡或貴賓室會籍入場的記錄。已確認的賓客只計入每名受惠者成本。",
    "Counts visits within validity except those assigned elsewhere or awaiting overlap review.": "計算有效期內所有到訪，已指定其他會籍或尚待確認的重疊記錄除外。",
    "All visits": "所有到訪",
    "Attributed": "會籍到訪",
    "Beneficiaries": "受惠人次",
    "Review attribution": "確認到訪所屬會籍",
    "Cost dilution": "平均成本變化",
    "Expiry estimate": "到期預測",
    "Expected additional visits": "預計額外到訪次數",
    "Projected visits": "預計總次數",
    "Estimated final average": "預計最終平均成本",
    "Cycle comparison": "會籍週期比較",
    "＋ Add acquisition cost": "＋ 新增會籍成本",
    "Annual spend · legacy target": "年度開支及原有目標",
    "Unassigned": "未分配",
    "Check conversion and membership": "請檢查換算金額及所屬會籍",
    "Enter a whole visit count": "請輸入非負整數次數",
    "Outside assigned membership. Clear the assignment?": "日期不在所屬會籍有效期內。清除會籍分配嗎？",
    "Choose a membership valid on this date": "請選擇當日有效的會籍",
    "Guests must be a non-negative whole number": "賓客人數必須是非負整數",
    "Insights": "回顧",
    "Year": "年份",
    "all": "所有年份",
    "Visit highlights": "到訪摘要",
    "Favourites": "最愛",
    "Membership utilisation · full cycles": "會籍使用情況（完整週期）",
    "Lounge Wrapped": "年度貴賓室回顧",
    "Show top lounge and awards": "顯示最常到訪的貴賓室及成就",
    "Include selected cycle average": "顯示所選會籍週期的平均成本",
    "Download PNG": "下載 PNG 圖片",
    "Share image": "分享圖片",
    "Lounge visits": "到訪次數",
    "Most visited": "最常到訪",
    "Download available": "可下載圖片",
    "Export original v1": "匯出原有 v1 資料",
    "Export pre-restore copy": "匯出還原前的副本",
    "Export current raw data": "匯出目前原始資料",
    "Settings": "設定",
    "Appearance": "外觀",
    "System": "跟隨系統",
    "Light": "淺色",
    "Dark": "深色",
    "Tracking": "記錄模式",
    "Essential": "基本",
    "Advanced": "進階",
    "Default access": "預設進入方式",
    "No default": "不設預設會籍",
    "Manage memberships": "管理會籍",
    "Backup & restore": "備份及還原",
    "Last confirmed export": "上次確認匯出日期",
    "Monthly reminder": "每月提醒",
    "Off": "關閉",
    "On": "開啟",
    "Preferences · v2.4": "偏好設定 · v2.4",
    "Did the backup finish downloading?": "備份已完成下載嗎？",
    "Replace all data and settings? Visits / custom lounges / costs / memberships": "取代所有資料及設定嗎？到訪／自訂貴賓室／成本／會籍"
  };
  function copy(en, zh) { return isZh() ? zh : en; }
  function L(key) {
    if (key === "open" && !isZh()) return "Open";
    return isZh() && Object.hasOwn(zhV2,key) ? zhV2[key] : key;
  }
  function collectionLabel(name="Cathay"){
    if(name.startsWith("Personal · "))return L("Personal")+name.slice(8);
    return L(name);
  }
  function lang() {
    return (state && state.settings && state.settings.lang) === "zh-Hant" ? "zh-Hant" : "en";
  }
  function t(key, vars) {
    const labels={"tab.passport":["Passport","護照"]}
    if(labels[key])return labels[key][+isZh()]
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
  const liveKey = "cx-lounge-tracker-v2",
    previousKey = liveKey + "-previous";
  let snapshot;
  function migrate(data) {
    return Tracker.migrate(data, defaultState().settings, presets());
  }
  function load() {
    snapshot = localStorage.getItem(liveKey);
    const original = snapshot ?? localStorage.getItem(STORAGE_KEY);
    state = migrate(original === null ? defaultState() : JSON.parse(original));
    if (snapshot === null) persist(state);
    return state;
  }
  // Validate the actual serialized payload and check for another tab's write
  // before touching either storage slot. Publish in memory only after setItem.
  function persist(candidate, backup = false) {
    const raw = JSON.stringify(candidate);
    migrate(JSON.parse(raw));
    if (localStorage.getItem(liveKey) !== snapshot) throw Error("Stale data");
    let prior;
    if (backup) {
      prior = localStorage.getItem(previousKey);
      localStorage.setItem(previousKey, snapshot);
    }
    try {
      localStorage.setItem(liveKey, raw);
    } catch (error) {
      if (backup) {
        if (prior === null) localStorage.removeItem(previousKey);
        else localStorage.setItem(previousKey, prior);
      }
      throw error;
    }
    if (snapshot && candidate.settings.daily === true && raw!==snapshot) captureHistory(snapshot);
    snapshot = raw;
    state = candidate;
  }
  function save(candidate = state, backup = false) {
    try {
      persist(candidate, backup);
      return true;
    } catch {
      state = JSON.parse(snapshot);
      if (!sheetStack.length) render();
      alert(
        copy(
          "Save failed. Check free space or reload if another window changed your data. Your saved records were not replaced.",
          "無法儲存。請檢查可用空間，如其他視窗已更改資料請重新載入。原有記錄未被取代。",
        ),
      );
      return false;
    }
  }
  function exportRaw(key) {
    if (![STORAGE_KEY, previousKey, liveKey].includes(key)) return;
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) throw Error();
      const url = URL.createObjectURL(new Blob([raw], { type: "application/json" }));
      download(url, key + ".json");
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      alert(
        copy(
          "Cannot read this copy. Check browser storage permissions and retry.",
          "無法讀取此副本。請檢查瀏覽器儲存權限後再試。",
        ),
      );
    }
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
      status: v.status||"open",
      operator:v.operator||"",
      collection:v.collection||"",
      custom: true
    };
  }
  function uid() { return "id_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8); }
  function nowIso() { return new Date().toISOString(); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function todayYmd() { return Tracker.localDate(); }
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
  function pickerLabel(l, grouped = false) {
    const name = stripCornerQuotes(isZh() ? (l.nameZh || l.name) : l.name);
    const short = l.id === "lhr-business" || l.id === "lhr-first"
      ? name.replace(/^(Cathay Pacific |國泰航空)/, "") : name;
    return grouped ? short : l.airport + " • " + short;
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
    return '<span class="badge ' + kind + '">' + esc(l.status==="temporarily unavailable"?L(l.status):t("status."+l.status)) + "</span>";
  }
  function chevron() {
    return '<span class="chevron" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></span>';
  }
  function plusSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  }
  function tierName(tier) {
    if (!tier) return t("settings.none");
    if (isZh()) return ({ Green: "綠卡", Silver: "銀卡", Gold: "金卡", Diamond: "鑽石卡", "Diamond Exec": "鑽石行政卡", "Diamond Plus": "鑽石尊尚卡" })[tier] || tier;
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
    document.querySelector(".tabbar").setAttribute("aria-label",isZh()?"主選單":"Main");
    document.querySelectorAll(".tab").forEach(function (btn) {
      var label = btn.querySelector(".tab-label");
      if(btn.dataset.tab===currentTab)btn.setAttribute("aria-current","page");else btn.removeAttribute("aria-current")
      if (label) label.textContent = t("tab." + btn.getAttribute("data-tab"));
    });
    var action = document.getElementById("fab-add");
    if (!action) return;
    if (currentTab === "cost"&&!current()) {
      action.classList.remove("hidden");
      action.innerHTML = plusSvg();
      action.setAttribute("aria-label", t("plus"));
    } else {
      action.classList.add("hidden");
      action.innerHTML = "";
    }
  }
  function render() {
    document.documentElement.dataset.theme=state.settings.theme==="Dark"||(!["Light","Dark"].includes(state.settings.theme)&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"
    updateChrome();
    if(currentTab==="passport")passport();
    if (currentTab === "visits") renderVisits();
    if (currentTab === "cost") renderCost();
    if (currentTab === "stats") renderStats();
    if (currentTab === "settings") renderSettings();
    syncTour();
  }
  function visitsSorted(includeFuture=false) {
    return (includeFuture ? state.visits.slice() : Tracker.actual(state.visits)).sort(function (a, b) {
      if (a.date === b.date) return (b.createdAt || "").localeCompare(a.createdAt || "");
      return b.date.localeCompare(a.date);
    });
  }
  function ensureCalState() {
    if (calCursor) return;
    var today = todayYmd();
    calCursor = today.slice(0, 7);
    selectedYmd = null;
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
    Tracker.actual(state.visits).forEach(function (v) {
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
    const lounge = getLounge(v.loungeId);
    const date = parseYmd(v.date);
    const weekday = date.toLocaleDateString(isZh() ? "zh-HK" : "en-GB", {weekday:"short"});
    const future = v.date > todayYmd() ? copy("Future · excluded","未來日期 · 未計入") : "";
    const name = loungeName(lounge);
    const airport = lounge?.airport;
    const preset = lounge && lounge.custom === false;
    const outport = preset && airport !== "HKG";
    const title = outport ? cityName(lounge) : preset ? mostLoungeDisplay(lounge).title : name;
    const place = outport ? copy("Cathay Lounge", "國泰貴賓室") : cityName(lounge);
    const category = lounge?.class ? classLabel(lounge.class) : "";
    const details = [future, place, category, v.flightNo].filter(Boolean).join(" · ");
    const description = [formatDate(v.date),name].join(" · ");
    return `<div class="swipe-row" data-swipe="visit:${esc(v.id)}">
      <button type="button" class="swipe-delete" data-delete-visit="${esc(v.id)}">${esc(t("common.delete"))}</button>
      <button type="button" class="row swipe-front" data-edit-visit="${esc(v.id)}" aria-description="${esc(description)}">
        <time datetime="${esc(v.date)}"><b>${date.getDate()}</b>${esc(weekday)}</time>
        <div class="row-main"><p class="row-title">${airport ? '<span>'+esc(airport)+'</span> · ' : ""}${esc(title)}</p>
          <p class="row-sub">${esc(details)}</p></div>${chevron()}
      </button></div>`;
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
    var all = visitsSorted(true);
    var html = '<div class="view-inner visits-layout">';
    html+=journey(Tracker.actual(all))
    const future = all.filter((v) => v.date > today);
    if (future.length)
      html +=
        '<details class="future"><summary>' +
        copy("Review future visits", "檢查未來到訪") +
        " · " +
        future.length +
        '</summary><p class="hint">' +
        copy(
          "Excluded from actuals until the visit date. Select a visit to correct it.",
          "到訪日期前不會計入實際次數。選擇記錄可更正日期。",
        ) +
        "</p>" +
        future
          .map((v) => action("future", v.date + " · " + loungeName(getLounge(v.loungeId)), v.id))
          .join("") +
        "</details>";
    if(state.settings.view!=="Calendar"){
      let month=""
      for(const v of all){
        if(month!==v.date.slice(0,7)){
          if(month)html+="</div>"
          month=v.date.slice(0,7)
          html+='<h3>'+esc(formatMonth(month))+'</h3><div class="group">'
        }
        html+=visitRowHtml(v)
      }
      root.innerHTML=html+(month?"</div>":'<p class="hint">' + L("Your first visit will appear here.") + '</p>')+"</div>"
      bindSwipeRows(root)
      return
    }
    html += '<div class="cal-wrap" id="cal-wrap">';
    html += '<div class="cal-head">';
    html += '<button type="button" class="cal-nav" data-cal-nav="-1" aria-label="' + esc(t("visits.calPrev")) + '">' + chevronLeft() + "</button>";
    html += '<button type="button" class="cal-title" data-cal-today aria-label="' + esc(formatMonth(calCursor)+" · "+t("visits.jumpToday")) + '">' + esc(formatMonth(calCursor)) + "</button>";
    html += '<button type="button" class="cal-nav" data-cal-nav="1" aria-label="' + esc(t("visits.calNext")) + '">' + chevronRight() + "</button>";
    html += "</div>";
    html += '<div class="cal-weekdays" aria-hidden="true">';
    weekdayLabels().forEach(function (lab) { html += "<span>" + esc(lab) + "</span>"; });
    html += "</div>";
    html += '<div class="cal-grid" role="group" aria-label="' + esc(formatMonth(calCursor)) + '">';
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
  function openVisitSheet(existing, smartId) {
    var v = existing || { id: "", loungeId: smartId ?? recent()[0]?.id ?? "", date: smartId===undefined && state.settings.view==="Calendar" && selectedYmd || todayYmd(), flightNo: "", cabin: "", notes: "" };
    var l = getLounge(v.loungeId);
    var fl = parseFlightNo(v.flightNo);
    var body = '<div class="group form-group">' +
      fieldRow(t("visits.lounge"), '<button type="button" class="picker-btn' + (l ? "" : " placeholder") + '" id="pick-lounge-btn">' +
        esc(l ? pickerLabel(l) : t("visits.pickLounge")) + "</button>") +
      fieldRow(t("visits.date"), '<input type="date" id="visit-date" value="' + esc(v.date) + '" required>') +
      fieldRow(t("visits.flight"), '<div class="flight-input"><input type="text" id="visit-flight-code" value="' + esc(fl.code) + '" maxlength="3" autocapitalize="characters" autocomplete="off" aria-label="' + esc(isZh() ? "航空公司代號" : "Airline code") + '"><input type="text" id="visit-flight-num" value="' + esc(fl.num) + '" inputmode="numeric" pattern="[0-9]*" maxlength="5" placeholder="123" autocomplete="off" aria-label="' + esc(isZh() ? "航班號碼" : "Flight number") + '"></div>') +
      '<details class="optional"><summary>'+L("Notes & ratings")+' '+(state.settings.advanced?(isZh()?" · 進入方式":" · Access"):"")+'</summary>'+
      visitOptions(v) +
      '<div class="field stacked"><label for="visit-notes">' + esc(t("visits.notes")) + '</label><textarea id="visit-notes" maxlength="500">' + esc(v.notes) + "</textarea></div></details>" +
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
            btn.textContent = picked ? pickerLabel(picked) : t("visits.pickLounge");
            btn.classList.toggle("placeholder", !picked);
          });
        });
        const legacy = sheet.querySelector("#legacy-cabin");
        if (legacy) {
          const cabin = sheet.querySelector("#cabin");
          cabin.addEventListener("change", () => { legacy.hidden = !!cabin.value; });
        }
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

        }
        if (existing) {
          sheet.querySelector("#delete-visit").addEventListener("click", function () {
            state.visits = state.visits.filter(function (x) { return x.id !== v.id; });
            if (!save()) return false;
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
        if (smartId!==undefined && state.visits.some(row=>row.date===date && row.loungeId===loungeId)
            && !confirm(copy("You’ve logged this lounge on this date. Add another visit?","當日已有此貴賓室的記錄。要再新增一次嗎？"))) return false;
        if(date>todayYmd()&&(!existing||date!==v.date)&&!confirm(copy("Save a future visit? It will be excluded from actuals until its date.","儲存未來到訪嗎？到訪日期前不會計入實際次數。")))return false;
        var rec = {
          ...v,...visitValues(sheet,v),id: v.id || uid(),
          loungeId: loungeId,
          date: date,
          flightNo: joinFlightNo(sheet.querySelector("#visit-flight-code").value, sheet.querySelector("#visit-flight-num").value),
          cabin: sheet.querySelector("#cabin").value ||
            (sheet.querySelector("#keep-cabin")?.checked ? v.cabin : ""),
          notes: sheet.querySelector("#visit-notes").value.trim(),
          createdAt: v.createdAt || nowIso(),
          updatedAt: nowIso()
        };
        if(rec.cycle&&!state.cycles.some(c=>c.id===rec.cycle&&Tracker.covers(c,rec))){
          if(!state.settings.advanced&&confirm(L("Outside assigned membership. Clear the assignment?")))rec.cycle=""
          else {toast(L("Choose a membership valid on this date"));return false}
        }
        if(rec.guests!=null&&(!Number.isSafeInteger(rec.guests)||rec.guests<0)){toast(L("Guests must be a non-negative whole number"));return false}
        if (existing) state.visits = state.visits.map(function (x) { return x.id === rec.id ? rec : x; });
        else state.visits.push(rec);
        if (!save()) return false;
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
    if(!q&&recent().length)html+='<h3>' + L("Recent & favourites") + '</h3>'+recent().map(l=>'<button class="row" data-pick="'+esc(l.id)+'">'+esc(pickerLabel(l))+'</button>').join("")
    if (!list.length) html += '<p class="muted">' + esc(t("noMatch")) + "</p>";
    groupByAirport(list).forEach(function (g) {
      var sample = g.lounges[0];
      html += '<div class="airport-label">' + esc(sample.airport + " · " + cityName(sample)) + '</div><div class="group">';
      g.lounges.forEach(function (l) {
        html += '<button type="button" class="row" data-pick="' + esc(l.id) + '"><div class="row-main"><p class="row-title">' + esc(pickerLabel(l, true)) + "</p><p class=\"row-sub\">" +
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
      input("operator","Operator",l.operator)+input("collection","Personal collection name",l.collection)+
      select("status","Status",["open","closed","temporarily unavailable","opening-soon"],l.status)+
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
            if (!save()) return false;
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
          nameZh: name,operator:value("operator"),collection:value("collection"),status:value("status"),
          airport: sheet.querySelector("#c-airport").value.trim().toUpperCase() || "XXX",
          city: sheet.querySelector("#c-city").value.trim(),
          terminal: sheet.querySelector("#c-terminal").value.trim(),
          class: sheet.querySelector("#c-class").value
        });
        if (existing) state.customLounges = state.customLounges.map(function (x) { return x.id === rec.id ? rec : x; });
        else state.customLounges.push(rec);
        if (!save()) return false;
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
  function transactionLabel(row) {
    const cycle = state.cycles.find(c => c.id === row.cycle);
    const parts = [formatDate(row.date), cycleLabel(row.cycle) || L("Unassigned")];
    if (cycle && cycle.currency !== row.currency) {
      const converted = row.unit === cycle.currency && row.equivalent != null;
      parts.push(converted ? cash(cycle, row.equivalent)
        : (isZh() ? "待換算至 " : "Awaiting conversion to ") + cycle.currency);
    }
    return parts.join(" · ");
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
    if (target!=null) {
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
    var html = '<div class="view-inner">' + economics();
    if (!all.length) {
      html += '<div style="height:16px"></div>' + emptyState(t("cost.empty.title"), t("cost.empty.body"), t("cost.empty.cta"), "add-spend");
    } else {
      html += '<div class="section-title">' + esc(t("entries")) + '</div><div class="group">';
      all.forEach(function (s) {
        html += '<div class="swipe-row" data-swipe="spend:' + esc(s.id) + '">' +
          '<button type="button" class="swipe-delete" data-delete-spend="' + esc(s.id) + '">' + esc(t("common.delete")) + "</button>" +
          '<button type="button" class="row swipe-front" data-edit-spend="' + esc(s.id) + '"><div class="row-main"><p class="row-title">' + esc(s.description || "—") + '</p><p class="row-sub">' +
          esc(transactionLabel(s)) + '</p></div><div class="row-meta">' + esc(formatMoney(s.amount, s.currency)) + "</div>" + chevron() + "</button></div>";
      });
      html += "</div>";
    }
    html += "</div>";
    html += '<details class="cost-fold"><summary>'+L("Annual spend · legacy target")+'</summary>'+hero+'</details>';
    if (current()) html += action("remove-cycle",copy("Remove membership","移除會籍"),"","remove-link");
    root.innerHTML = html;
    bindSwipeRows(root);
  }
  function openSpendSheet(existing) {
    var s = existing || { id: "", date: todayYmd(), description: "", amount: "", currency: current()?.currency||state.settings.currency,cycle:current()?.id };
    var curOpts = CURRENCIES.map(function (c) {
      return '<option value="' + c + '"' + (s.currency === c ? " selected" : "") + ">" + c + "</option>";
    }).join("");
    var body = '<div class="group form-group">' +
      fieldRow(t("visits.date"), '<input type="date" id="spend-date" value="' + esc(s.date) + '">') +
      cycleSelect("assignment",s.cycle,"Unassigned")+
      fieldRow(t("cost.desc"), '<input type="text" id="spend-desc" value="' + esc(s.description) + '" placeholder="' + esc(t("cost.descPh")) + '">') +
      fieldRow(t("cost.amount"), '<input type="number" id="spend-amount" inputmode="decimal" step="0.01" min="0" value="' + esc(s.amount === "" ? "" : s.amount) + '">') +
      fieldRow(t("cost.currency"), '<select id="spend-cur">' + curOpts + "</select>") +
      '<label class="control" id="conversion"><span></span><input id="equivalent" type="number" step="any" min="0" inputmode="decimal" value="'+esc(s.equivalent)+'"></label></div>';
    if (existing) {
      body += '<div class="sheet-actions"><button type="button" class="cta danger block" id="delete-spend">' + esc(t("cost.delete")) + "</button></div>";
    }
    openSheet({
      title: existing ? t("cost.edit") : t("cost.add"),
      body: body,
      saveLabel: t("common.save"),
      onMount: function (sheet) {
        function showConversion() {
          const unit = state.cycles.find(c => c.id === value("assignment"))?.currency;
          const field = by("conversion");
          field.hidden = !unit || unit === value("spend-cur");
          by("equivalent").disabled = field.hidden;
          field.querySelector("span").textContent = (isZh() ? "已確認等值金額（選填）· " : "Confirmed equivalent (optional) · ") + (unit || "");
        }
        by("assignment").onchange = by("spend-cur").onchange = showConversion;
        showConversion();
        if (existing) {
          sheet.querySelector("#delete-spend").addEventListener("click", function () {
            state.spends = state.spends.filter(function (x) { return x.id !== s.id; });
            if (!save()) return false;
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
        if (!sheet.querySelector("#spend-amount").value || !description || !date || !isFinite(amount) || amount < 0) { toast(t("common.amountRequired")); return false; }
        var rec = {
          ...s,cycle:value("assignment"),equivalent:by("equivalent").disabled?null:number("equivalent"),unit:state.cycles.find(c=>c.id===value("assignment"))?.currency||"",id: s.id || uid(),
          date: date,
          description: description,
          amount: amount,
          currency: sheet.querySelector("#spend-cur").value,
          createdAt: s.createdAt || nowIso(),
          updatedAt: nowIso()
        };
        if (s.equivalent != null && rec.equivalent == null &&
            !confirm(isZh() ? "移除之前確認的換算金額？" : "Remove the previous confirmed equivalent?")) return false;
        if(rec.equivalent!=null&&(!rec.unit||rec.equivalent<0||rec.currency===rec.unit)){toast(L("Check conversion and membership"));return false}
        if(existing&&rec.equivalent!=null&&(s.unit!==rec.unit||s.amount!==amount||s.currency!==rec.currency)&&!confirm((isZh()?"確認將 ":"Confirm ")+rec.equivalent+" "+rec.unit+(isZh()?" 用於此交易嗎？":" for this transaction?")))return false
        if (existing) state.spends = state.spends.map(function (x) { return x.id === rec.id ? rec : x; });
        else state.spends.push(rec);
        if (!save()) return false;
        toast(t("cost.saved"));
        return true;
      }
    });
  }
  function computeStats(yearFilter,rows) {
    var visits = rows||visitsSorted();
    if (yearFilter && yearFilter !== "all") {
      visits = visits.filter(function (v) { return yearOf(v.date) === String(yearFilter); });
    }
    var loungeCounts = Object.create(null);
    var airportCounts = Object.create(null);
    var monthCounts = {};
    var unique = Object.create(null);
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
      }).sort(function (a, b) { return b.count - a.count || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0); });
    }
    var loungeRank = rank(loungeCounts, function (id) {
      var l = getLounge(id);
      return loungeName(l);
    });
    var airportRank = rank(airportCounts, function (ap) {
      var l = allLounges().find(function (x) { return x.airport === ap; });
      return ap + (cityName(l) ? " · " + cityName(l) : "");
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
      if (knownAirport(l?.airport)) airports[l.airport] = true;
    });
    var outport = Object.keys(uniqueMap).some(function (id) {
      var l = getLounge(id);
      return knownAirport(l?.airport) && l.airport !== "HKG";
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
    const root = by("view-stats");
    const years = new Set([insightYear, yearOf(todayYmd()), ...Tracker.actual(state.visits).map(v => yearOf(v.date))]);
    years.delete("all");
    const rows = filteredVisits();
    const st = computeStats(insightYear, rows);
    const filters = select("year", "Year", [["all", t("stats.allYears")], ...[...years].sort().reverse()], insightYear)
      + cycleSelect("membership", membership, "All visits");
    const body = st.total ? insights(st, rows) :
      (rows.length && insightYear !== "all" ? perspective(st, rows) : "") +
      panel(copy("No visits match these filters. Try another year or membership.", "這段期間沒有符合條件的到訪記錄。請選擇其他年份或會籍。"));
    root.innerHTML = '<div class="view-inner profile">' + heading(L("Insights")) +
      '<div class="profile-filters">' + filters + '</div>' + body + '</div>';
    root.dataset.year = insightYear;
  }

  function visitDetails(st) {
    const topA = knownAirports(st)[0];
    const favorites = st.loungeRank.filter(l => state.favorites.includes(l.key));
    let html = '<details><summary>' + L("Visit highlights") + '</summary><div class="stats-grid">';
    html += tile(t("stats.mostAirport"), topA ? airportShortName(topA) : "—", topA ? String(topA.count) : "", "one-line");
    html += tile(L("Favourites"), favorites.map(l => l.name).join(", ") || "—");
    html += tile(t("stats.first"), formatDateShort(st.first.date), loungeName(getLounge(st.first.loungeId)), "date-value");
    html += tile(t("stats.last"), formatDateShort(st.last.date), loungeName(getLounge(st.last.loungeId)), "date-value");
    html += tile(t("stats.streak"), t("stats.streakVal", { n: st.streak }));
    html += tile(t("stats.busiest"), formatMonth(st.busiest), String(st.monthCounts[st.busiest]));
    return html + '</div></details>' +
      fold(t("stats.byMonth"), '<div class="card month-chart">' + monthChart(st.monthCounts, insightYear) + '</div>');
  }

  function selectedBadges(st) {
    const spends = state.spends.filter(s => s.date <= todayYmd() &&
      (!membership || s.cycle === membership) && (insightYear === "all" || yearOf(s.date) === insightYear));
    return badgeDefs(Object.fromEntries(st.loungeRank.map(l => [l.key, true])), st.total, spends.length);
  }

  function milestones(st) {
    const badges = selectedBadges(st);
    const collection = presets();
    const visited = new Set(st.loungeRank.map(l => l.key));
    const goals = [5,10,25,50].map(n => ["regular"+n, st.total, n]);
    goals.push(["network", knownAirports(st).length, 5],
      ["collector", collection.filter(l => visited.has(l.id)).length, collection.length]);
    const next = goals.find(([,n,target]) => n < target);
    let progress = "";
    if (next) {
      const [id,n,target] = next;
      const title = t("badge."+id);
      progress = '<div class="goal">' + badgeIcon(id) + '<div><b>' + esc(title) +
        '</b><progress aria-label="'+esc(title)+'" value="'+n+'" max="'+target+'"></progress></div><b>'+n+' / '+target+'</b></div>';
    }
    const awards = badges.filter(b => b.id !== next?.[0]).map(b =>
      '<span class="award'+ (b.earned ? " is-earned" : "") + (b.gold && b.earned ? " gold" : "") + '">' +
      badgeIcon(b.id) + '<span class="award-label">' + esc(t("badge." + b.id)) + '</span></span>').join("");
    return section(next ? copy("Your next milestone","下一個里程碑") : t("stats.badges"),
      panel(progress + fold(copy("Achievements","成就") + " · " + badges.filter(b => b.earned).length,
        '<div class="badges">' + awards + '</div>')));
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
    const months = yearFilter==="all" ? keys : Array.from({length:12},(_,i)=>yearFilter+"-"+String(i+1).padStart(2,"0"));
    const max=Math.max(...Object.values(monthCounts));
    return months.map(m=>{
      const n=monthCounts[m]||0;
      return '<div class="trend"><span>'+esc(yearFilter==="all"?m:m.slice(-2))+'</span><progress aria-label="'+esc(m)+'" value="'+n+'" max="'+max+'"></progress><b>'+n+'</b></div>';
    }).join("");
  }
  function renderSettings() {
    var root = document.getElementById("view-settings");
    var s = state.settings;
    var html = '<div class="view-inner">';
    html+=preferences()+'<div class="group">'
    html += '<button type="button" class="row" data-action="export"><div class="row-main"><p class="row-title">' + esc(t("settings.export")) + "</p></div>" + chevron() + "</button>";
    html += '<button type="button" class="row" data-action="import"><div class="row-main"><p class="row-title">' + esc(t("settings.import")) + "</p></div>" + chevron() + "</button>";
    html+='</div><h3>' + L("Preferences · v2.4") + '</h3>'
    html += '<div class="section-title">' + esc(t("settings.language")) + '</div><div class="group">';
    html += settingRow("lang", "en", t("settings.lang.en"), s.lang === "en");
    html += settingRow("lang", "zh-Hant", t("settings.lang.zh"), s.lang === "zh-Hant");
    html += "</div>";
    html += '<div class="section-title">' + esc(t("settings.currency")) + '</div><div class="group">';
    html += '<div class="field"><label class="field-label" for="set-currency">' + esc(t("settings.currency")) + '</label><select id="set-currency">';
    CURRENCIES.forEach(function (c) {
      html += '<option value="' + c + '"' + (s.currency === c ? " selected" : "") + ">" + c + "</option>";
    });
    html += "</select></div></div>";
    html += '<div class="section-title">' + esc(t("settings.tier")) + '</div><div class="group">';
    html += '<div class="field"><label class="field-label" for="set-tier">' + esc(t("settings.tier")) + '</label><select id="set-tier">';
    html += '<option value="">' + esc(t("settings.none")) + "</option>";
    const currentTiers = cathay?.tiers || ["Green", "Silver", "Gold", "Diamond"];
    currentTiers.forEach(function (tier) {
      if (cathay?.availableFrom?.[tier] > todayYmd() && s.currentTier !== tier) return;
      html += '<option value="' + tier + '"' + (s.currentTier === tier ? " selected" : "") + ">" + esc(tierName(tier)) + "</option>";
    });
    html += "</select></div></div>";
    html += '<div class="section-title">' + esc(t("settings.spendGoal")) + '</div><div class="group">';
    html += '<div class="field"><label class="field-label" for="set-year">' + esc(t("settings.targetYear")) + '</label><input type="number" id="set-year" min="2000" max="2100" value="' + esc(s.targetYear) + '"></div>';
    html += '<div class="field"><label class="field-label" for="set-target">' + esc(t("settings.targetSpend")) + '</label><input type="number" id="set-target" min="0" step="1" inputmode="decimal" value="' + esc(s.targetSpend == null ? "" : s.targetSpend) + '"></div>';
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
    html += '<button type="button" class="row" data-action="clear"><div class="row-main"><p class="row-title" style="color:var(--danger)">' + esc(t("settings.clear")) + "</p></div></button>";
    html += "</div>";
    html += `<h3>${esc(t("settings.about"))} · ${esc(brand.name)}</h3>`;
    html += `<strong>${esc(brand.tagline)}</strong>`;
    html += '<p class="foot-note">' + esc(t("settings.aboutBody")) + "</p>";
    html += '<p class="foot-note">' + esc(t("settings.presetCount", { n: presets().length })) + "</p>";
    html += '<input type="file" id="import-file" accept="application/json,.json" hidden>';
    html += "</div>";
    root.innerHTML = html;
    root.querySelector("#set-currency").addEventListener("change", function (e) { state.settings.currency = e.target.value; if (!save()) return false; });
    root.querySelector("#set-tier").addEventListener("change", function (e) { state.settings.currentTier = e.target.value; if (!save()) return false; });
    root.querySelector("#set-year").addEventListener("change", function (e) {
      var y = parseInt(e.target.value, 10);
      if (y >= 2000 && y <= 2100) { state.settings.targetYear = y; if (!save()) return false; }
    });
    root.querySelector("#set-target").addEventListener("change", function (e) {
      var v = e.target.value;
      state.settings.targetSpend = v === "" ? null : (isFinite(Number(v)) && Number(v) >= 0 ? Number(v) : null);
      if (!save()) return false;
    });
  }
  function settingRow(kind, value, label, on) {
    return '<button type="button" class="row" data-set-' + kind + '="' + esc(value) + '"><div class="row-main"><p class="row-title">' + esc(label) + "</p></div>" +
      (on ? '<span class="badge badge-business">✓</span>' : "") + "</button>";
  }
  async function exportJson(share=false) {
    const raw=snapshot;
    try {
      const data=JSON.parse(raw);
      migrate(data);
      const payload={app:APP_ID,exportedAt:nowIso(),data,sha256:await Companion.checksum(data)};
      const file=new File([JSON.stringify(payload,null,2)],"cx-lounge-tracker-backup.json",{type:"application/json"});
      if (share && navigator.canShare?.({files:[file]})) {
        await navigator.share({files:[file],title:"Loungely"});
      } else {
        const url=URL.createObjectURL(file);
        download(url,file.name);
        setTimeout(()=>URL.revokeObjectURL(url),30000);
      }
      if (raw===snapshot && confirm(copy("Did you save the backup file?","你已儲存備份檔案嗎？"))) {
        if (save({...state,settings:{...state.settings,backup:nowIso()}})) { render(); toast(t("settings.exported")); }
      }
    } catch(error) {
      if (error.name!=="AbortError") toast(copy("Could not create the backup. Try Export current raw data.","無法建立備份。請嘗試匯出目前原始資料。"));
    }
  }
  function visitsCsv() {
    const header=["Date","Airport","Lounge","Flight","Cabin","Overall","Food","Ambience","Shower","Notes"];
    const rows=visitsSorted(true).map(v=>{
      const lounge=getLounge(v.loungeId);
      return [v.date,lounge?.airport,lounge?.name||v.loungeId,v.flightNo,v.cabin,v.overall,v.food,v.ambience,v.shower,v.notes];
    });
    const url=URL.createObjectURL(new Blob([Companion.csv([header,...rows])],{type:"text/csv;charset=utf-8"}));
    download(url,"loungely-visits.csv");
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  async function captureHistory(raw) {
    try {
      const day=todayYmd(),data=JSON.parse(raw);
      migrate(data);
      await Companion.history("capture",{day,data,sha256:await Companion.checksum(data)});
    } catch {
      toast(copy("Daily copy unavailable. Export a JSON backup.","未能建立每日副本，請匯出 JSON 備份。"));
    }
  }
  async function recoverySnapshots(root) {
    try {
      for (const row of await Companion.history("list")) {
        const button=document.createElement("button");
        button.className="soft";
        button.textContent=copy("Download snapshot · ","下載快照 · ")+row.day;
        button.onclick=()=>{
          const payload={app:APP_ID,data:row.data,sha256:row.sha256};
          const url=URL.createObjectURL(new Blob([JSON.stringify(payload)],{type:"application/json"}));
          download(url,"loungely-snapshot-"+row.day+".json");
          setTimeout(()=>URL.revokeObjectURL(url),30000);
        };
        root.append(button);
      }
    } catch { /* Raw exports remain available independently. */ }
  }
  function historySettings() {
    const title=copy("Local snapshots","本機快照");
    openSheet({
      title,body:select("daily-on",copy("Daily snapshots","每日快照"),["Off","On"],state.settings.daily?"On":"Off")+
        '<p class="hint">'+copy("Keep the last three days with changes, before the first edit each day. Copies stay in this browser and can be lost if its data is cleared. Save a separate JSON backup to Files.","保留最近三個有更改日子的首次編輯前副本。清除瀏覽器資料亦會移除快照，請另存 JSON 備份到「檔案」。")+'</p>'+
        '<div id="history-items" role="status"></div>',
      async onMount(sheet) {
        const root=by("history-items");
        try {
          const rows=await Companion.history("list");
          if (!sheet.isConnected) return;
          if (!rows.length) {root.textContent=copy("No snapshots yet.","暫時沒有快照。");return;}
          for (const row of rows) {
            const btn=document.createElement("button");
            btn.className="soft";
            btn.textContent=copy("Preview ","預覽 ")+row.day;
            btn.onclick=async()=>{
              try {
                if (row.sha256!==await Companion.checksum(row.data)) throw Error();
                const data=migrate(row.data);
                if (sheet.isConnected) { closeSheet();previewRestore(data); }
              } catch {toast(copy("Snapshot failed validation.","快照未能通過驗證。"));}
            };
            root.append(btn);
          }
          const clear=document.createElement("button");
          clear.className="soft";
          clear.textContent=copy("Delete local snapshots","刪除本機快照");
          clear.onclick=async()=>{
            if (!confirm(copy("Delete all local snapshots?","要刪除所有本機快照嗎？"))) return;
            try {await Companion.history("clear"); root.replaceChildren();}
            catch {toast(copy("Could not delete snapshots.","無法刪除快照。"));}
          };
          root.append(clear);
        } catch {root.textContent=copy("Snapshots unavailable in this browser.","此瀏覽器未能使用快照。");}
      },
      onSave(){ return save({...state,settings:{...state.settings,daily:value("daily-on")==="On"}}); }
    });
  }
  async function readBackup(file,verifyOnly=false) {
    if (!file) return;
    try {
      const payload=JSON.parse(await file.text());
      const data=migrate(payload);
      const checked=Object.hasOwn(payload,"sha256");
      if (checked && payload.sha256!==await Companion.checksum(payload.data)) throw Error();
      if (!verifyOnly) return previewRestore(data);
      openSheet({title:copy("Backup check","備份驗證"),hideSave:true,body:
        panel(checked?copy("Structure and checksum verified.","資料結構及校驗碼正確。"):copy("Valid structure. This file has no checksum.","結構正確。此檔案沒有校驗碼。"))+
        line("Visits",data.visits.length)+line("Membership",data.cycles.length)+
        line(copy("Cost entries","成本記錄"),data.spends.length)});
    } catch { toast(t("settings.importBad")); }
  }
  function previewRestore(incoming) {
    const initial = snapshot;
    const plan = Tracker.planMerge(state, incoming);
    const labels = {
      cycles: L("Membership"),
      customLounges: t("settings.custom"),
      visits: L("Visits"),
      spends: copy("Acquisition costs", "會籍成本"),
    };
    const today = todayYmd();
    const future = (rows) => rows.filter((v) => v.date > today).length;
    const conflictHtml = plan.conflicts
      .map(({ group, original, incoming, fields }, i) => {
        const show = (row) =>
          fields.map((key) => line(key, JSON.stringify(row[key]) ?? "—")).join("");
        return panel(
          "<h3>" +
            esc(labels[group] + " · " + original.id) +
            "</h3>" +
            "<b>" +
            copy("On device", "本機") +
            "</b>" +
            show(original) +
            "<b>" +
            copy("Backup", "備份") +
            "</b>" +
            show(incoming) +
            select(
              "resolve-" + i,
              copy("Use record", "採用記錄"),
              [
                ["", copy("Choose…", "請選擇…")],
                ["local", copy("On device", "本機")],
                ["incoming", copy("Backup", "備份")],
              ],
              "",
            ),
        );
      })
      .join("");
    const summary = Tracker.groups
      .map((group) => {
        const n = plan.counts[group];
        return line(labels[group], [n.added, n.identical, n.conflicts].join(" / "));
      })
      .join("");
    const replacement = Tracker.groups
      .map((group) => line(labels[group], state[group].length + " → " + incoming[group].length))
      .join("");
    openSheet({
      title: copy("Restore preview", "還原預覽"),
      saveLabel: copy("Review", "確認"),
      body:
        select(
          "restore-mode",
          copy("Import", "匯入方式"),
          [
            ["merge", copy("Merge", "合併")],
            ["replace", copy("Replace", "取代")],
          ],
          "merge",
        ) +
        '<p class="hint">' +
        copy("Future visits in file (excluded from actuals)", "檔案中的未來到訪（不計入實際次數）") +
        " · " +
        future(incoming.visits) +
        "</p>" +
        '<section id="merge-preview"><p>' +
        copy(
          "Keep device settings and combine favourites. Choose which complete record to keep for each conflict.",
          "保留本機設定並合併最愛。每項衝突須選擇保留哪一份完整記錄。",
        ) +
        "</p>" +
        "<h3>" +
        copy("New / identical / conflicting", "新增／相同／衝突") +
        "</h3>" +
        panel(
          summary +
            line(
              copy("New favourites", "新增最愛"),
              plan.favorites.length - new Set(state.favorites).size,
            ),
        ) +
        conflictHtml +
        "</section>" +
        '<section id="replace-preview" hidden><p>' +
        copy(
          "Replace all records, favourites and settings with the backup.",
          "用備份取代所有記錄、最愛及設定。",
        ) +
        "</p>" +
        panel(
          replacement +
            line(L("Favourites"), state.favorites.length + " → " + incoming.favorites.length),
        ) +
        "</section>" +
        '<p class="hint">' +
        copy(
          "A recovery copy of the current data will replace the previous restore point.",
          "目前資料將成為新的還原副本，取代上次的還原點。",
        ) +
        "</p>",
      onMount() {
        by("restore-mode").onchange = () => {
          by("merge-preview").hidden = value("restore-mode") === "replace";
          by("replace-preview").hidden = !by("merge-preview").hidden;
        };
      },
      onSave() {
        if (initial !== snapshot) {
          toast(copy("Data changed. Reopen this file.", "資料已更改，請重新開啟檔案。"));
          return false;
        }
        const replace = value("restore-mode") === "replace";
        let candidate = incoming;
        if (!replace) {
          const choices = plan.conflicts.map((_, i) => value("resolve-" + i));
          const missing = choices.indexOf("");
          if (missing !== -1) {
            by("resolve-" + missing).focus();
            toast(copy("Resolve every conflict first.", "請先處理所有衝突。"));
            return false;
          }
          try {
            candidate = Tracker.merge(state, incoming, choices, presets());
          } catch {
            toast(
              copy(
                "Incompatible choices. Check membership periods and linked visits.",
                "選擇不相容。請檢查會籍有效期及相關到訪。",
              ),
            );
            return false;
          }
        }
        if (!replace && JSON.stringify(candidate) === snapshot) {
          toast(copy("No changes to merge.", "沒有需要合併的變更。"));
          return true;
        }
        const question = replace
          ? copy("Replace all data and settings?", "取代所有資料及設定嗎？")
          : copy("Apply merge with these choices?", "按以上選擇合併嗎？");
        if (!confirm(question)) return false;
        if (!save(candidate, true)) return false;
        resetSelection();
        toast(t("settings.imported"));
        return true;
      },
    });
  }
  function resetSelection() {
    membership = selectedCycle = airport = "";
    filter = "All";
    forecast = 0;
    insightYear = yearOf(todayYmd());
    selectedYmd = null;
    calCursor = "";
    clearTimeout(undoTimer);
    by("toast-root").replaceChildren();
  }
  function clearAll() {
    if (!confirm(t("settings.clearConfirm"))) return;
    var langKeep = state.settings.lang;
    var curKeep = state.settings.currency;
    state = migrate(defaultState());
    state.settings.lang = langKeep;
    state.settings.currency = curKeep;
    if (!save()) return false;
    localStorage.removeItem(smartKey);
    localStorage.removeItem(promptKey);
    resetSelection();
    render();
    toast(t("settings.cleared"));
  }
  function openSheet(opts) {
    by("toast-root").querySelectorAll(".notice").forEach(el=>el.remove());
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
    const parent=sheetStack.at(-1)?.sheet||document.getElementById("app")
    sheetStack.push({ backdrop, sheet,parent,trigger:document.activeElement });
    parent.inert=true
    sheet.setAttribute("aria-label",opts.title)
    sheet.querySelector("button").focus()
    sheet.onkeydown=e=>{
      if(e.key==="Escape")closeSheet()
      if(e.key!=="Tab")return
      const items=[...sheet.querySelectorAll("button,input,select,textarea,a,summary")].filter(el=>el.offsetWidth&&!el.disabled)
      if(e.shiftKey&&e.target===items[0]){e.preventDefault();items.at(-1).focus()}
      else if(!e.shiftKey&&e.target===items.at(-1)){e.preventDefault();items[0].focus()}
    }
    backdrop.addEventListener("click", closeSheet);
    sheet.querySelector("[data-sheet-close]").addEventListener("click", closeSheet);
    var saveBtn = sheet.querySelector("[data-sheet-save]");
    if (saveBtn) saveBtn.addEventListener("click", function () {
      if(!sheet.isConnected)return
      const invalid=sheet.querySelector("input:invalid")
      if(invalid){const details=invalid.closest("details");if(details)details.open=true;invalid.reportValidity();return}
      if (opts.onSave && opts.onSave(sheet) === false) return;
      closeSheet();
      if (opts.onSave) render();
    });
    if (opts.onMount) opts.onMount(sheet);
    sheet.querySelectorAll(".field").forEach(el=>{
      const label=el.querySelector(".field-label")?.textContent;
      if(label)el.querySelectorAll("input:not([aria-label]),select").forEach(control=>control.setAttribute("aria-label",label))
    })
  }
  function closeSheet() {
    var handle = sheetStack.pop();
    if (!handle) return;
    handle.backdrop.remove();
    handle.sheet.remove();handle.parent.inert=false;handle.trigger?.focus()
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
    if (!save()) return false;
    closeAllSwipes();
    render();
    showUndoToast(t("visits.deletedUndo"), function () {
      state.visits.push(rec);
      if (!save()) return false;
      render();
    });
  }
  function deleteSpendWithUndo(id) {
    var rec = state.spends.find(function (x) { return x.id === id; });
    if (!rec) return;
    state.spends = state.spends.filter(function (x) { return x.id !== id; });
    if (!save()) return false;
    closeAllSwipes();
    render();
    showUndoToast(t("visits.deletedUndo"), function () {
      state.spends.push(rec);
      if (!save()) return false;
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
    root.querySelectorAll(".notice").forEach(node=>node.remove());
    el.classList.add("notice");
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
      if (!save()) return false;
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
    // V2 screens and shared controls
  const by = (id) => document.getElementById(id),
    value = (id) => by(id).value.trim(),
    number = (id) => (value(id) === "" ? null : Number(value(id)));
  let selectedCycle = "",
    forecast = 0,
    airport = "",
    filter = "All",
    insightYear = yearOf(todayYmd()),
    membership = "";
  const current = () =>
    state.cycles.find((c) => c.id === selectedCycle) ||
    state.cycles.find((c) => Tracker.covers(c, { date: todayYmd() })) ||
    state.cycles.at(-1);
  const cycleLabel = (id) => {
    const c = state.cycles.find((c) => c.id === id);
    return c ? c.program + " · " + c.tier + " · " + c.start : "";
  };
  const select = (id, title, items, chosen) =>
    `<label class="control">${esc(L(title))}<select id="${id}">${items
      .map((item) => {
        const [key, label] = Array.isArray(item) ? item : [item, item];
        let text = L(label);
        if (id === "network") text = collectionLabel(label);
        else if (id === "cabin") text = cabinLabel(label);
        else if (key && (id === "airport" || Array.isArray(item))) text = label;
        return `<option value="${esc(key)}" ${key === chosen ? "selected" : ""}>${esc(text)}</option>`;
      })
      .join("")}</select></label>`;
  const cycleSelect = (id, chosen, blank) =>
    select(
      id,
      "Membership",
      [
        ...(blank ? [["", blank]] : []),
        ...state.cycles.map((c) => [c.id, cycleLabel(c.id)]),
      ],
      chosen,
    );
  const input = (id, title, v, type = "text") =>
    `<label class="control">${esc(L(title))}<input id="${id}" type="${type}" value="${esc(v)}" ${type === "number" ? 'min="0" step="any" inputmode="decimal"' : ""}></label>`;
  const action = (id, title, arg = "", cls = "soft") =>
    `<button class="${cls}" data-do="${id}" data-arg="${esc(arg)}" ${["view","filter"].includes(id)?'aria-pressed="'+(cls==="chosen")+'"':""}>${esc(L(title))}</button>`;
  const line = (a, b) =>
    `<div class="pair"><span>${esc(L(a))}</span><strong>${esc(b ?? "—")}</strong></div>`;
  const panel = (body) => '<section class="panel">' + body + "</section>";
  const heading = (title) => "<h1>" + esc(title) + "</h1>";
  const network = () =>
    state.settings.network === "Personal" ? state.customLounges :
    state.settings.network?.startsWith("Personal · ") ? state.customLounges.filter(l=>"Personal · "+l.collection===state.settings.network):presets();
  function recent() {
    return [
      ...new Set([
        ...[...new Set(visitsSorted().map(v => v.loungeId))].slice(0, 3),
        ...state.favorites,
      ]),
    ]
      .map(getLounge)
      .filter(Boolean);
  }
  // Keep the decoration independent of the visit counts and Passport progress.
  function seasonalSky() {
    const date = new Date(), month=date.getMonth()+1, day=date.getDate();
    const lunar = new Intl.DateTimeFormat("en-u-ca-chinese",{month:"numeric",day:"numeric"}).formatToParts(date);
    const part = key=>Number(lunar.find(p=>p.type===key)?.value);
    const lights = '<path d="M103 3q57 28 117 2" fill="none" stroke="#eaca91"/>';
    if (part("month")===1 && part("day")<=15)
      return lights+[129,158,198].map((x,i)=>`<g transform="translate(${x} ${i===1?16:12})"><path stroke="#eaca91" d="M0 0v23"/><ellipse cy="11" rx="6" ry="8" fill="#b96048" stroke="#eaca91"/></g>`).join("");
    if(month===12 && day>=15 || month===1 && day<=7) {
      const rays=month===12?"M0-4V4M-4 0H4M-3-3L3 3M-3 3L3-3":"M0-9V-4M0 4V9M-9 0H-4M4 0H9M-6-6L-3-3M6-6L3-3M6 6L3 3M-6 6L-3 3";
      return [[105,17],[130,48],[202,56],[90,60],[211,12]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${i%2?.6:1})" d="${rays}" stroke="#f1d7a5" stroke-width="1.4"/>`).join("");
    }
    if(month>=6 && month<=8) return '<path d="M187 68q5-6 10-1q4-7 11-6M95 33q4-4 8 0q3-6 8-5" stroke="#ffe4a9" fill="none" stroke-width="1.5"/>';
    return "";
  }
  function journeySky(airport) {
    const [shape, detail] = Object.hasOwn(skylines,airport) ? skylines[airport] : ["",""];
    return `<svg class="journey-sky" viewBox="0 0 220 150" aria-hidden="true">
      ${seasonalSky()}
      <circle cx="153" cy="81" r="25" fill="#e7c68b"/>
      <g fill="none" stroke="#e7c68b">
        <circle cx="153" cy="81" r="34" opacity=".28"/>
        <circle cx="153" cy="81" r="44" opacity=".17"/>
        <path d="M9 102Q41 49 166 24" stroke-dasharray="4 5" stroke-width="1.3"/>
      </g>
      <path fill="#efd49e" transform="translate(181 21) rotate(75)" d="M-1.8-5Q0-25 1.8-5L2-3 15 5V8L2 4V11L6 14V16L0 14 -6 16V14L-2 11V4L-15 8V5L-2-3Z"/>
      <path fill="#578f80" d="M20 133L49 93 64 96 97 75 128 94 163 84 181 96 220 71V150H20Z"/>
      <path fill="#337567" d="M0 127L73 86 125 115 149 95 167 106 220 85V150H0Z"/>
      <path fill="#20594f" d="M0 113Q50 93 114 117T220 97V150H0Z"/>
      <g transform="translate(53 65)" stroke="#103f37" stroke-linejoin="round" stroke-width="1.2">
        <path fill="#103f37" d="${shape}"/><path fill="none" d="${detail}"/>
      </g>
      <path fill="#103f37" d="M0 117Q42 105 75 116T160 116L220 111V150H0Z"/>
      <path stroke="#b2d4ba" opacity=".48" d="M53 126h50m7 0h26m21 0h60m-145 6h28m30 2h66m-103 5h52"/>
    </svg>`;
  }
  const smartKey = "loungely-smart-device";
  const promptKey = "loungely-smart-last-prompt";
  const smartLabel = () => copy("Smart Check-in", "智能到訪");
  function smartPreferences() {
    try {
      const s = JSON.parse(localStorage.getItem(smartKey));
      if (s && typeof s.id==="string" && /^id_[a-z0-9_]+$/.test(s.id) &&
          typeof s.gps==="boolean" && [0,15,30,60].includes(s.minutes)) return s;
    } catch { /* A missing or unreadable device preference leaves automation off. */ }
    return null;
  }
  function welcome(all) {
    if (state.settings.welcome === false) return "";
    const hour = new Date().getHours();
    const greeting = hour<12 ? copy("Good morning","早晨") : hour<18 ? copy("Good afternoon","午安") : copy("Good evening","晚上好");
    const name = state.settings.nickname?.trim();
    const title = greeting + (name ? copy(", ","，")+name : "");
    const last = all[0];
    let message = copy("Your first lounge stamp awaits.", "第一枚貴賓室印章等緊你。");
    if (last) {
      const days = (Date.parse(todayYmd())-Date.parse(last.date))/86400000;
      const lounge = getLounge(last.loungeId);
      const visited = new Set(all.map(v=>v.loungeId));
      const local = presets().filter(l=>l.airport==="HKG" && l.status==="open");
      const remaining = local.filter(l=>!visited.has(l.id));
      if (!days && [5,10,25,50,100].includes(all.length))
        message = copy(`You reached ${all.length} lounge visits today.`,`今日累計到訪達 ${all.length} 次！`);
      else if (remaining.length===1 && local.length>1 && !state.settings.network?.startsWith("Personal"))
        message = copy("One more lounge to complete the active Hong Kong collection.", "再到訪一間，就可集齊香港現有的國泰貴賓室。");
      else {
        const when = days===0 ? copy("Today","今日") : days===1 ? copy("Yesterday","昨日") : copy(`${days} days ago`,`${days} 日前`);
        message = copy("Last visit · ","上次到訪 · ")+when+(lounge?" · "+rankingLabel(lounge):"");
      }
    }
    return `<div class="welcome"><b>${esc(title)}</b><span>${esc(message)}</span></div>`;
  }
  function personalSettings() {
    const s = state.settings;
    openSheet({
      title:copy("Personal greeting","個人問候"),
      body:select("welcome-on",copy("Show greeting","顯示問候"),["On","Off"],s.welcome===false?"Off":"On")+
        input("nickname",copy("Name · optional","稱呼（選填）"),s.nickname)+
        '<p class="hint">'+copy("Based on visits on this device. Your name stays out of Wrapped.","根據此裝置的到訪記錄顯示。年度回顧不會顯示你的稱呼。")+'</p>',
      onMount(){ by("nickname").maxLength=32; },
      onSave(){
        return save({...state,settings:{...s,welcome:value("welcome-on")==="On",nickname:value("nickname")}});
      }
    });
  }
  function smartSettings() {
    const prefs = smartPreferences();
    const link = new URL("./",location.href);
    link.hash = "check-in="+(prefs?.id || "");
    const title=smartLabel();
    openSheet({
      title,
      body:select("smart-enabled",copy("On this device","此裝置"),["Off","On"],prefs?"On":"Off")+
        select("smart-gps",copy("Detect airport","定位機場"),["Off","On"],prefs?.gps?"On":"Off")+
        select("smart-minutes",copy("Repeat prompts","重複提示"),[0,15,30,60].map(n=>[String(n),n?copy(n+" min",n+" 分鐘"):L("Off")]),String(prefs?.minutes??30))+
        '<p class="hint">'+copy("Wi-Fi triggers the iPhone shortcut. Optional location is used only while checking in. Loungely never stores coordinates. The interval limits in-app prompts, not iOS launches.","由 iPhone 捷徑偵測 Wi-Fi。定位只用於當次配對，Loungely 不會儲存座標。間隔只限制 App 內提示，無法阻止 iOS 開啟連結。")+'</p>'+
        (prefs ? `<h3>${copy("Set up Apple Shortcuts","設定 Apple 捷徑")}</h3>
          <ol class="setup-steps">
          <li>${copy("Copy this device’s link and open it once in Safari to check your records.","複製此裝置的連結，先在 Safari 開啟一次，核對你的記錄。")}</li>
          <li>${copy("In Shortcuts → Automation → + → Wi-Fi, choose Cathay Pacific Lounge when joining. Select Run Immediately if available.","在「捷徑」→「自動化」→「＋」→ Wi-Fi，選擇加入 Cathay Pacific Lounge 時執行。如有「立即執行」，請選取。")}</li>
          <li>${copy("Add the Open URLs action and paste this link. You may need to unlock your phone. Confirm the lounge before saving.","加入「打開 URL」動作並貼上連結。可能需要解鎖手機。確認貴賓室後才儲存。")}</li></ol>
          <input id="smart-link" readonly aria-label="URL" value="${esc(link.href)}">
          <button class="soft" id="copy-smart">${copy("Copy shortcut link","複製捷徑連結")}</button>
          <p class="hint">${copy("If Safari and the Home Screen app use separate storage, use the shortcut as a reminder and check in from your usual app.","如 Safari 和主畫面 App 的資料分開，請用捷徑作提示，並在平時使用的 App 內記錄。")}</p>` :
          '<p class="hint">'+copy("Turn on and save to get your shortcut link. You can test the picker without enabling automation.","開啟並儲存後便可取得捷徑連結。你亦可在啟用前測試。")+'</p>')+
        '<button class="soft" id="test-smart">'+copy("Test without saving","測試（不儲存）")+'</button>',
      onMount(){
        if (prefs) by("copy-smart").onclick=async()=>{
          const field=by("smart-link");
          field.select();
          try { await navigator.clipboard.writeText(field.value); toast(copy("Link copied","已複製連結")); }
          catch { field.focus();field.select();toast(copy("Copy the selected link","請複製已選取的連結")); }
        };
        by("test-smart").onclick=()=>smartPicker(value("smart-gps")==="On",true);
      },
      onSave(){
        const enabled=value("smart-enabled")==="On";
        try {
          if (enabled) localStorage.setItem(smartKey,JSON.stringify({
            id:prefs?.id || uid(),gps:value("smart-gps")==="On",minutes:Number(value("smart-minutes"))
          }));
          else { localStorage.removeItem(smartKey); localStorage.removeItem(promptKey); }
        } catch { toast(copy("Unable to save device settings","無法儲存裝置設定"));return false; }
        if (enabled && !prefs) setTimeout(smartSettings,0);
        return true;
      }
    });
  }
  function smartPicker(gps, test=false) {
    const active = presets().filter(l=>l.status==="open");
    const codes = [...new Set(active.map(l=>l.airport))].sort();
    const options = codes.map(code=>[code,code+" · "+cityName(active.find(l=>l.airport===code))]);
    openSheet({
      title: test ? copy("Check-in test","到訪測試") : smartLabel(),hideSave:true,
      body:select("smart-airport","Airport",[["",copy("Choose airport","選擇機場")],...options],"")+
        '<p class="hint" id="smart-status" role="status"></p><div id="smart-choices"></div>'+
        (test?"":'<button class="soft" id="smart-manual">'+copy("Search all lounges","搜尋所有貴賓室")+'</button>'),
      onMount(sheet){
        const field=by("smart-airport"), status=by("smart-status"), list=by("smart-choices");
        let manual=false;
        function show(code, message) {
          field.value=code;
          status.textContent=message;
          const choices=code ? Companion.choices(active,code,visitsSorted(),state.favorites)
            : recent().filter(l=>l.status==="open").slice(0,3);
          list.replaceChildren();
          for (const lounge of choices) {
            const button=document.createElement("button");
            button.className=choices.length===1?"primary":"soft";
            button.textContent=pickerLabel(lounge);
            button.onclick=()=>{
              if (test) { status.textContent=copy("Test only · no visit saved","測試完成，未儲存到訪記錄"); return; }
              closeSheet();
              openVisitSheet(null,lounge.id);
            };
            list.append(button);
          }
        }
        field.onchange=()=>{manual=true;show(field.value,copy("Choose a lounge to review.","選擇貴賓室後確認。"));};
        if (!test) by("smart-manual").onclick=()=>{
          closeSheet();
          openVisitSheet(null,"");
          by("pick-lounge-btn").click();
        };
        if (!gps) return show("",copy("Choose an airport or a recent favourite.","選擇機場或最近到訪的貴賓室。"));
        status.textContent=copy("Finding your airport… You can also choose it above.","正在配對機場…你也可以自行選擇。");
        function match(position){
          if (!sheet.isConnected || manual) return;
          const code=position ? Companion.airport(position.coords) : "";
          if (!codes.includes(code)) return show("",copy("No reliable match. Choose your airport above.","未能確定位置，請自行選擇機場。"));
          if (!test && active.filter(l=>l.airport===code).length===1) {
            closeSheet();
            openVisitSheet(null,active.find(l=>l.airport===code).id);
          } else show(code,copy("Nearby airport · confirm your lounge.","附近機場 · 請確認貴賓室。"));
        }
        if (!navigator.geolocation) return match();
        navigator.geolocation.getCurrentPosition(match,()=>match(),{timeout:8000,maximumAge:60000});
      }
    });
  }
  function shortcutEntry() {
    if (!location.hash.startsWith("#check-in=")) return false;
    const id=location.hash.slice("#check-in=".length);
    history.replaceState(null,"",location.pathname+location.search);
    if (sheetStack.length || by("intro")) {
      toast(copy("Finish the current task before checking in.","請先完成目前的操作。"));return true;
    }
    const prefs=smartPreferences();
    if (!prefs || prefs.id!==id) {
      openSheet({title:smartLabel(),hideSave:true,body:panel(copy(
        "This link belongs to another browser or is disabled. Check your usual Home Screen app. No visit was saved.",
        "連結屬於另一個瀏覽器或已停用。請查看平時使用的主畫面 App。未儲存到訪記錄。"))});
      return true;
    }
    setTab("visits");
    const now=Date.now(), elapsed=now-Number(localStorage.getItem(promptKey));
    if (elapsed>=0 && elapsed<prefs.minutes*60000) {
      toast(copy("Recent reminder · use Smart Check-in for another lounge.","剛剛已提示，可按智能到訪記錄另一間貴賓室。"));
      return true;
    }
    try { localStorage.setItem(promptKey,String(now)); } catch { /* Confirmation remains required. */ }
    smartPicker(prefs.gps);
    return true;
  }
  function journey(all) {
    const year = yearOf(todayYmd());
    const rows = all.filter(v => yearOf(v.date) === year);
    const lounges = new Set(rows.map(v => v.loungeId));
    const airports = new Set([...lounges].map(id => getLounge(id)?.airport).filter(knownAirport));
    const p = Tracker.collection(all,network());
    const collected = copy(`${p.count} of ${p.total} active lounges collected`, `已收藏 ${p.count} / ${p.total} 間開放中的貴賓室`);
    const icons = {
      Timeline: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
      Calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>'
    };
    const modes = Object.entries(icons).map(([name,icon]) => {
      const selected = (state.settings.view || "Timeline") === name;
      return `<button data-do="view" data-arg="${name}" aria-pressed="${selected}" class="${selected?"chosen":""}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${icon}</svg>${L(name)}</button>`;
    });
    return `<header><img class="sofa-mark" alt="" width="46" height="46" src="./icon-192.png"><span>${esc(brand.name)}<small>${esc(brand.tagline)}</small></span></header>
      ${welcome(all)}
      <section class="jade journey">
        <div class="journey-scene">
          ${journeySky(all.length ? getLounge(all[0].loungeId)?.airport : null)}
          <strong>${year} · ${L("Your journey")}</strong>
          <div class="journey-total"><b>${rows.length}</b> ${copy(rows.length===1?"visit":"visits","次到訪")}</div>
          <div class="journey-reach"><span><b>${lounges.size}</b> ${copy(lounges.size===1?"lounge":"lounges","間貴賓室")}</span>
            <span><b>${airports.size}</b> ${copy(airports.size===1?"airport":"airports","個機場")}</span></div>
        </div>
        <div class="journey-collection"><span>${esc(collectionLabel(state.settings.network))} · ${collected}</span>
          <progress aria-label="${L("Active network completion")}" max="${p.total || 1}" value="${p.count}"></progress>
        </div>
      </section>
      ${smartPreferences() ? `<div class="quick-actions">${action("log",copy("＋ Log visit","＋ 記錄到訪"),"","primary")}${action("smart",smartLabel())}</div>`
        : action("log", "＋  Log a Lounge Visit", "", "primary")}
      <div class="segments">${modes.join("")}</div>
      ${state.settings.reminder === "On" && (!state.settings.backup || Date.now() - Date.parse(state.settings.backup) > 30 * 86400000) ? "<small>"+L("Consider exporting a backup in Settings.")+"</small>" : ""}`;
  }
  const ratings = ["overall", "food", "ambience", "shower"];
  const ratingLabel = key => isZh() ? L(key) : key[0].toUpperCase() + key.slice(1);
  function visitOptions(v) {
    const s = state.settings;
    return (
      (s.advanced
        ? select(
            "method",
            "Access method",
            Tracker.methods,
            v.id ? v.method : s.method,
          ) +
          cycleSelect("primary", v.id ? v.cycle : s.primary, "Unknown / other") +
          input("guests", "Guests", v.guests, "number") +
          `<label class="control"><input type="checkbox" id="confirmed" ${v.confirmed ? "checked" : ""}> ${L("Membership provided guest access")}</label>`
        : "") +
      select("cabin", "Cabin", ["", ...CABINS], v.cabin) +
      (v.cabin && !CABINS.includes(v.cabin)
        ? `<label class="control" id="legacy-cabin"><input type="checkbox" id="keep-cabin" checked>
            ${copy("Keep previous value", "保留舊有記錄")} · ${esc(["Transit","Other"].includes(v.cabin) ? cabinLabel(v.cabin) : v.cabin)}</label>`
        : "") +
      ratings.map(k => starRating(k, v[k])).join("")
    );
  }
  function starRating(key, score) {
    const title = ratingLabel(key);
    const clear = isZh() ? "清除" : "Clear";
    const options = [1,2,3,4,5,""].map(n => {
      const label = n ? (isZh() ? n+" 星" : n+(n===1?" star":" stars")) : clear;
      return `<label><input type="radio" name="rating-${key}" value="${n}" aria-label="${label}"
        ${String(score ?? "") === String(n) ? "checked" : ""}>
        ${n ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 15 8.4 22 9.3 17 14.2 18.2 21 12 17.7 5.8 21 7 14.2 2 9.3 9 8.4Z"/></svg>' : clear}</label>`;
    });
    return `<fieldset class="rating"><legend>${esc(title)}</legend><div>${options.join("")}</div></fieldset>`;
  }
  function visitValues() {
    const result = Object.fromEntries(ratings.map(k => {
      const score = document.querySelector(`input[name="rating-${k}"]:checked`)?.value;
      return [k, score ? Number(score) : null];
    }));
    if (state.settings.advanced)
      Object.assign(result, {
        cycle: value("primary"),
        method: value("method"),
        guests: number("guests"),
        confirmed: by("confirmed").checked,
      });
    return result;
  }
  const networks = () =>
    select(
      "network",
      "Collection",
      ["Cathay", "Personal",...new Set(state.customLounges.filter(l=>l.collection).map(l=>"Personal · "+l.collection))],
      state.settings.network,
    );
  // Labels depend on the collection, never on the visible filter results.
  function stampLabel(lounge, collection) {
    const peers = collection.filter(l => l.airport === lounge.airport);
    if (peers.length === 1) return lounge.airport;
    const shortName = l => {
      const name = l.name.replace(/^The\s+/i, "").split(",")[0].trim();
      return /^Cathay Pacific\b/i.test(name) ? l.airport : name;
    };
    const name = shortName(lounge);
    const matches = peers.filter(l => shortName(l) === name && l.class === lounge.class);
    const suffix = matches.length > 1 ? lounge.terminal || lounge.location : "";
    return [name, lounge.class, suffix].filter(Boolean).join(" - ");
  }

  // Original monochrome linework, in a shared 160 × 70 coordinate system.
  const peaks = "M3 51l24-18 9 4 21-19 10 5 9-6 26 21 12-7 14 11 10-4 19 13M27 33l-6 11 15-7m21-19-8 17 11-8 7 2 9-12 5 15 6 2";
  const harbour = "M6 54V43h9v-8h6v13h4V27h6v15h5V31h7v15h4V20l8-3v29h4V34h6v14h6V29l10-13v32h4V35h5v8h5V25h3v-6h5v6h3v21h6v-9h7v10h5v-6h6v13Z";
  const tokyo = "M50 54Q67 41 73 10h2q4 29 23 44H87q-13-16-26 0ZM64 31h21M61 35h26M74 10V1M68 21h12";
  const skylines = {
    HKG: [harbour,"M71 29l10 10-10 9m10-9L71 48m2-21V12m7 6V6M50 22v21m50-24V9M139 50V25m-2 3-11 16 11-2zm5 4 9 12h-9zM124 49h30l-5 5h-19Z"],
    LHR: ["M3 54V42h7v-7h4v7h4V31h8v-7l5-13 5 13v30h5V39h27v-6h6v21h5V28h5l6-17 6 17h4v26h5V43h8v11Z","M31 11V4M90 11V3M79 29h21M80 41h20M85 44v9m5-9v9m5-9v9M45 43v8m6-8v8m6-8v8m6-8v8M119 54l12-22 11 22M110 32a21 21 0 1 0 42 0 21 21 0 1 0-42 0M110 32h42m-21-21v42m-15-36 30 30m0-30-30 30M85 35a5 5 0 1 0 10 0 5 5 0 1 0-10 0m5-3v3l3 1"],
    BKK: ["M9 54V44l14-10 14 10v10h6V39h4V28l4-10 4 10v11h6v-8h5v-9l4-6 3-13 3 13 4 6v9h5v8h6V28l4-10 4 10v11h4v15h7V42l17-14 17 14v12Z","M4 44q9 0 19-14 8 13 18 14M60 39h26M64 32h18M68 24h10M73 44v10M106 42q10 0 21-18 11 18 21 18M117 45v9m10-10v10m10-9v9"],
    SFO: ["M4 54V42l12-6 11 4 9-2 8 16ZM116 54l8-13 12 1 9-6 11 8v10Z","M3 39Q34 32 43 9Q80 61 117 9Q129 33 157 39M3 43H157M40 54V6h6v48M114 54V6h6v48M40 18h6m-6 6h6m-6 6h6m68-12h6m-6 6h6m-6 6h6M53 21v22m9-15v15m9-10v10m9-9v9m9-10v10m9-15v15m9-22v22"],
    YVR: ["M10 54l9-16 9 16h10V44h7V34h7v13h5V27h8v17h7v-6h6v16h7V42h12v12h9V41l11-11v24h13l9-21 10 21Z","M19 30l-8 14h16Zm120-7-8 18h16ZM91 42V28m-7 0h14l-3 5h-8Z"],
    HND: [tokyo,"M17 54V43h8v-7h7v18m76 0V35h8v19m6 0V24h6v30m5 0V40h9v14"],
    NRT: [tokyo,"M5 54Q42 45 64 21M84 22q38 31 70 32"],
    TPE: ["M61 54V43l-4-9h4l-3-9h4l-3-9h6l-1-6h11l-1 6h6l-3 9h4l-3 9h4l-4 9v11Z","M70 10V1M62 25h15m-16 9h17m-17 9h17M22 54V40h9v14m4 0V31h10v23m49 0V37h9v17m7 0V27h8v27m5 0V40h15v14"],
    CDG: ["M49 54Q72 37 76 6h3q4 31 27 48H94q-16-21-33 0ZM65 32h25v4H65Z","M77 6V1M69 23h17M7 54V43h12l8-7 8 7h6v11m70 0V37h20v17m-14 0V43h8v11m9 0V44h16v10"],
    SIN: ["M15 54V36h7v18h6V21h8v33h7V29h6v25h9V24h9v30h9V24h9v30h9V24h9v30h8V40h6v14ZM51 18q24 5 61-3l-8 10H58Z","M130 54V29l-11-9h22l-11 9m13 25V40l-9-6h18l-9 6"],
    PEK: ["M24 54V44h10V33h9v-9l32-14 32 14v9h9v11h11v10Z","M13 44h127M26 33h98M36 24h78M75 10V3M42 37v7m9-7v7m9-7v7m9-7v7m9-7v7m9-7v7m9-7v7m9-7v7"],
    PVG: [harbour,"M138 54V7m-9 47 9-19 10 19M130 35a8 8 0 1 0 16 0 8 8 0 1 0-16 0M134 17a4 4 0 1 0 8 0 4 4 0 1 0-8 0"],
    ZYK: [harbour,"M132 54l8-48 7 48M140 24v30"],
    JFK: ["M7 54V36h9v18h8V25h8v29h7V39h9v15h6V21h4V11h5v10h4v33h7V31h7v23h7V17h3V8h4v9h3v37h8V29h9v25h6V36h8v18h5V18h7v36Z","M60 11V2M93 8V1m45 17V9"],
  };
  function stampArtwork(airport) {
    const [shape, detail] = Object.hasOwn(skylines,airport) ? skylines[airport] : ["",""];
    const hills = !shape || ["HKG","YVR","HND","NRT","TPE","ZYK"].includes(airport);
    return `<svg aria-hidden="true" viewBox="0 0 160 70" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">
      <circle cx="111" cy="16" r="8" opacity=".55"/>
      <path opacity=".65" d="M16 17q4-2 7 2 3-5 8-5M32 9q3-1 5 2 2-3 5-3"/>
      ${hills ? `<path d="${peaks}" opacity=".6"/>` : ""}
      <path class="silhouette" d="${shape}"/><path d="${detail}"/>
      <path d="M2 54h156M18 59h31m6 0h52m7 0h27M36 64h29m22 0h38"/>
    </svg>`;
  }
  function passportStamp(l,list,collected) {
    const label=stampLabel(l,list);
    const favorite=state.favorites.includes(l.id);
    const accessible=[label, loungeName(l),l.airport,L(l.status),L(collected?"Visited":"To Explore"),favorite?L("Favourites"):""].filter(Boolean).join(" · ");
    return `<button class="stamp${collected?" ink":""}" data-do="detail" data-arg="${esc(l.id)}" aria-label="${esc(accessible)}">
      ${stampArtwork(l.airport)}
      <span class="stamp-label${label===l.airport?" code":""}">${esc(label)}</span>
      ${collected?'<svg class="seal" aria-hidden="true" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10" fill="currentColor"/><path d="M6 11l3 3 7-7" stroke="var(--card)" stroke-width="2" fill="none"/></svg>':""}
      ${favorite?'<span class="stamp-star" aria-hidden="true">★</span>':""}
    </button>`;
  }
  function passport(changedFilter) {
    const list = network(), actual=Tracker.actual(state.visits),
      p = Tracker.collection(actual, list),
      seen = new Set(actual.map((v) => v.loungeId));
    const airports = [...new Set(list.map((l) => l.airport))].sort();
    if (!airports.includes(airport)) airport = "";
    const shown = list.filter(
      (l) =>
        (!airport || l.airport === airport) &&
        (filter === "All" || seen.has(l.id) === (filter === "Visited")),
    );
    const root = by("view-passport");
    const summary =
      `<section class="jade">${L("Active network completion")}<h2>${p.total ? Math.round((100 * p.count) / p.total) + "%" : "—"} · ${p.count} / ${p.total}</h2>${isZh()?`歷來收藏 · ${p.lifetime} 間貴賓室`:`Lifetime collection · ${p.lifetime} unique lounges`}</section>`;
    const hint = `<p class="hint">${L("Only known open lounges in this collection count toward completion. Closed, unavailable and future lounges are excluded. Lifetime includes all recorded IDs.")}</p>`;
    const airportFilter = select("airport", "Airport", [["", "All airports"], ...airports], airport);
    const stamps = shown.map(l=>passportStamp(l,list,seen.has(l.id))).join("") || "<p>"+L("No matching lounges")+"</p>";
    // Keep the native picker mounted. Refocusing a replacement can reopen it on iOS.
    if (changedFilter) {
      if (changedFilter === "network") {
        root.querySelector(".jade").outerHTML = summary;
        root.querySelector("#airport").closest("label").outerHTML = airportFilter;
      }
      root.querySelector(".stamps").innerHTML = stamps;
      return;
    }
    root.innerHTML =
      '<div class="view-inner">' +
      heading(L("Lounge Passport")) +
      summary + hint + networks() + airportFilter +
      `<div class="segments">${["All", "Visited", "To Explore"].map((x) => action("filter", x, x, filter === x ? "chosen" : "")).join("")}</div><div class="stamps">${stamps}</div>` +
      action("custom", "Add personal lounge") +
      "</div>";
  }
  function detail(id) {
    const l = getLounge(id),
      rows = visitsSorted().filter((v) => v.loungeId === id);
    openSheet({
      title: l.airport,
      hideSave: true,
      body:
        (Object.hasOwn(skylines,l.airport)?'<div class="place-art">'+stampArtwork(l.airport)+'</div>':"") +
        heading(loungeName(l)) +
        line("Operator", l.custom ? l.operator||L("Unknown") : "Cathay Pacific") +
        line("Category", l.class?classLabel(l.class):"—") +
        line("Status", L(l.status)) +
        line("First visit", rows.at(-1)?.date) +
        line("Latest visit", rows[0]?.date) +
        line("Lifetime visits", rows.length) +
        ratings
          .map((k) => {
            const a = rows.map((v) => v[k]).filter(Boolean);
            return line(
              ratingLabel(k),
              a.length
                ? (a.reduce((x, y) => x + y) / a.length).toFixed(1) + " / 5"
                : null,
            );
          })
          .join("") +
        action(
          "favorite",
          state.favorites.includes(id) ? "Remove favourite" : "Mark favourite",
          id,
        ) +
        "<p>" +
        esc(
          [terminalName(l), locationName(l), isZh()?l.statusNoteZh||l.statusNote:l.statusNote]
            .filter(Boolean)
            .join(" · "),
        ) +
        "</p>" +
        (l.custom
          ? L("Personal entry")
          : '<a href="./lounges-sources.md" target="_blank">' + L("Cathay sources · 1 Dec 2026") + '</a>'),
    });
  }
  function editCycle(c = {}) {
    const programmes = window.LOUNGELY_PROGRAMMES || [];
    const advanced = state.settings.advanced;
    const initial = c.program ? programmes.find(p => p.name === c.program) : cathay;
    const simpleCathay = !advanced && !!cathay && initial === cathay;
    const selectedProgramme = initial?.name || "custom";
    const custom = ["custom", copy("Other / Custom", "其他／自訂")];
    const choose = ["", copy("Choose…", "請選擇…")];
    const alliances = [...new Set(programmes.map(p => p.alliance).filter(Boolean))];
    const programmeOptions = alliance => [
      choose,
      ...programmes.filter(p => !alliance || p.alliance === alliance).map(p => [p.name, p.name]),
      ...(alliance ? [] : [custom]),
    ];
    const tierOptions = (programme, saved) => select(
      "tier-choice", simpleCathay ? copy("Cathay tier", "國泰會籍級別") : "Tier or name",
      [choose, ...programme.tiers.map(t => [t, programme === cathay ? tierName(t) : t]),
        ...(!simpleCathay || (saved && !programme.tiers.includes(saved)) ? [custom] : [])],
      programme.tiers.includes(saved) ? saved : saved ? "custom" : "",
    );
    openSheet({
      title: L("Membership"),
      body:
        (advanced
          ? select("alliance", copy("Alliance", "航空聯盟"),
              [["", copy("All alliances", "所有聯盟")], ...alliances], "") +
            select("programme-choice", "Programme", programmeOptions(""), selectedProgramme)
          : `<input type="hidden" id="programme-choice" value="${esc(selectedProgramme)}">` +
            (initial && !simpleCathay ? line("Programme", initial.name) : "")) +
        input("program", copy("Programme name", "計劃名稱"), initial ? "" : c.program) +
        '<div id="tier-options"></div>' +
        input("tier", "Tier or name", initial?.tiers.includes(c.tier) ? "" : c.tier) +
        `<fieldset class="membership-dates">
          <legend>${copy("Membership validity", "會籍有效期")}</legend>
          <p class="hint" id="validity-help">${copy("Only visits during this period can count towards your lounge cost.", "只有在此期間的到訪才可計入每次到訪成本。")}</p>
          ${input("start", copy("Benefits start", "權益生效日"), c.start, "date")}
          ${input("end", copy("Last valid day", "最後有效日"), c.end, "date")}
        </fieldset>
        <details id="earning-dates" class="membership-dates" ${c.from || c.to ? "open" : ""}>
          <summary>${copy("When you earned the tier · Optional", "賺取會籍的期間（選填）")}</summary>
          <p class="hint" id="earning-help">${copy("Enter the period you earned or renewed this tier. For example, you might earn it in 2026 and use it in 2027. These dates don’t affect visit counts.", "填寫賺取或續會的期間。例如，2026 年累積會籍積分，2027 年享用權益。這些日期不影響到訪次數。")}</p>
          ${input("from", copy("Earning start", "累積開始日"), c.from, "date")}
          ${input("to", copy("Earning end", "累積結束日"), c.to, "date")}
        </details>` +
        select(
          "unit",
          "Reporting currency",
          CURRENCIES,
          c.currency || state.settings.currency,
        ) +
        input("target", "Target per visit", c.target, "number") +
        (state.settings.advanced
          ? input("increment", "Incremental acquisition cost", c.increment, "number")
          : ""),
      onMount() {
        const picker = by("programme-choice");
        const drafts = new Map([[picker.value, { text: by("tier").value }]]);
        let previous;
        function updateTier() {
          const customTier = picker.value === "custom" || by("tier-choice")?.value === "custom";
          by("tier").closest("label").hidden = !customTier;
        }
        function updateAvailability() {
          const programme = programmes.find(p => p.name === picker.value);
          const start = value("start");
          for (const option of by("tier-choice")?.options || []) {
            const since = programme?.availableFrom?.[option.value];
            option.disabled = !!since && !!start && start < since && !option.selected;
          }
        }
        function updateProgramme() {
          if (previous !== undefined) {
            drafts.set(previous, { tier: by("tier-choice")?.value, text: by("tier").value });
          }
          previous = picker.value;
          const programme = programmes.find(p => p.name === previous);
          const draft = drafts.get(previous);
          by("program").closest("label").hidden = previous !== "custom";
          by("tier-options").innerHTML = programme ? tierOptions(programme, programme === initial ? c.tier : "") : "";
          if (programme) {
            if (draft?.tier !== undefined) by("tier-choice").value = draft.tier;
            by("tier-choice").onchange = () => { updateTier(); updateAvailability(); };
            updateAvailability();
          }
          by("tier").value = draft?.text ?? "";
          updateTier();
        }
        by("start").oninput = by("start").onchange = updateAvailability;
        if (advanced) by("alliance").onchange = () => {
          const selected = picker.value;
          const options = programmeOptions(value("alliance"));
          picker.replaceChildren(...options.map(([key, label]) => new Option(label, key)));
          picker.value = options.some(([key]) => key === selected) ? selected : "";
          if (picker.value !== selected) updateProgramme();
        };
        for (const [start, end, help] of [["start", "end", "validity-help"], ["from", "to", "earning-help"]]) {
          for (const id of [start, end]) {
            by(id).required = start === "start";
            by(id).setAttribute("aria-describedby", help);
          }
          const setMinimum = () => { by(end).min = value(start); };
          by(start).addEventListener("input", setMinimum);
          setMinimum();
        }
        picker.onchange = updateProgramme;
        updateProgramme();
      },
      onSave() {
        const programme = value("programme-choice");
        const tier = by("tier-choice")?.value;
        const rec = {
          ...c,
          id: c.id || uid(),
          program: programme === "custom" ? value("program") : programme,
          tier: programme === "custom" || tier === "custom" ? value("tier") : tier,
          ...Object.fromEntries(
            ["from", "to", "start", "end"].map((k) => [
              k,
              value(k),
            ]),
          ),
          currency: value("unit"),
          target: number("target"),
        };
        function dateError(id, message) {
          if (id === "to") by("earning-dates").open = true;
          by(id).focus();
          toast(message);
          return false;
        }
        if (!rec.start) return dateError("start", copy("Enter the first day of benefits.", "請填寫權益生效日。"));
        if (!rec.end) return dateError("end", copy("Enter the last day of benefits.", "請填寫最後有效日。"));
        if (rec.end < rec.start) return dateError("end", copy("Validity cannot end before benefits start.", "最後有效日不可早於權益生效日。"));
        if (rec.from && rec.to && rec.to < rec.from) return dateError("to", copy("Earning cannot end before it starts.", "累積結束日不可早於開始日。"));
        const since = programmes.find(p => p.name === rec.program)?.availableFrom?.[rec.tier];
        const unchanged = c.program === rec.program && c.tier === rec.tier && c.start === rec.start;
        if (since && rec.start < since && !unchanged) {
          return dateError("start", copy("Diamond Exec benefits start on or after 1 January 2027.", "鑽石行政卡權益最早於 2027 年 1 月 1 日生效。"));
        }
        if (state.settings.advanced) rec.increment = number("increment");
        if (c.currency && c.currency !== rec.currency) {
          toast(L("Keep the original currency or add a cycle"));
          return false;
        }
        const cycles = c.id
          ? state.cycles.map((x) => (x.id === c.id ? rec : x))
          : [...state.cycles, rec];
        try {
          migrate({ ...state, cycles });
        } catch {
          toast(L("Check programme, dates, costs and positive target"));
          return false;
        }
        if (
          state.visits.some((v) => v.cycle === rec.id && !Tracker.covers(rec, v))
        ) {
          toast(L("Reassign visits outside these dates first"));
          return false;
        }
        if(state.visits.some(v=>!v.cycle&&Tracker.covers(rec,v)&&cycles.some(x=>x.id!==rec.id&&Tracker.covers(x,v)))&&!confirm(L("Overlapping visits will be excluded until assigned. Continue?")))return false;
        if(!save({...state,cycles}))return false;
        selectedCycle = rec.id;
        forecast = 0;
        return true;
      },
    });
  }
  const cash = (c, n) =>
    n == null
      ? "—"
      : c.currency +
        " " +
        n.toLocaleString(lang(), {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
  function comparison() {
    const rows = state.cycles.slice().sort((a,b)=>b.start.localeCompare(a.start))
      .map(c=>({c,r:Tracker.summary(state,c)}));
    const max = Math.max(1,...rows.map(({r})=>r.eligible.length));
    return rows.map(({c,r})=>{
      const n=r.eligible.length;
      const end=c.end<todayYmd()?c.end:c.start>todayYmd()?copy("Upcoming","尚未開始"):copy("Today","今日");
      return `<article class="compare-cycle"><b>${esc(c.program)} · ${esc(c.tier)}</b>
        <small>${c.start} — ${end}</small>
        <progress max="${max}" value="${n}" aria-label="${L("Eligible visits")}"></progress>
        ${line("Eligible visits",n)}${line("Lounges",Tracker.pace(c,r).unique)}
        ${line("Membership acquisition cost",r.pending?copy("Pending FX","待換算"):cash(c,r.cost))}
        ${line("Average cost per lounge visit",cash(c,r.average))}</article>`;
    }).join("");
  }
  function cycleOutlook(c,r) {
    const p=Tracker.pace(c,r), n=r.eligible.length;
    const title=copy("Membership Wrapped","會籍回顧");
    if(c.end<todayYmd()) return `<button class="recap" data-do="cycle-wrap"><span>${c.start} — ${c.end}<b>${title}</b>${copy("View your completed cycle","查看已完結的會籍週期")}</span>${flightMark}</button>`;
    if(!p.elapsed) return "";
    const caption=copy("Days left","餘下日數");
    const monthly=p.monthly.toLocaleString(lang(),{maximumFractionDigits:1});
    const note=p.projected==null
      ? copy("Estimates start after 14 days and two eligible visits.","會籍生效滿 14 日及有兩次合資格到訪後開始估算。")
      : copy("Estimate based on eligible visits per day since activation.","按會籍生效至今的每日合資格到訪次數估算。");
    let target="";
    if (r.needed!=null && (n || r.needed)) {
      if (!r.needed) target=copy("You’ve reached your cost target.","每次到訪成本已達標。");
      else {
        target=copy(`${r.needed} more ${r.needed===1?"visit":"visits"} to reach ${cash(c,c.target)} per visit.`,`再到訪 ${r.needed} 次，每次成本即可降至 ${cash(c,c.target)} 或以下。`);
        if (p.projected!=null) target+=p.eta ? copy(" Estimated date · "," 預計達標日期 · ")+p.eta :
          copy(" At this pace, the target falls beyond expiry."," 按目前頻率，預計到期前未能達標。");
      }
    }
    return `<section class="panel outlook"><div class="pace-row">
      <div class="pace-ring" style="--elapsed:${100*(p.elapsed-1)/p.duration}%"><div><b>${p.remaining+1}</b><small>${caption}</small></div></div>
      <div><b>${copy("Your pace","到訪頻率")}</b><br>${monthly} ${copy("visits / month","次／月")}</div></div>
      ${p.projected==null?"":line(copy("Estimated visits by expiry","預計到期總到訪次數"),p.projected)+line(copy("Estimated cost per visit","預計每次到訪成本"),cash(c,p.average))}
      ${target?'<p>'+esc(target)+'</p>':""}<small>${note}</small></section>`;
  }
  function economics() {
    const c = current();
    let html = heading(t("cost.title")) + (c?"":action("new", "＋ Add membership"));
    if (!c && state.spends.length) return html + onboarding(c);
    if (!c)
      return (
        html +
        "<p>"+L("Add a membership to allocate acquisition costs across lounge visits. Select an existing transaction to assign it.")+"</p>"
      );
    const days = Math.max(
      0,
      (Date.parse(c.end) - Date.parse(todayYmd())) / 86400000 + 1,
    );
    const r = Tracker.summary(state, c, days ? forecast : 0),
      n = r.eligible.length,
      m = (x) => cash(c, x);
    const amount = r.pending
      ? r.pending + copy(" pending FX · incomplete", " 筆待換算 · 總額未完整")
      : r.cost == null ? L("No entries") : m(r.cost);
    const expiry = c.start>todayYmd()?copy("Upcoming","尚未開始"):days ? copy("Active","有效") : copy("Expired","已到期");
    html += cycleSelect("cycle", c.id) +
      `<section class="jade cost-summary">
        <div class="cost-inputs">
          ${line("Membership acquisition cost", amount)}
          ${line("Eligible visits", n)}
        </div>
        <div class="cost-average">${L("Average cost per lounge visit")}<h2>${esc(m(r.average))}</h2></div>
        <div class="cost-dates">${c.start} – ${c.end} · ${expiry}</div>
      </section>` +
      cycleOutlook(c,r) + onboarding(c) +
      '<div class="manage">'+action("edit","Edit membership")+action("new","Add membership")+"</div>";
    html += panel(
      line("After next visit", m(r.next)) +
      line("Target per visit", m(c.target)) +
      line("Additional visits needed", r.needed) +
      line("Total needed", r.required)
    );
    const toggle = (id,label) => `<details id="${id}" class="cost-fold" ${by(id)?.open?"open":""}><summary>${label}</summary>`;
    html += toggle("cost-analysis", copy("Cost analysis","成本分析"));
    html +=
      '<p class="hint">'+L("Acquisition cost allocation only. Excludes admission fees and wider membership benefits.")+' ' +
      (state.settings.advanced
        ? L("Counts visits explicitly assigned to this cycle via airline, card or lounge membership. Confirmed guests count only for beneficiary cost.")
        : L("Counts visits within validity except those assigned elsewhere or awaiting overlap review.")) +
      "</p>";
    if (state.settings.advanced)
      html += panel(
        [
          ["All visits", r.all.length],
          ["Attributed", n],
          ["Beneficiaries", n + r.guests],
        ]
          .map(([label, count]) =>
            line(
              L(label) + " · " + count,
              m(count && r.cost != null ? r.cost / count : null),
            ),
          )
          .join("") + line("Incremental acquisition cost", m(c.increment)),
      );
    if (r.cost != null) {
      const max = Math.max(10, n + 10, r.required || 0, n + forecast),
        height = Math.max(1, r.cost, c.target || 0),
        x = (i) => 8 + (284 * (i - 1)) / (max - 1),
        y = (a) => 132 - (124 * a) / height;
      const points = Array.from({ length: 301 }, (_, j) => {
        const i = max ** (j / 300);
        return x(i) + "," + y(r.cost / i);
      }).join(" ");
      html += panel(
        `<h3>${L("Cost dilution")}</h3><svg role="img" aria-label="${isZh()?`到訪 1 至 ${max} 次的平均成本，數值見下表。`:`Average acquisition cost from 1 to ${max} visits. Values below.`}" viewBox="0 0 300 142"><path stroke="currentColor" opacity=".3" d="M8 5V132H296"/><polyline points="${points}" stroke="currentColor" stroke-width="2" fill="none"/>${c.target ? `<path stroke="#ad813c" stroke-dasharray="5 3" d="M8 ${y(c.target)}H292"/>` : ""}${n ? `<circle fill="currentColor" cx="${x(n)}" cy="${y(r.average)}" r="5"/>` : ""}</svg>` +
          line((isZh()?"● 目前 · ":"● Current · ") + n, m(r.average)) +
          line((isZh()?"– – 目標 · ":"– – Target · ") + (r.required ?? "—"), m(c.target)) +
          [1, 5, 10]
            .map((k) => line(n + k + (isZh()?" 次":" visits"), m(r.cost / (n + k))))
            .join(""),
      );
      if (days)
        html += panel(
          "<h3>"+L("Expiry estimate")+"</h3>" +
            input("forecast", "Expected additional visits", forecast, "number") +
            line("Projected visits", r.total) +
            line("Estimated final average", m(r.forecast)),
        );
    }
    html += "<h3>"+L("Cycle comparison")+"</h3>" + panel(comparison()) + "</details>";
    const review = state.settings.advanced
      ? r.all.filter((v) => !v.method || v.method==="Unknown" || (!v.cycle && Tracker.membershipMethods.includes(v.method))).concat(r.review)
      : r.review;
    if (review.length)
      html += toggle("access-review", L("Review attribution")+" · "+review.length) +
        review
          .map((v) =>
            action(
              "review",
              v.date + " · " + loungeName(getLounge(v.loungeId)),
              v.id,
            ),
          )
          .join("")+"</details>";
    return (
      html +
      action("addCost", "＋ Add acquisition cost")
    );
  }
  function filteredVisits() {
    const c = state.cycles.find((c) => c.id === membership);
    return c
      ? Tracker.summary(state, c)
          .eligible.slice()
          .sort((a, b) => b.date.localeCompare(a.date))
      : visitsSorted();
  }
  const fold = (title, content) => '<details><summary>'+esc(title)+'</summary>'+content+'</details>';
  const section = (title, content) => '<section><h2>'+esc(title)+'</h2>'+content+'</section>';
  const knownAirport = code => code && code !== "?" && code !== "XXX";
  const knownAirports = st => st.airportRank.filter(a => knownAirport(a.key));
  const percent = (n, total) => total ? Math.round(n * 100 / total) + "%" : "—";

  // An eligible visit must coincide with the first recorded day for that lounge.
  function newly(st) {
    const first = new Map();
    for (const v of Tracker.actual(state.visits)) {
      if (!first.has(v.loungeId) || v.date < first.get(v.loungeId)) first.set(v.loungeId, v.date);
    }
    return new Set(st.visits.filter(v => first.get(v.loungeId) === v.date).map(v => v.loungeId)).size;
  }

  function breakdown(st) {
    const locations = [0,0,0], categories = [0,0,0,0];
    for (const item of st.loungeRank) {
      const lounge = getLounge(item.key);
      const airport = lounge?.airport;
      locations[!knownAirport(airport) ? 2 : airport === "HKG" ? 0 : 1] += item.count;
      const category = ["First","Business","First & Business"].indexOf(lounge?.class);
      categories[category < 0 ? 3 : category] += item.count;
    }
    return {locations, categories};
  }

  const flightMark = `<svg aria-hidden="true" viewBox="0 0 140 144" fill="none" stroke="currentColor">
    <g opacity=".34"><circle cx="106" cy="38" r="27"/><circle cx="106" cy="38" r="47"/>
    <circle cx="106" cy="38" r="67"/><circle cx="106" cy="38" r="87"/></g>
    <path d="M20 141Q20 65 90 44" stroke-dasharray="4 5" stroke-width="1.5"/>
    <path fill="currentColor" stroke="none" transform="rotate(60 106 38)" d="M104 32q2-18 4 0v3l13 9v3l-13-5v8l4 4v2l-6-2-6 2v-2l4-4v-8l-13 5v-3l13-9z"/>
  </svg>`;
  function traveller(st, {locations, categories}) {
    const n = st.total, top = st.loungeRank[0], airports = knownAirports(st).length;
    const rules = [
      [categories[0]*2 >= n, "First Class Regular","頭等貴賓室常客",
        copy(`${categories[0]} of your ${n} visits were to First lounges.`,`${n} 次到訪之中，有 ${categories[0]} 次在頭等貴賓室。`)],
      [top.count*5 >= n*3, "Creature of Comfort","熟悉的角落",
        copy(`${top.name} accounted for ${percent(top.count,n)} of your visits.`,`${top.name} 佔你到訪次數的 ${percent(top.count,n)}。`)],
      [locations[0]*5 >= n*3, "Home Hub Loyalist","香港樞紐常客",
        copy(`${locations[0]} of your ${n} lounge visits were at HKG.`,`${n} 次到訪之中，有 ${locations[0]} 次在香港機場。`)],
      [airports >= 5, "Global Nomad","環球旅人",
        copy(`Your lounge visits span ${airports} airports.`,`你的貴賓室足跡遍及 ${airports} 個機場。`)],
      [st.uniqueCount*2 >= n, "Lounge Explorer","貴賓室探索家",
        copy(`You visited ${st.uniqueCount} different lounges in ${n} stops.`,`${n} 次到訪，足跡遍及 ${st.uniqueCount} 間貴賓室。`)],
      [true, "Creature of Comfort","熟悉的角落",
        copy(`You returned to familiar lounges on ${n-st.uniqueCount} of ${n} visits.`,`${n} 次到訪之中，有 ${n-st.uniqueCount} 次重訪熟悉的貴賓室。`)]
    ];
    const match = rules.findIndex(rule => rule[0]);
    const [,en,zh,reason] = rules[match];
    const title = n < 5 ? copy("Taking shape","旅程初現") : copy(en,zh);
    const detail = n < 5 ? copy(`${n} of 5 visits recorded for this profile.`,`旅人檔案需要 5 次到訪，已記錄 ${n} 次。`) : reason;
    return {title,detail,rules,match,n};
  }
  function flyingDNA(st,data) {
    const {title,detail,rules,match,n}=traveller(st,data);
    const intro = copy("After 5 visits, the first rule that fits sets your profile.",
      "累積 5 次到訪後，按以下順序選出首個符合的類型。");
    const descriptions = [
      copy("At least half your visits are to First-only lounges.", "至少一半到訪屬純頭等貴賓室。"),
      copy("At least 60% of visits are to one lounge.", "至少六成到訪集中在同一間貴賓室。"),
      copy("At least 60% of visits are at HKG.", "至少六成到訪在香港機場。"),
      copy("You’ve visited lounges at 5 or more airports.", "到訪過至少 5 個機場的貴賓室。"),
      copy("At least half your visits are to different lounges.", "不同貴賓室的數目至少為到訪次數的一半。")
    ];
    const list = rules.slice(0,5).map(([,name,local],i) => {
      const selected = n >= 5 && i === match;
      return `<li${selected ? ' aria-current="true"' : ''}><b>${copy(name,local)}</b>${selected ? '<em>'+copy("You","你")+'</em>' : ''}<div>${descriptions[i]}</div></li>`;
    }).join("");
    const fallback = copy("If none fit, repeat visits make you a Creature of Comfort.",
      "如以上皆不符合，則按重訪習慣歸入「熟悉的角落」。");
    const repeat = n >= 5 && match === 5;
    const guide = `<p>${intro}</p><ol class="dna-list">${list}</ol><p${repeat ? ' aria-current="true"' : ''}>${repeat ? copy("Your match · ","你的類型 · ") : ""}${fallback}</p>`;
    return '<section class="jade dna">'+flightMark+'<strong>'+copy("Your Flying DNA","你的飛行基因")+'</strong><h2>'+
      esc(title)+'</h2><p>'+esc(detail)+'</p>'+fold(copy("How this works","分類方式"),guide)+'</section>';
  }

  function perspective(st, rows) {
    const year = +insightYear;
    const cut = year === +yearOf(todayYmd()) ? todayYmd().slice(5) : "12-31";
    const values = data => [data.total,data.uniqueCount,knownAirports(data).length,newly(data)];
    const previous = year && values(computeStats(year-1,rows.filter(v => v.date.slice(5) <= cut)));
    const labels = [L("Visits"),copy("Unique lounges","不同貴賓室"),L("Airports"),copy("New lounges","新收藏")];
    const tiles = values(st).map((n,i) => {
      const change = year ? n - previous[i] : 0;
      const delta = change > 0 ? "+"+change : String(change);
      return '<div><span>'+labels[i]+'</span><b>'+n+'</b>'+(year ? '<small>'+delta+'</small>' : '')+'</div>';
    }).join("");
    const through = year && parseYmd(year+"-"+cut)?.toLocaleDateString(isZh() ? "zh-HK" : "en-GB", { month: "short", day: "numeric" });
    const note = year ? copy(`${year} vs ${year-1} · change through ${through}`,`${year} 與 ${year-1} 年比較 · 截至 ${through} 的變化`) : "";
    return section(year ? copy("Your year in perspective","年度足跡") : copy("Your journey so far","歷年足跡"),
      '<div class="panel perspective">'+(note ? '<p>'+note+'</p>' : '')+'<div>'+tiles+'</div></div>');
  }

  function donut(title,labels,counts) {
    const total = counts.reduce((a,b)=>a+b,0);
    let start = 0;
    const legend = [], stops = [];
    counts.forEach((n,i) => {
      if (!n) return;
      const color = "var(--slice"+i+")";
      stops.push(color+" "+start+"%", color+" "+(start+=100*n/total)+"%");
      legend.push('<div><i style="background:'+color+'"></i>'+labels[i]+'<b>'+n+' · '+percent(n,total)+'</b></div>');
    });
    return '<div class="distribution"><div class="ring" aria-hidden="true" style="background:conic-gradient('+
      stops.join(",")+')"></div><div><b>'+title+'</b>'+legend.join("")+'</div></div>';
  }

  function habits(st, data) {
    const unknown = L("Unknown");
    return section(copy("Your travel habits","你的旅行習慣"),panel(
      donut(copy("Airport","機場"),["HKG",copy("Outports","外站"),unknown],data.locations) +
      donut(copy("Lounge category","貴賓室類別"),[classLabel("First"),classLabel("Business"),copy("Mixed","混合"),unknown],data.categories) +
      line(copy("Exploration · first visits","探索率 · 首訪"),percent(newly(st),st.total)) +
      line(copy("Visits per active month","每個活躍月份平均到訪"),(st.total/st.months.length).toFixed(1)) +
      visitDetails(st)));
  }

  function rankingLabel(lounge) {
    if (!lounge) return loungeName(null);
    const airport = lounge.airport;
    if (lounge.custom) return [airport, loungeName(lounge)].join(" · ");
    const {title, subtitle} = mostLoungeDisplay(lounge);
    const shortName = title === airport ? "" : title.replace(/^The /, "");
    const room = [shortName, subtitle].filter(Boolean).join(" ");
    return [airport, room].filter(Boolean).join(" · ");
  }

  function secondHome(st) {
    const top = st.loungeRank[0], lounge = getLounge(top.key);
    const tied = st.loungeRank.filter(l=>l.count===top.count).length;
    const label = tied > 1 ? copy("Joint most visited","並列到訪最多") : L("Most visited");
    const ranking = st.loungeRank.map(row => ({...row, name: rankingLabel(getLounge(row.key))}));
    const name = ranking[0].name;
    const subtitle = [cityName(lounge), label].filter(Boolean).join(" · ");
    return section(copy("Your second home","你的第二個家"),
      '<div class="panel"><div class="home-art"><div><small>'+esc(subtitle)+'</small><h3>'+esc(name)+'</h3><b>'+
      copy(top.count+" of "+st.total+" visits",st.total+" 次中有 "+top.count+" 次")+' · '+percent(top.count,st.total)+'</b></div>'+stampArtwork(lounge?.airport)+'</div>'+
      fold(t("stats.rankingLounges"),'<div class="bar-list lounge-ranking">'+barList(ranking)+'</div>')+
      fold(t("stats.rankingAirports"),'<div class="bar-list">'+barList(knownAirports(st))+'</div>')+'</div>');
  }

  function costTrend(st) {
    const ids = new Set(st.visits.map(v => v.id));
    const trends = state.cycles.filter(c=>!membership || c.id===membership).map(c => {
      const r = Tracker.summary(state,c);
      const counts = r.eligible.slice().sort((a,b)=>a.date.localeCompare(b.date))
        .flatMap((v,i)=>ids.has(v.id) ? [i+1] : []);
      if (!counts.length) return "";
      const endpoints = [...new Set([counts[0],counts.at(-1)])];
      const amounts = endpoints.map(n=>'<span>#'+n+' · '+esc(cash(c,Tracker.calculate(r.cost,n).average))+'</span>');
      return '<div class="cost-range"><b>'+esc(cycleLabel(c.id))+'</b><div>'+
        (r.pending ? copy("Pending conversion","待換算") : r.cost == null ? copy("No acquisition cost","尚未記錄會籍成本") : amounts.join(' → '))+'</div></div>';
    }).join("");
    const note = trends ? copy("Reconstructed averages use the current acquisition cost and the cycle visit count at each endpoint. Historical prices are unavailable.",
      "按現時記錄的會籍成本及會籍期內累計到訪次數，重建所選期間首次及最後到訪的平均成本，並非當時價格。") :
      copy("No eligible membership visits in this selection.","所選期間未有符合會籍條件的到訪。");
    return section(copy("Lounge Cost Trend","貴賓室成本趨勢"),panel(trends+'<p>'+note+'</p>'+
      action("open-cost",copy("Open Lounge Cost →","查看貴賓室成本 →"),membership,"cost-link")));
  }

  function insights(st, rows) {
    const data = breakdown(st);
    const recap = insightYear === "all" ? panel(copy("Choose a year for Lounge Wrapped.","請選擇年份以查看年度貴賓室回顧。")) :
      '<button class="recap" data-do="wrap"><span>'+insightYear+'<b>'+L("Lounge Wrapped")+'</b>'+
      copy("Preview your story →","預覽你的旅程 →")+'</span>'+flightMark+'</button>';
    return flyingDNA(st,data)+perspective(st,rows)+habits(st,data)+secondHome(st)+costTrend(st)+milestones(st)+recap;
  }
  // Draw directly into the export canvas so the preview and shared PNG agree.
  const wrappedPalette = {
    jade: "#00645f", deep: "#004f4c", ivory: "#faf9f5",
    secondary: "#416762", champagne: "#c3a371"
  };
  function drawWrappedSky(ctx, airport) {
    const {jade, deep, ivory, champagne} = wrappedPalette;
    ctx.save();
    ctx.fillStyle = ivory;
    ctx.fillRect(0, 0, 1080, 1920);
    ctx.fillStyle = "#efdfbf";
    ctx.beginPath();
    ctx.arc(844, 493, 127, 0, 2*Math.PI);
    ctx.fill();

    // A single fine flight path above the distant ridges.
    ctx.strokeStyle = champagne;
    ctx.lineWidth = 3;
    ctx.stroke(new Path2D("M-10 493C388 435 793 465 922 170"));
    ctx.save();
    ctx.translate(936,140);
    ctx.rotate(.42);
    ctx.scale(.74,.74);
    ctx.fillStyle = jade;
    ctx.fill(new Path2D("M-6 -16Q0 -87 6 -16L7 -9L55 21V30L7 15L6 43L20 55V61L0 55L-20 61V55L-6 43L-7 15L-55 30V21L-7 -9Z"));
    ctx.restore();

    const ridges = [
      ["#dce9e3","M0 463Q92 406 180 451T383 483Q490 443 581 481T799 513Q917 495 1080 403V744H0Z"],
      ["#b8d6ce","M0 546Q121 512 197 482T389 515Q529 586 709 530T907 499Q1021 534 1080 506V744H0Z"],
      ["#83b7ad","M0 493Q84 498 205 563T439 570Q533 527 642 578T859 559Q960 502 1080 494V744H0Z"],
      ["#408e86","M0 627Q153 519 334 602T722 592Q802 560 925 595T1080 573V744H0Z"],
      [jade,"M0 592C214 570 281 713 578 654S881 565 1080 659V744H0Z"]
    ];
    for (const [color,path] of ridges) {
      ctx.fillStyle = color;
      ctx.fill(new Path2D(path));
    }
    if (Object.hasOwn(skylines,airport)) {
      const [shape,detail] = skylines[airport];
      ctx.save();
      ctx.translate(100,418);
      ctx.scale(5.5,5.5);
      ctx.fillStyle = ctx.strokeStyle = deep;
      ctx.lineJoin = "round";
      ctx.lineWidth = 1.1;
      ctx.fill(new Path2D(shape));
      ctx.stroke(new Path2D(detail));
      ctx.restore();
    }
    ctx.fillStyle = deep;
    ctx.fill(new Path2D("M0 664Q150 696 375 685T735 688Q890 698 1080 639V1130H0Z"));
    ctx.fillStyle = "#ffffff35";
    for (const [x,y,w] of [[28,718,237],[305,718,78],[112,737,208],[825,711,125],[748,729,277],[846,747,87]]) {
      ctx.fillRect(x,y,w,2);
    }
    ctx.restore();
  }

  function storyNight(ctx,airport) {
    ctx.save();
    ctx.fillStyle="#103d36";
    ctx.fillRect(0,0,1080,1920);
    ctx.strokeStyle="#e6c99155";
    ctx.lineWidth=3;
    for(const radius of [175,255,335,415,495]){
      ctx.beginPath();ctx.arc(826,650,radius,0,2*Math.PI);ctx.stroke();
    }
    ctx.fillStyle="#ebcf9c";
    ctx.beginPath();ctx.arc(826,650,122,0,2*Math.PI);ctx.fill();
    ctx.strokeStyle="#ebcf9c";ctx.lineWidth=4;
    ctx.setLineDash([10,17]);
    ctx.stroke(new Path2D("M-30 636Q132 560 310 553T634 373"));
    ctx.setLineDash([]);
    ctx.fill(new Path2D("M620 352L715 305L656 396L650 360Z"));
    ctx.fillStyle="#246052";
    ctx.fill(new Path2D("M0 836L332 682L457 746L728 612L960 737L1080 650V1020H0Z"));
    ctx.fillStyle="#0b2e29";
    ctx.fill(new Path2D("M0 841Q124 775 308 847T753 826L1080 755V1920H0Z"));
    if (Object.hasOwn(skylines,airport)) {
      ctx.save();ctx.translate(42,518);ctx.scale(6.25,6.25);
      ctx.lineWidth=1.2;ctx.strokeStyle="#0b2e29";
      ctx.fill(new Path2D(skylines[airport][0]));
      ctx.stroke(new Path2D(skylines[airport][1]));ctx.restore();
    }
    ctx.fillStyle="#8ec5b888";
    for(const [x,y,w] of [[121,916,219],[83,940,140],[458,916,392],[778,952,170],[461,977,114]]) ctx.fillRect(x,y,w,3);
    ctx.restore();
  }
  function cycleWrapped() {
    const c=current();
    if (!c || c.end>=todayYmd()) return;
    const r=Tracker.summary(state,c);
    const title=copy("Membership Wrapped","會籍回顧");
    openSheet({title,hideSave:true,body:
      '<label class="control"><input type="checkbox" id="cycle-personal">'+copy("Show programme and tier","顯示計劃及級別")+'</label>'+
      (r.cost==null?"":'<label class="control"><input type="checkbox" id="cycle-money">'+copy("Include costs","顯示成本")+'</label>')+
      '<canvas width="1080" height="1920"></canvas><button class="primary" id="download">'+L("Download PNG")+'</button><button class="soft" id="share" hidden>'+L("Share image")+'</button>',
      onMount(sheet) {
        const canvas=sheet.querySelector("canvas"),ctx=canvas.getContext("2d");
        const {jade,deep,ivory,secondary}=wrappedPalette;
        function draw() {
          const lines=[];
          const privateInfo=by("cycle-personal").checked, money=by("cycle-money")?.checked;
          drawWrappedSky(ctx,privateInfo?getLounge(r.eligible[0]?.loungeId)?.airport:null);
          function textAt(value,y,size,color=deep) {
            lines.push(value);
            ctx.font='700 '+size+'px "Helvetica Neue","PingFang TC",system-ui,sans-serif';
            ctx.fillStyle=color;
            ctx.fillText(value,540,y,920);
          }
          ctx.textAlign="center";
          textAt(title,270,84);
          textAt(c.start+" — "+c.end,350,46,secondary);
          textAt(r.eligible.length,964,240,ivory);
          textAt(L("Eligible visits"),1050,58,ivory);
          textAt(privateInfo?c.program+" · "+c.tier:copy("Your membership","你的會籍"),1260,64);
          textAt(L("Lounges")+" · "+Tracker.pace(c,r).unique,1360,56,jade);
          if (money) {
            textAt(L("Membership acquisition cost")+" · "+cash(c,r.cost),1510,44,secondary);
            textAt(L("Average cost per lounge visit"),1610,42,secondary);
            textAt(cash(c,r.average),1710,76);
          }
          textAt(brand.name,1840,48,jade);
          textAt(brand.tagline,1890,32,secondary);
          publishCanvas(canvas,lines,"membership-"+c.end);
        }
        sheet.onchange=draw;
        draw();
      }});
  }
  function publishCanvas(canvas,lines,name) {
    canvas.setAttribute("role","img");
    canvas.setAttribute("aria-label",lines.join(" · "));
    const share=by("share");
    share.hidden=true;
    const revision=canvas.revision=(canvas.revision||0)+1;
    by("download").onclick=()=>download(canvas.toDataURL(),name+".png");
    canvas.toBlob(blob=>{
      if (!blob || revision!==canvas.revision || !canvas.isConnected) return;
      const file=new File([blob],name+".png",{type:"image/png"});
      share.hidden=!navigator.canShare?.({files:[file]});
      share.onclick=()=>navigator.share({files:[file]}).catch(()=>toast(L("Download available")));
    });
  }
  function wrapped() {
    const st = computeStats(insightYear,filteredVisits()),
      top = st.loungeRank[0];
    const cycle = state.cycles.find(c=>c.id===membership) || current();
    const result = cycle && Tracker.summary(state,cycle);
    const showCost = result?.average != null && result.eligible.some(v=>yearOf(v.date)===insightYear);
    const earned = selectedBadges(st).filter(b=>b.earned);
    openSheet({
      title: L("Lounge Wrapped"),
      hideSave: true,
      body: `<div class="story-nav"><button class="soft" aria-label="${copy("Previous page","上一頁")}">‹</button><select aria-label="${copy("Story page","回顧頁面")}"></select><button class="soft" aria-label="${copy("Next page","下一頁")}">›</button></div>` +
        '<label class="control"><input type="checkbox" checked id="personal"> ' + copy("Show lounge details, profile and awards","顯示貴賓室詳情、旅人檔案及成就") + '</label><label class="control"><input type="checkbox" id="finance"> ' + copy("Include membership and cycle average","顯示會籍及週期平均成本") + '</label><canvas width="1080" height="1920"></canvas><button class="primary" id="download">' + L("Download PNG") + '</button><button class="soft" id="share">' + L("Share image") + '</button>',
      onMount(sheet) {
        const canvas = sheet.querySelector("canvas"),
          ctx = canvas.getContext("2d");
        by("finance").parentElement.hidden = !showCost;
        if (!showCost) by("finance").disabled=true;
        const profile=traveller(st,breakdown(st));
        const pages=[
          copy("Year in review","年度總覽"),
          copy("Your year with Loungely","與 Loungely 同行的一年"),
          copy("Journey in numbers","旅程數字"),
          copy("Your Flying DNA","你的飛行基因"),
          copy("Your second home","你的第二個家"),
          copy("Passport collection","護照收藏"),
          copy("Membership value","會籍價值"),
          copy("See you in the lounge","貴賓室再見")
        ];
        const bar=sheet.querySelector(".story-nav");
        const menu=bar.querySelector("select");
        let index=0;
        function options() {
          const allowed=pages.map((title,i)=>i).filter(i=>{
            if(i===6) return showCost && by("finance").checked;
            return ![3,4,5].includes(i) || by("personal").checked;
          });
          if(!allowed.includes(index)) index=0;
          menu.replaceChildren(...allowed.map(i=>new Option((i?i+" · ":"")+pages[i],i,false,i===index)));
          bar.querySelectorAll("button").forEach((button,i)=>{
            button.disabled=index===(i?allowed.at(-1):0);
            button.onclick=()=>{index=allowed[allowed.indexOf(index)+(i?1:-1)];draw();};
          });
        }
        menu.onchange=()=>{index=Number(menu.value);};


        function draw() {
          options();
          const lines = [];
          const {jade, deep, ivory, secondary, champagne} = wrappedPalette;
          const personal = by("personal").checked && top;
          const financial = showCost && by("finance").checked;
          const lounge = personal ? getLounge(top.key) : null;
          if(!index) drawWrappedSky(ctx, lounge?.airport);
          const font = isZh()
            ? '"PingFang TC", "PingFang HK", "Noto Sans CJK HK", "Noto Sans CJK TC", system-ui, sans-serif'
            : '"Helvetica Neue", "Helvetica", "Arial", system-ui, sans-serif';
          function write(text, x, y, size, color, maxWidth, weight=500) {
            ctx.fillStyle = color;
            ctx.font = weight+" "+size+"px "+font;
            lines.push(String(text));
            ctx.fillText(text, x, y, maxWidth);
          }
          if(index) {
            const rows=st.loungeRank;
            const currentLounge=personal && index===7?getLounge(st.visits[0].loungeId):lounge;
            const night=[1,3,7].includes(index);
            if(night) storyNight(ctx,currentLounge?.airport);
            else drawWrappedSky(ctx,currentLounge?.airport);
            ctx.textAlign="left";
            write(brand.name+"   /   "+insightYear,76,140,47,night?"#ebcf9c":jade,724,700);
            write(pages[index],76,280,84,night?ivory:deep,860,750);
            ctx.textAlign="center";
            const hero=(value,label)=>{
              const len=String(value).length;
              write(value,540,night?1240:946,len<5?232:len<12?112:82,ivory,954,750);
              write(label,540,night?1330:1050,47,"#edd6ab",932,600);
            };
            const list=(items)=>{
              items.forEach(([label,value],i)=>{
                const y=1240+i*139;
                ctx.textAlign="left";
                write(label,82,y,43,secondary,500,600);
                ctx.textAlign="right";
                write(value,998,y,50,deep,390,700);
                ctx.fillStyle="#cbdad5";ctx.fillRect(82,y+44,916,2);
              });
            };
            const caption=(title,body)=>{
              write(title,540,night?1480:1370,74,night?ivory:jade,938,700);
              write(body,540,night?1580:1502,46,night?"#b7dcd2":secondary,944);
            };
            if(index===1) {
              hero(insightYear,L("Lounge Wrapped"));
              caption(st.total+" · "+L("Lounge visits"),brand.tagline);
            } else if(index===2) {
              hero(st.total,L("Lounge visits"));
              list([[L("Lounges"),st.uniqueCount],[L("Airports"),knownAirports(st).length],
                [copy("New lounges","新收藏"),newly(st)],[copy("Active months","有到訪的月份"),st.months.length]]);
            } else if(index===3) {
              hero(profile.title,insightYear+" · "+brand.name);
              caption(st.total+" · "+L("Lounge visits"),profile.detail);
            } else if(index===4) {
              hero(rankingLabel(lounge),rows[1]?.count===top.count?copy("Joint most visited","並列到訪最多"):L("Most visited"));
              caption(percent(top.count,st.total),top.count+" / "+st.total+" · "+L("Lounge visits"));
            } else if(index===5) {
              hero(st.uniqueCount,st.uniqueCount===1?copy("Lounge","貴賓室"):L("Lounges"));
              rows.slice(0,4).forEach((row,i)=>{
                const place=getLounge(row.key), y=1250+i*148;
                if(Object.hasOwn(skylines,place?.airport)){
                  ctx.save();
                  ctx.translate(82,y-70);
                  ctx.strokeStyle=jade;ctx.lineWidth=2;
                  for(const path of skylines[place.airport]) ctx.stroke(new Path2D(path));
                  ctx.restore();
                }
                ctx.textAlign="left";
                write(rankingLabel(place),280,y-12,46,deep,590,700);
                ctx.textAlign="right";
                write("× "+row.count,994,y-12,42,secondary,119);
              });
            } else if(index===6) {
              hero(cash(cycle,result.average),L("Average cost per lounge visit"));
              caption(cycle.program+" · "+cycle.tier,cycle.start+" — "+cycle.end);
              write(result.eligible.length+" · "+L("Eligible visits"),540,1610,46,deep,900);
            } else {
              hero(brand.name,brand.tagline);
              caption(insightYear+" · "+st.total+" "+L("Lounge visits"),copy("Until the next journey.","期待下次再同行。"));
              if(personal) write(earned.filter(b=>b.id!=="runner").slice(-2).map(b=>t("badge."+b.id)).join("   ·   "),540,1680,40,"#ebcf9c",938);
            }
            ctx.textAlign="left";
            write(brand.name,82,1836,48,night?"#ebcf9c":jade,740,700);
            ctx.textAlign="right";
            write("0"+index,998,1836,48,night?"#b7dcd2":secondary,120,600);
            publishCanvas(canvas,lines,"loungely-"+insightYear+"-0"+index);
            return;
          }
          ctx.textAlign = "left";
          write(insightYear, 77, 180, 123, jade, 600, 650);
          write(L("Lounge Wrapped"), 78, 294, 94, deep, 750, 700);
          ctx.textAlign = "center";
          write(st.total, 540, 965, 288, ivory, 920, 700);
          write(L("Lounge visits"), 540, 1058, 59, ivory, 920, 600);
          const offset = personal ? 0 : 104;
          const metrics = [
            [st.uniqueCount, L("Lounges")],
            [knownAirports(st).length, L("Airports")],
            [newly(st), copy("New lounges","新收藏")]
          ];
          metrics.forEach(([value,label], i) => {
            const x = 210+i*330;
            write(value, x, 1282+offset, personal ? 104 : 118, jade, 275, 650);
            write(label, x, 1351+offset, 44, secondary, 291);
            if (i<2) {
              ctx.fillStyle = "#cbdad5";
              ctx.fillRect(x+164,1211+offset,2,135);
            }
          });
          if (personal) {
            const gap = financial ? 0 : 44;
            const tied = st.loungeRank[1]?.count === top.count;
            const label = tied ? copy("Joint most visited","並列到訪最多") : L("Most visited");
            ctx.fillStyle = champagne;
            ctx.fillRect(482,1405+gap/2,116,4);
            write(label+"  ·  "+percent(top.count,st.total), 540, 1480+gap, 42, secondary, 920);
            write(rankingLabel(lounge), 540, 1570+gap, 78, deep, 920, 700);
            const awards = earned.filter(b => b.id !== "runner" || financial).reverse().slice(0,2);
            write(awards.map(b=>t("badge."+b.id)).join("   ·   "), 540, 1640+gap*1.5, 40, secondary, 930);
          }
          if (financial) {
            write(cycleLabel(cycle.id),540,1712,36,secondary,910);
            write(cash(cycle,result.average)+copy(" / visit · full cycle","／次 · 完整會籍週期"),540,1772,44,deep,930,600);
          }
          ctx.fillStyle = "#cbdad5";
          ctx.fillRect(80,1820,920,2);
          write(brand.name,540,1862,42,jade,920,700);
          write(brand.tagline,540,1901,31,secondary,920,500);
          publishCanvas(canvas,lines,"wrapped-"+insightYear);
        }
        sheet.onchange = draw;
        draw();
      },
    });
  }
  function download(url, name) {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
  }
  function recovery() {
    return [
      [STORAGE_KEY, "Export original v1"],
      [previousKey, "Export pre-restore copy"],
      [liveKey, "Export current raw data"],
    ]
      .filter(([k]) => {try{return localStorage.getItem(k)!=null}catch{return false}})
      .map(([k, l]) => action("recover", l, k))
      .join("");
  }
  function preferences() {
    const s = state.settings;
    return (
      heading(L("Settings")) +
      select("theme", "Appearance", ["System", "Light", "Dark"], s.theme) +
      select(
        "mode",
        "Tracking",
        ["Essential", "Advanced"],
        s.advanced ? "Advanced" : "Essential",
      ) +
      (s.advanced
        ? select("defaultMethod", "Default access", Tracker.methods, s.method) +
          cycleSelect("defaultCycle", s.primary, "No default")
        : "") +
      networks() +
      action("personal",copy("Personal greeting","個人問候")) +
      action("smart-setup",smartLabel()) +
      action("manage", "Manage memberships") +
      action("tour", copy("Replay tour", "重新觀看導覽")) +
      "<h3>"+L("Backup & restore")+"</h3>" +
      line("Last confirmed export", s.backup?.slice(0, 10)) +
      select("reminder", "Monthly reminder", ["Off", "On"], s.reminder) +
      action("history",copy("Local snapshots","本機快照")) +
      action("share-backup",copy("Save JSON to Files","儲存 JSON 至「檔案」")) +
      action("verify",copy("Check backup file","驗證備份檔案")) +
      '<input type="file" id="verify-file" accept=".json,application/json" hidden>' +
      action("csv",copy("Export visits · CSV","匯出到訪記錄 · CSV")) +
      recovery()
    );
  }
  document.addEventListener("change", (e) => {
    const id = e.target.id,
      v = e.target.value;
    const keys = {
      theme: "theme",
      mode: "advanced",
      network: "network",
      defaultMethod: "method",
      defaultCycle: "primary",
      reminder: "reminder",
    };
    if (Object.hasOwn(keys, id)) {
      state.settings[keys[id]] = id === "mode" ? v === "Advanced" : v;
      if (!save()) return false;
    } else if (id === "airport") airport = v;
    else if (id === "year") insightYear = v;
    else if (id === "membership") membership = v;
    else if (id === "cycle") {
      selectedCycle = v;
      forecast = 0;
    } else if (id === "forecast") {
      if (!Number.isSafeInteger(+v) || +v < 0 || +v > 1e6) {
        toast(L("Enter a whole visit count"));
        return;
      }
      forecast = +v;
    } else return;
    if (id === "network" || id === "airport") {
      if (currentTab === "passport") passport(id);
      return;
    }
    render();
    if(e.target.tagName==="SELECT")by(id)?.focus({preventScroll:true});
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-do]");
    if (!b) return;
    const { do: key, arg } = b.dataset;
    switch (key) {
      case "smart":return smartPicker(!!smartPreferences()?.gps);
      case "smart-setup":return smartSettings();
      case "personal":return personalSettings();
      case "history":return historySettings();
      case "share-backup":return exportJson(true);
      case "csv":return visitsCsv();
      case "verify":return by("verify-file").click();
      case "log":
        return openVisitSheet();
      case "addCost":
        return openSpendSheet();
      case "assign-costs":return assignPastCosts();
      case "remove-cycle":return removeMembership();
      case "tour":return introduceVersion(true);
      case "manage":
        return setTab("cost");
      case "new":
        return editCycle();
      case "edit":
        return editCycle(current());
      case "view":
        if (arg === "Calendar") selectedYmd = null;
        state.settings.view = arg;
        if (!save()) return false;
        break;
      case "filter":
        filter = arg;
        break;
      case "custom":
        return openCustomLoungeSheet(() => {
          state.settings.network = "Personal";
          if (!save()) return false;
        });
      case "detail":
        return detail(arg);
      case "favorite":
        state.favorites = state.favorites.includes(arg)
          ? state.favorites.filter((x) => x !== arg)
          : [...state.favorites, arg];
        if (!save()) return false;
        closeSheet();
        break;
      case "future":return openVisitSheet(state.visits.find(v=>v.id===arg));
      case "review": {
        const v = state.visits.find((v) => v.id === arg);
        if (state.settings.advanced) return openVisitSheet(v);
        if (confirm((isZh()?"只分配給 ":"Assign only to ") + cycleLabel(current().id) + "?")) {
          v.cycle = current().id;
          if (!save()) return false;
        }
        break;
      }
      case "open-cost":
        if (arg && arg !== selectedCycle) {
          selectedCycle = arg;
          forecast = 0;
        }
        return setTab("cost");
      case "cycle-wrap":return cycleWrapped();
      case "wrap":
        return wrapped();
      case "recover":return exportRaw(arg);
    }
    render();
  });
  function oldCosts() {
    return spendsSorted().filter((r) => !r.cycle);
  }
  function onboarding(c) {
    const n = state.spends.filter(r=>!r.cycle).length;
    if (!n) return "";
    return panel(
      line(copy("Unassigned costs", "未分配成本"), n) +
        '<p class="hint">' +
        (c
          ? copy(
              "Select past transactions by date. Only confirmed selections count toward a membership.",
              "按日期選擇交易。只有已確認的項目才會計入會籍成本。",
            )
          : copy(
              "Start with your programme, tier and validity dates. Assign past costs separately after setup.",
              "先設定會籍計劃、級別及有效期，再自行分配過往成本。",
            )) +
        "</p>" +
        (c
          ? action("assign-costs", copy("Assign past costs", "分配過往成本"))
          : ""),
    );
  }
  function assignPastCosts() {
    const rows = oldCosts();
    const list = rows
      .map(
        (r, i) =>
          `<label class="batch-row"><input type="checkbox" value="${i}"><span>${esc(r.description || r.id)}<small>${esc(formatDate(r.date))} · ${esc(cash(r, r.amount))}</small></span></label>`,
      )
      .join("");
    openSheet({
      title: copy("Assign past costs", "分配過往成本"),
      saveLabel: copy("Review", "確認"),
      body:
        cycleSelect("batch-cycle", current().id) +
        input("batch-from", copy("From", "由"), "", "date") +
        input("batch-to", copy("Through", "至"), "", "date") +
        '<p class="hint">' +
        copy(
          "Filter by transaction date, including costs before validity. Changing dates clears the selection.",
          "按交易日期篩選，可包括生效前的成本。更改日期會清除已選項目。",
        ) +
        "</p>" +
        '<label class="batch-row"><input type="checkbox" id="batch-all">' +
        copy("Select all shown", "選擇全部顯示項目") +
        '</label><p role="status" id="selected-count"></p><div class="group" id="batch-list">' +
        list +
        "</div>",
      onMount(sheet) {
        const boxes = [...sheet.querySelectorAll("#batch-list input")];
        const all = by("batch-all");
        function count() {
          const visible = boxes.filter((box) => !box.parentElement.hidden);
          const selected = visible.filter((box) => box.checked);
          all.checked = visible.length > 0 && visible.length === selected.length;
          all.indeterminate = selected.length > 0 && !all.checked;
          all.disabled = !visible.length;
          by("selected-count").textContent =
            copy("Selected", "已選") +
            " · " +
            selected.length +
            " / " +
            visible.length;
        }
        function filterDates() {
          const from = value("batch-from"),
            to = value("batch-to");
          by("batch-to").min = from;
          boxes.forEach((box, i) => {
            const date = rows[i].date;
            box.parentElement.hidden = date < from || !!(to && date > to);
            box.checked = false;
          });
          count();
        }
        by("batch-from").oninput = by("batch-to").oninput = filterDates;
        by("batch-list").onchange = count;
        all.onchange = () => {
          boxes.forEach(
            (box) => (box.checked = !box.parentElement.hidden && all.checked),
          );
          count();
        };
        filterDates();
      },
      onSave(sheet) {
        const target = value("batch-cycle");
        const selected = [...sheet.querySelectorAll("#batch-list input:checked")]
          .filter((box) => !box.parentElement.hidden)
          .map((box) => rows[box.value]);
        if (!selected.length) {
          toast(copy("Choose at least one cost.", "請選擇至少一筆成本。"));
          return false;
        }
        const sums = sumsByCurrency(selected);
        const totals = Object.keys(sums)
          .map((currency) => cash({ currency }, sums[currency]))
          .join(" · ");
        const prompt =
          copy("Assign selected costs to ", "將所選成本分配至 ") +
          cycleLabel(target) +
          "?\n" +
          selected.length +
          copy(" transactions", " 筆交易") +
          " · " +
          totals +
          "\n" +
          copy(
            "Foreign amounts require confirmed conversions.",
            "外幣金額需要確認換算。",
          );
        if (!confirm(prompt)) return false;
        const next = Tracker.assignCosts(
          state,
          selected.map((row) => row.id),
          target,
        );
        if (!save(next)) return false;
        selectedCycle = target;
        forecast = 0;
        toast(copy("Costs assigned", "成本已分配"));
        return true;
      },
    });
  }
  function removeMembership() {
    const source = current();
    const other = state.cycles.filter((c) => c.id !== source.id);
    const linked = {
      visits: state.visits.filter((r) => r.cycle === source.id),
      spends: state.spends.filter((r) => r.cycle === source.id),
      primary: state.settings.primary === source.id ? [source] : [],
    };
    const labels = {
      visits: copy("Linked visits", "已連結到訪"),
      spends: copy("Linked costs", "已連結成本"),
      primary: copy("Default membership", "預設會籍"),
    };
    const keys = Object.keys(linked).filter((k) => linked[k].length);
    const prompts = keys
      .map((key) => {
        const eligible = other.filter(
          (c) =>
            key !== "visits" || linked.visits.every((v) => Tracker.covers(c, v)),
        );
        return select(
          "move-" + key,
          labels[key] + " · " + linked[key].length,
          [
            ["", copy("Choose…", "請選擇…")],
            ["@clear", copy("Leave unassigned", "取消分配")],
            ...eligible.map((c) => [c.id, cycleLabel(c.id)]),
          ],
          "",
        );
      })
      .join("");
    openSheet({
      title: copy("Remove membership", "移除會籍"),
      saveLabel: copy("Review", "確認"),
      body:
        panel(
          esc(cycleLabel(source.id)) +
            "<p>" +
            esc(source.start + " – " + source.end) +
            "</p>",
        ) +
        "<p>" +
        copy(
          "The cycle, target and incremental cost will be removed. Visits and transactions will be kept.",
          "將移除此週期、目標及額外成本。所有到訪及交易記錄均會保留。",
        ) +
        "</p>" +
        prompts +
        '<p class="hint">' +
        copy(
          "Visit destinations must cover every linked date. Essential mode may count unassigned visits in other valid cycles. Currency equivalents remain tied to their original currency.",
          "到訪只可轉至涵蓋所有相關日期的會籍。基本模式可能把未分配的到訪計入其他有效週期。已確認的換算金額仍綁定原有貨幣。",
        ) +
        "</p>",
      onSave() {
        const targets = {};
        const preview = [copy("Remove ", "移除 ") + cycleLabel(source.id) + "?"];
        for (const key of keys) {
          const choice = value("move-" + key);
          if (!choice) {
            by("move-" + key).focus();
            toast(
              copy(
                "Choose a destination for every group.",
                "請為每類記錄選擇處理方式。",
              ),
            );
            return false;
          }
          targets[key] = choice === "@clear" ? "" : choice;
          preview.push(
            labels[key] +
              " (" +
              linked[key].length +
              ") → " +
              (cycleLabel(targets[key]) || L("Unassigned")),
          );
        }
        const next = Tracker.removeCycle(state, source.id, targets);
        for (const c of next.cycles) {
          const before = Tracker.summary(state, c).eligible.length,
            after = Tracker.summary(next, c).eligible.length;
          if (before !== after)
            preview.push(
              cycleLabel(c.id) +
                " · " +
                L("Visits") +
                " " +
                before +
                " → " +
                after,
            );
        }
        if (!confirm(preview.join("\n"))) return false;
        if (!save(next)) return false;
        selectedCycle = targets.visits || targets.spends || "";
        if (membership === source.id) membership = "";
        forecast = 0;
        toast(copy("Membership removed", "會籍已移除"));
        return true;
      },
    });
  }
  const introKey = "loungely-tour-v2.1";
  const tourTabs = ["visits", "passport", "cost", "stats"];
  function tourTarget() {
    if (currentTab === "visits") return [
      '[data-do="log"]',
      copy("Tap Log a Lounge Visit to try it. Only the lounge and date are required.",
        "點按記錄到訪試試看。只需選擇貴賓室和日期。"),
    ];
    if (currentTab === "passport") return by("view-passport").querySelector(".stamp") ? [
      ".stamp",
      copy("Tap a stamp to see the lounge or save it as a favourite. Your first visit fills it in.",
        "點按印章查看貴賓室或加入最愛。首次到訪後，印章就會上色。"),
    ] : [
      "#airport",
      copy("Try a different airport or collection to find a lounge.", "選擇其他機場或收藏系列，尋找貴賓室。"),
    ];
    if (currentTab === "cost") return current() ? [
      '[data-do="edit"]',
      copy("Open your membership to review the dates that determine which visits count.",
        "打開會籍查看有效期，了解哪些到訪會計入成本。"),
    ] : [
      '[data-do="new"]',
      copy("Tap Add membership to see how to set your tier and benefit dates. You can cancel without saving.",
        "點按新增會籍，看看如何設定級別及有效期。你可以取消而不儲存。"),
    ];
    return [".profile-filters .control",
      copy("Try the year filter to explore your travel habits. Your profile grows with each visit.",
        "試試選擇年份，探索你的旅遊習慣。每次到訪都會豐富你的旅遊檔案。")];
  }
  function endTour() {
    by("intro")?.remove();
    by("app").removeAttribute("data-touring");
    document.querySelector(".tour-target")?.classList.remove("tour-target");
    document.removeEventListener("keydown", escapeTour);
  }
  function escapeTour(event) {
    if (event.key === "Escape" && !sheetStack.length && !event.target.closest(".sheet")) endTour();
  }
  function syncTour() {
    const guide = by("intro");
    if (!guide) return;
    const index = tourTabs.indexOf(currentTab);
    if (index < 0) return endTour();
    const [selector, hint] = tourTarget();
    const target = by("view-" + currentTab).querySelector(selector);
    if (!target) return endTour();
    document.querySelector(".tour-target")?.classList.remove("tour-target");
    target.classList.add("tour-target");
    const changed = guide.dataset.tab !== currentTab;
    guide.dataset.tab = currentTab;
    const label = (index + 1) + " / " + tourTabs.length + " · " + t("tab." + currentTab);
    if (changed || by("intro-copy").dataset.hint !== hint) {
      by("intro-copy").dataset.hint = hint;
      by("intro-copy").innerHTML = `<section><strong>${esc(label)}</strong><p>${esc(hint)}</p></section>`;
    }
    by("intro-back").hidden = index === 0;
    by("intro-next").textContent = index === tourTabs.length - 1
      ? copy("Finish", "完成") : copy("Next", "下一步");
    if (changed) requestAnimationFrame(() => {
      if (!guide.isConnected || !target.isConnected || sheetStack.length) return;
      const box = target.getBoundingClientRect();
      const bottom = guide.getBoundingClientRect().top - 16;
      if (box.bottom > bottom) window.scrollBy(0, box.bottom - bottom);
    });
  }
  function introduceVersion(replay = false) {
    if (by("intro") || (!replay && localStorage.getItem(introKey))) return;
    const guide = document.createElement("aside");
    guide.id = "intro";
    guide.setAttribute("aria-label", copy("Loungely tour", "Loungely 導覽"));
    guide.innerHTML = `<div aria-live="polite" aria-atomic="true" id="intro-copy"></div>
      <div class="intro-actions">
        <button id="intro-skip">${copy("Skip","略過")}</button>
        <button id="intro-back">${copy("Back","上一步")}</button>
        <button id="intro-next">${copy("Next","下一步")}</button>
      </div>`;
    const app = by("app");
    app.append(guide);
    app.dataset.touring = "";
    by("intro-skip").onclick = endTour;
    by("intro-back").onclick = () => {
      setTab(tourTabs[tourTabs.indexOf(currentTab) - 1]);
      if (by("intro-back")?.hidden) by("intro-next").focus({preventScroll:true});
    };
    by("intro-next").onclick = () => {
      const next = tourTabs[tourTabs.indexOf(currentTab) + 1];
      if (!next) endTour();
      setTab(next || "visits");
    };
    document.addEventListener("keydown", escapeTour);
    if (replay) setTab("visits");
    else syncTour();
    try { localStorage.setItem(introKey, "seen"); } catch { /* Still dismissible without storage. */ }
  }
  function init() {
    try {
      load();
    } catch (error) {
      if (!state) state = defaultState();
      document.body.innerHTML =
        '<main class="view recovery"><div class="view-inner">' +
        (isZh()
          ? "<h1>無法載入資料</h1><p>原有記錄已保留。請匯出資料並檢查儲存空間後再試。</p>"
          : "<h1>Unable to load data</h1><p>Original records retained. Export them and check storage before retrying.</p>") +
        recovery() +
        '<button class="primary" id="retry-storage">' +
        copy("Retry", "重試") +
        "</button></div></main>";
      recoverySnapshots(by("retry-storage").parentElement);
      by("retry-storage").onclick = () => location.reload();
      return;
    }
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", render);
    document.getElementById("app").addEventListener("click", onClick);
    window.addEventListener(
      "scroll",
      function () {
        if (swipeOpen) closeAllSwipes();
      },
      { passive: true },
    );
    document.addEventListener("change", function (e) {
      if (["import-file","verify-file"].includes(e.target?.id)) {
        readBackup(e.target.files?.[0], e.target.id==="verify-file");
        e.target.value = "";
      }
    });
    render();
    window.addEventListener("hashchange",shortcutEntry);
    if (!shortcutEntry()) introduceVersion();
    if ("serviceWorker" in navigator) {
      // Registration checks for a new worker. An offline launch can keep the active one.
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch(function () {});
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
