const test = require("node:test");
const assert = require("node:assert/strict");
const {pace,summary}=require("../model.js");
const c={id:"m",start:"2026-01-01",end:"2026-12-31",currency:"HKD",target:250};
const d={settings:{},cycles:[c],spends:[{cycle:"m",currency:"HKD",amount:12000}],
  visits:Array.from({length:28},(_,i)=>({date:"2026-01-"+String(i+1).padStart(2,"0"),loungeId:"x"}))};
function at(today,cycle=c,data=d) {return pace(cycle,summary(data,cycle,0,today),today);}
test("Full days, actuals, unique lounges and date to target",()=>{
  const p=at("2026-01-28");
  assert.deepEqual([p.elapsed,p.remaining,p.projected,p.unique,p.eta],[28,337,365,1,"2026-02-17"]);
  assert.equal(p.average,12000/365);
  assert.equal(at("2026-12-30").eta,null);
  assert.equal(at("2026-01-13").projected,null);
  assert.equal(at("2025-12-31").monthly,null);
  assert.equal(at("2027-01-01").remaining,0);
  assert.equal(at("2026-01-28",{...c,end:"2026-02-16"}).eta,null);
  assert.equal(at("2026-01-28",{...c,end:"2026-02-17"}).eta,"2026-02-17");
});
test("Incomplete FX, missing and free costs, sparse and advanced",()=>{
  for(const spends of [[],[{cycle:"m",currency:"USD",amount:1}]]){
    const p=at("2026-01-28",c,{...d,spends});
    assert.equal(p.average,null);assert.equal(p.eta,null);
  }
  assert.equal(at("2026-01-28",c,{...d,spends:[{...d.spends[0],amount:0}]}).average,0);
  assert.equal(at("2026-01-28",c,{...d,visits:d.visits.slice(0,1)}).projected,null);
  assert.equal(at("2026-01-28",c,{...d,settings:{advanced:true}}).projected,null);
});
