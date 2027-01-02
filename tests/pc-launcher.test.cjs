// Exercise the actual Windows executable served on the preview's original origin.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const url=process.env.AAC_TEST_URL||'http://127.0.0.1:8765/index.html?pc=1.0.6-r1';
 const {spawn}=require('node:child_process'),path=require('node:path');
 const origin='http://127.0.0.1:8765';
 const start=(command,args)=>spawn(command,args,{stdio:'ignore',windowsHide:true});
 const stop=async proc=>{if(proc&&proc.exitCode===null&&proc.signalCode===null){const exited=new Promise(resolve=>proc.once('exit',resolve));proc.kill();await exited;}};
 const ready=async address=>{for(let i=0;i<60;i++){try{const r=await fetch(address,{cache:'no-store'});if(r.ok)return}catch{}await new Promise(r=>setTimeout(r,250))}throw Error('Local server did not start: '+address)};
 let legacy,release,browser;
 try{
 legacy=start('python',['-m','http.server','8765','--bind','127.0.0.1','--directory','web']);
 await ready(origin+'/index.html');
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1920,height:1080}});
 const errors=[];page.on('pageerror',err=>errors.push(err.message));
 // Seed preview storage and a cache-first SW with deliberately stale scripts.
 // The release must keep localStorage and bypass the previous cached URLs.
 await page.goto(origin+'/index.html');
 await page.evaluate(()=>{
  localStorage.setItem('aac_language','ru');
  localStorage.setItem('aac_raid_zone','Europe/Berlin');
  localStorage.setItem('aac_onboarding_v1','done');
  localStorage.setItem('pc_migration_probe','preserved');
 });
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.reload();
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.evaluate(async()=>{
  const keys=await caches.keys(),key=keys.find(k=>k.startsWith('aac-calc-'));
  if(!key)throw Error('No old preview cache');
  const cache=await caches.open(key);
  await cache.put('/index.html',new Response('<!doctype html><title>OLD CACHED PREVIEW</title>',{headers:{'Content-Type':'text/html'}}));
  await cache.put('/profile.js',new Response('throw Error("old cached profile");',{headers:{'Content-Type':'application/javascript'}}));
 });
 await stop(legacy);legacy=null;
 release=start(path.resolve('pc/dist/Chronicles-Companion.exe'),['--no-browser']);
 await ready(url);
 await page.goto(url);
 await page.locator('#appNav [data-tab="profile"]').click();
 assert.equal(await page.locator('meta[name=chronicles-pc-build]').getAttribute('content'),'1.0.6-r1');
 assert.equal(await page.locator('.profile-insights').evaluate(el=>getComputedStyle(el).display),'flex');
 await page.locator('[data-scope=base][data-key=classId]').selectOption('ranger');
 await page.locator('[data-scope=base][data-key=level]').fill('37');
 await page.locator('[data-scope=base][data-key=level]').blur();
 await page.locator('[data-scope=observed][data-key=attackPower]').fill('410');
 await page.locator('[data-scope=observed][data-key=attackPower]').blur();
 await page.reload();
 await page.locator('#appNav [data-tab="profile"]').click();
 assert.equal(await page.locator('[data-scope=observed][data-key=attackPower]').inputValue(),'410');
 assert.equal(await page.evaluate(()=>localStorage.pc_migration_probe),'preserved');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 await page.locator('#appNav [data-tab="stock"]').click();
 await page.locator('#stockAll').click();
 await page.waitForFunction(()=>document.querySelectorAll('#stockList .stock-row').length>=6);
 await page.locator('#appNav [data-tab="trade"]').click();
 await page.locator('#barterGive').selectOption('lumber');
 await page.locator('#barterWant').selectOption('ingot');
 await page.locator('#barterQuantity').fill('63');
 assert.match(await page.locator('#exchangeResult').innerText(),/Стандартный слиток/);
 await page.setViewportSize({width:3440,height:1440});
 await page.locator('#appNav [data-tab="profile"]').click();
 const cols=await page.locator('#profileBody').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length);
 assert.equal(cols,3);
 assert.deepEqual(errors,[]);
 console.log('PASS Windows embedded release, preview cache migration, data persistence, responsive profile, stock and trade');
 }finally{if(browser)await browser.close();await stop(legacy);await stop(release)}
})().catch(err=>{console.error(err);process.exit(1)});
