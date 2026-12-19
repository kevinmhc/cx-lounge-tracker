"use strict";
const Companion = (() => {
  // Airport reference points, rounded from https://davidmegginson.github.io/ourairports-data/airports.csv
  // Shekou ferry port (ZYK) remains available manually.
  const points = {
    BKK:[13.6811,100.7470], CDG:[49.0090,2.5541], HKG:[22.3118,113.9149],
    HND:[35.5497,139.7870], JFK:[40.6394,-73.7793], LHR:[51.4707,-0.4599],
    PEK:[40.0773,116.5967], PVG:[31.1434,121.8050], SFO:[37.6198,-122.3748],
    SIN:[1.3502,103.9940], TPE:[25.0777,121.2330], YVR:[49.1939,-123.1840],
  };
  function airport({latitude, longitude, accuracy}) {
    if (![latitude, longitude, accuracy].every(Number.isFinite) ||
        Math.abs(latitude)>90 || Math.abs(longitude)>180 || accuracy<0 || accuracy>2000) return "";
    const rad = Math.PI / 180;
    const matches = Object.entries(points).filter(([, [lat, lon]]) => {
      const h = Math.sin((latitude-lat)*rad/2)**2 +
        Math.cos(latitude*rad)*Math.cos(lat*rad)*Math.sin((longitude-lon)*rad/2)**2;
      return 12742 * Math.asin(Math.sqrt(h)) + accuracy/1000 <= 6;
    });
    return matches.length === 1 ? matches[0][0] : "";
  }
  function choices(lounges, code, visits, favourites) {
    const order = [...new Set([...visits.map(v=>v.loungeId), ...favourites])];
    const rank = l => order.includes(l.id) ? order.indexOf(l.id) : Infinity;
    return lounges.filter(l=>l.airport===code && l.status==="open")
      .sort((a,b)=>rank(a)-rank(b));
  }
  function csv(rows) {
    function quote(value) {
      let text = String(value ?? "");
      if (typeof value === "string" && /^[\s\u0000-\u001f]*[=+@\-]/.test(text)) text = "'" + text;
      return '"' + text.replaceAll('"','""') + '"';
    }
    return "\ufeff"+rows.map(row=>row.map(quote).join(",")).join("\r\n")+"\r\n";
  }
  async function checksum(data) {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest), n=>n.toString(16).padStart(2,"0")).join("");
  }
  // IndexedDB keeps snapshot quota and transactions independent of live localStorage writes.
  async function history(operation, record) {
    const db = await new Promise((resolve,reject)=>{
      const request = indexedDB.open("loungely-snapshots",1);
      request.onupgradeneeded = () => request.result.createObjectStore("copies",{keyPath:"day"});
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
    try {
      return await new Promise((resolve,reject)=>{
        const tx = db.transaction("copies",operation==="list"?"readonly":"readwrite");
        const store = tx.objectStore("copies");
        let rows;
        tx.onabort = () => reject(tx.error);
        tx.oncomplete = () => resolve(rows);
        if (operation==="clear") return store.clear();
        const read = store.getAll();
        read.onsuccess = () => {
          rows = read.result.reverse();
          if (operation!=="capture" || rows.some(row=>row.day===record.day)) return;
          store.add(record);
          for (const old of rows.slice(2)) store.delete(old.day);
        };
      });
    } finally { db.close(); }
  }
  return {airport,choices,csv,checksum,history};
})();
if (typeof module !== "undefined") module.exports = Companion;
