const assert = require("node:assert/strict");
const test = require("node:test");
const {airport, choices, csv, checksum} = require("../companion.js");
test("Airport matches require a reliable fix",()=>{
  const fix = {latitude:22.31, longitude:113.91, accuracy:90};
  assert.equal(airport(fix),"HKG");
  for(const override of [{accuracy:2001},{latitude:22.36,accuracy:1800},{accuracy:-1},{longitude:NaN},{longitude:110}])
    assert.equal(airport({...fix,...override}),"");
});
test("Open lounges only, prioritising recent visits then favourites",()=>{
  const lounges=["a","b","c","d"].map(id=>({id,airport:"HKG",status:id==="d"?"closed":"open"}));
  assert.deepEqual(choices(lounges,"HKG",[{loungeId:"c"}],["d","b"]).map(l=>l.id),["c","b","a"]);
  assert.deepEqual(choices(lounges,"SIN",[],[]),[]);
});
test("CSV preserves quotes and breaks, neutralises formula prefixes",()=>{
  assert.equal(csv([[' x,"y"\n', ' =1', '@abc',0,null]]), '\ufeff" x,""y""\n","\' =1","\'@abc","0",""\r\n');
});
test("JSON integrity check changes on edit",async()=>{
  assert.notEqual(await checksum({a:1}),await checksum({a:2}));
});
