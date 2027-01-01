const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8'),catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../web/catalog.json'),'utf8'));
const model=html.slice(html.indexOf('function key(n,q,u)'),html.indexOf('let stockMode='));
const store={},data={items:catalog.items,recipes:catalog.recipes,stock:[{name:'Высший текстиль',quality:3,unit:'шт.',category:'Ткани',qty:5},{name:'Железная руда',quality:null,unit:'шт.',category:'Металлы и руды',qty:8},{name:'Пользовательский предмет',quality:null,unit:'кг',category:'Прочее',qty:2}]};
const ctx=vm.createContext({data,localStorage:{setItem:(k,v)=>store[k]=v},$:()=>null,itemMeta:(name,en)=>data.items.find(x=>(en&&x.originalName===en)||x.name===name||x.originalName===name)||null});
vm.runInContext(model,ctx);
const id=x=>ctx.stockIdentity(x),rows=()=>ctx.stockEntries();
const ore=id({name:'Железная руда',quality:null,unit:'шт.'}),textile=id({name:'Высший текстиль',quality:3,unit:'шт.'}),canon=id({name:'Высшая ткань',originalName:'Superior Textile',quality:3,unit:'шт.'});
assert.equal(textile,canon);assert.equal(rows().get(ore).qty,8);assert.equal(rows().get(canon).qty,5);
assert.ok(rows().size>=catalog.items.length);assert.equal(ctx.setStockQuantity(ore,rows().get(ore),125),true);
assert.equal(rows().get(ore).qty,125);assert.equal(JSON.parse(store.aac_data).stock.find(x=>x.originalName==='Iron Ore').qty,125);
assert.equal(ctx.setStockQuantity(ore,rows().get(ore),-1),false);assert.equal(rows().get(ore).qty,125);
assert.equal(ctx.setStockQuantity(ore,rows().get(ore),0),true);assert.equal(rows().get(ore).qty,0);
assert.ok(data.stock.some(x=>x.name==='Пользовательский предмет'&&x.qty===2&&x.unit==='кг'));
const before=html.indexOf('const CHRONICLE_EXTRA_SOURCES='),after=html.indexOf('const CHRONICLE_CATEGORY_HINTS=',before);
const sources=JSON.parse(html.slice(before+'const CHRONICLE_EXTRA_SOURCES='.length,after).trim().replace(/;$/,''));
for(const [k,v] of Object.entries(sources)){assert.ok(catalog.items.some(i=>i.originalName===k),k);assert.match(v.url,/^https:\/\/raiddex\.com\/en\/archeage-chronicles\//);assert.ok(v.location&&v.yieldText)}
assert.equal(Object.keys(sources).length,13);
console.log('PASS warehouse identities, canonical aliases, saved quantity, zero removal, custom items and material source records');
