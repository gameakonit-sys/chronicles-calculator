const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('web/index.html','utf8'),js=fs.readFileSync('web/i18n.js','utf8');
assert.match(html,/id="appLanguage"/);
for(const l of ['ru','en','ko','de'])assert.match(html,new RegExp('<option value="'+l+'">'));
const stored={},listeners={},fakeNode={nodeType:1,tagName:'DIV',querySelectorAll:()=>[],closest:()=>false,hasAttribute:()=>false};
const text={nodeType:3,nodeValue:'Склад',parentElement:fakeNode};
const sel={value:'ru',addEventListener:(k,fn)=>listeners[k]=fn};
const notice={textContent:''},document={body:fakeNode,documentElement:{lang:'ru'},readyState:'complete',
 getElementById:id=>id==='appLanguage'?sel:id==='languageStatus'?notice:null,
 createTreeWalker:()=>{let done=false;return{currentNode:text,nextNode(){if(done)return false;done=true;return true}}}};
const window={dispatchEvent:()=>{}};
vm.runInContext(js,vm.createContext({window,document,NodeFilter:{SHOW_TEXT:4},localStorage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},MutationObserver:class{observe(){}},CustomEvent:class{}}));
const a=window.AAC_I18N;
assert.equal(text.nodeValue,'Склад');assert.equal(a.setLocale('en'),true);assert.equal(text.nodeValue,'Storage');assert.equal(document.documentElement.lang,'en');
assert.equal(a.setLocale('ko'),true);assert.equal(text.nodeValue,'창고');assert.equal(a.tr('Ловкость'),'민첩');
assert.equal(a.setLocale('de'),true);assert.equal(text.nodeValue,'Lager');assert.equal(stored.aac_language,'de');assert.equal(a.tr('Сила атаки'),'Angriffskraft');
const items=[{name:'Железная руда',originalName:'Iron Ore'}];a.setCatalog(items);assert.equal(a.tr('Железная руда'),'Iron Ore');assert.equal(items[0].name,'Железная руда');
assert.equal(a.tr('Всего рекомендовано: 108 / 108'),'Empfohlene Gesamtpunkte: 108 / 108');
assert.equal(a.setLocale('ru'),true);assert.equal(text.nodeValue,'Склад');assert.equal(a.tr('Железная руда'),'Железная руда');assert.equal(a.setLocale('xx'),false);
assert.match(fs.readFileSync('web/sw.js','utf8'),/i18n\.js/);
console.log('PASS offline language selector, translations, persistent preference and canonical item identity');
