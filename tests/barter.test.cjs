const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('web/index.html','utf8');
assert.match(html,/data-trade-tab="barter"/);assert.match(html,/data-trade-tab="gold"/);assert.match(html,/data-barter-mode="want"/);
const elements={};const node=id=>elements[id]??={value:'',innerHTML:'',textContent:'',classList:{toggle(){}}};
const inventory=new Map();
const ctx=vm.createContext({$:node,window:{AAC_I18N:{locale:'ru'}},esc:s=>String(s).replace(/[&<>"]/g,'_'),itemIcon:()=>'<img alt="">',tradePost:id=>({name:id,en:id}),stockIdentity:i=>i.originalName+'|'+i.quality,stockEntries:()=>inventory});
vm.runInContext(html.slice(html.indexOf('const BARTER_MATERIALS='),html.indexOf('let newsItems=[];')),ctx);
const calc=(...args)=>ctx.calculateBarter(...args);
let r=calc('lumber','ingot','standard','give',63,7);
assert.equal(r.required,63);assert.equal(r.received,63);assert.equal(r.packs,7);assert.equal(r.certificates,7);assert.equal(r.packing,560);assert.equal(r.certificateCost,140);assert.equal(r.wagons,1);assert.equal(r.total,800);assert.equal(r.source.post,'seaglass');assert.equal(r.target.post,'waterdrift');
r=calc('lumber','archeum','standard','want',10,7);
assert.equal(r.received,18);assert.equal(r.remainder,8);assert.equal(r.packs,2);assert.equal(r.total,300);
r=calc('archeum','ingot','fine','give',8,7);
assert.equal(r.cargo,'Uncommon Archeum Trade Goods');assert.equal(r.source.originalName,'Fine Archeum');assert.equal(r.target.originalName,'Fine Ingot');assert.equal(r.required,6);assert.equal(r.remainder,2);assert.equal(r.packing,400);
assert.equal(calc('additive','stone','fine','give',3,1).target.post,'shadowpath');
assert.equal(calc('additive','archeum','fine','give',3,1),null);
assert.equal(calc('stone','archeum','fine','give',3,1),null);
assert.equal(calc('lumber','lumber','standard','give',3,1),null);
assert.equal(calc('ingot','lumber','superior','give',7,2).wagons,4);
assert.equal(calc('ingot','lumber','superior','give',7,2).total,7540);
assert.equal(calc('lumber','ingot','standard','give',0,7).total,0);
assert.equal(calc('lumber','ingot','standard','give',8,7).remainder,8);
assert.equal(calc('lumber','ingot','standard','give',-1,7),null);
assert.equal(calc('lumber','ingot','standard','give',3.5,7),null);
assert.equal(calc('lumber','ingot','standard','give',Infinity,7),null);
assert.equal(calc('lumber','ingot','standard','give',10,8),null);
assert.deepEqual(Array.from(ctx.barterSources('archeum')),['lumber','ingot']);
assert.deepEqual(Array.from(ctx.barterSources('stone')),['additive','leather','textile']);
const all=vm.runInContext('Object.entries(BARTER_TARGETS).flatMap(([g,targets])=>targets.flatMap(w=>Object.keys(BARTER_TIERS).map(t=>[g,w,t])))',ctx);
assert.equal(all.length,105);
const catalog=JSON.parse(fs.readFileSync('web/catalog.json','utf8'));
for(const [g,w,tier] of all){const v=calc(g,w,tier,'want',1,7);assert(v);assert.notEqual(v.source.post,v.target.post);assert(catalog.items.some(i=>i.originalName===v.source.originalName&&i.quality===v.source.quality&&i.name===v.source.name));assert(catalog.items.some(i=>i.originalName===v.target.originalName&&i.quality===v.target.quality&&i.name===v.target.name));}
node('barterGive').value='lumber';node('barterWant').value='ingot';node('barterTier').value='standard';node('barterQuantity').value='63';node('barterCapacity').value='7';
inventory.set('Standard Lumber|1',{qty:60});inventory.set('Blank Trade Certificate|null',{qty:1});
ctx.renderExchange();assert.match(node('exchangeResult').innerHTML,/Стандартный слиток/);assert.match(node('exchangeResult').innerHTML,/Не хватает<\/span>: <b class="bad">3/);assert.match(node('exchangeResult').innerHTML,/Не хватает<\/span>: <b class="bad">6/);assert.match(node('exchangeResult').innerHTML,/800/);assert.match(node('barterSource').href,/standard-lumber-trade-goods/);
assert.equal(inventory.get('Standard Lumber|1').qty,60);
// Quick one-wagon buttons give exactly the selected number of packs for each quality.
assert.equal((html.match(/data-barter-packs="[1-7]"/g)||[]).length,7);
for(const tier of ['standard','fine','superior']){
 for(let packs=1;packs<=7;packs++){
  const amount=ctx.barterUnitsForPacks(tier,packs);
  const x=calc('lumber','ingot',tier,'give',amount,7);
  assert.equal(x.packs,packs);assert.equal(x.wagons,1);assert.equal(x.received,packs*x.unit);assert.equal(x.certificates,packs);
 }
}
assert.equal(ctx.barterUnitsForPacks('standard',8),null);
assert.equal(ctx.barterUnitsForPacks('standard',7),63);
assert.equal(ctx.barterUnitsForPacks('fine',7),21);
assert.equal(ctx.barterUnitsForPacks('superior',7),7);
console.log('PASS barter: 105 quality-specific routes, reverse lookup, pack rounding, costs, transport capacity, safe stock comparison');
