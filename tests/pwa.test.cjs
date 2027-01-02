const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
(async()=>{
 const base=process.env.AAC_PWA_TEST_URL||'http://127.0.0.1:8792/chronicles-calculator/';
 const directory=await fs.mkdtemp(path.join(os.tmpdir(),'chronicles-pwa-'));
 const context=await chromium.launchPersistentContext(directory,{headless:true,channel:'chromium',viewport:{width:1920,height:1080},...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}: {})});
 try{
  const page=context.pages()[0]||await context.newPage(), errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);
  await page.evaluate(()=>{
    localStorage.setItem('aac_language','ru');
    localStorage.setItem('aac_raid_zone','Europe/Berlin');
    localStorage.setItem('aac_onboarding_v1','done');
  });
  await page.reload();
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const manifest=await page.evaluate(async()=>await (await fetch('manifest.webmanifest')).json());
  assert.equal(manifest.display,'standalone'); assert.equal(manifest.scope,'./'); assert.equal(manifest.id,'./');
  for(const size of [192,512]){
    const icon=manifest.icons.find(x=>x.sizes===size+'x'+size);
    assert.ok(icon);
    assert.equal(await page.evaluate(async url=>{const img=new Image();img.src=url;await img.decode();return img.naturalWidth},icon.src),size);
  }
  const cdp=await context.newCDPSession(page);
  const installability=await cdp.send('Page.getInstallabilityErrors');
  assert.deepEqual(installability.installabilityErrors,[]);
  console.log('PASS browser installability, manifest, and icons');
  await page.locator('#appNav [data-tab="profile"]').click();
  await page.locator('[data-scope=base][data-key=classId]').selectOption('ranger');
  await page.locator('[data-scope=base][data-key=level]').fill('37');
  await page.locator('[data-scope=base][data-key=level]').blur();
  await page.locator('[data-scope=observed][data-key=attackPower]').fill('410');
  await page.locator('[data-scope=observed][data-key=attackPower]').blur();
  await page.locator('#appNav [data-tab="stock"]').click();
  await page.locator('#stockAll').click();
  await page.waitForFunction(()=>document.querySelectorAll('#stockList .stock-row').length>=6);
  await page.locator('#appNav [data-tab="patch"]').click();
  assert.match(await page.locator('#pwaInstallInfo').innerText(),/EXE/);
  assert.equal(await page.locator('#appUpdatePanel').isVisible(),false);
  await context.setOffline(true);
  await page.reload();
  await page.locator('#appNav [data-tab="profile"]').click();
  assert.equal(await page.locator('[data-scope=observed][data-key=attackPower]').inputValue(),'410');
  await page.locator('#appNav [data-tab="trade"]').click();
  await page.locator('#barterGive').selectOption('lumber');
  await page.locator('#barterWant').selectOption('ingot');
  await page.locator('#barterQuantity').fill('63');
  assert.match(await page.locator('#exchangeResult').innerText(),/Стандартный слиток/);
  for(const [width,height] of [[1920,1080],[2560,1440],[3440,1440],[3840,2160]]){
   await page.setViewportSize({width,height});
   await page.locator('#appNav [data-tab="profile"]').click();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   assert.ok(await page.locator('.profile-insights').isVisible());
  }
  assert.deepEqual(errors,[]);
  console.log('PASS offline reload, character persistence, stock, trade, Android update panel hidden, and FHD/QHD/ultrawide/4K');
 }finally{await context.close();await fs.rm(directory,{recursive:true,force:true})}
})().catch(err=>{console.error(err);process.exit(1)});
