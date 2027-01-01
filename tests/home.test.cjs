const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../web/index.html'),'utf8');
assert.match(html,/<section id="home" class="view">/);
assert.match(html,/<section id="stock" class="view hidden">/);
assert.match(html,/data-tab="home" aria-current="page"/);
const elements={};const node=id=>elements[id]??={innerHTML:'',textContent:'',value:id==='raidServer'?'Europe/Berlin':'current'};
const esc=s=>String(s).replace(/[&<>"]/g,'_');
const ctx=vm.createContext({$:node,esc,Intl,Date,URL,localStorage:{getItem:()=>null,setItem:()=>{}},console});
const raid=html.slice(html.indexOf('const RAID_EVENTS='),html.indexOf('try{const savedRaidZone=localStorage'));
vm.runInContext(raid,ctx);
const now=new Date('2027-01-01T10:00:00Z');
const next=ctx.raidNextAt('18:00','Europe/Berlin',now);
assert.equal(ctx.raidTimeLabel(next,'Europe/Moscow'),'20:00');
const expectedZones={
 'Europe/Berlin':'2027-01-01T17:00:00.000Z',
 'America/New_York':'2027-01-01T23:00:00.000Z',
 'America/Los_Angeles':'2027-01-02T02:00:00.000Z',
 'America/Sao_Paulo':'2027-01-01T21:00:00.000Z',
 'Asia/Seoul':'2027-01-02T09:00:00.000Z',
 'Asia/Hong_Kong':'2027-01-01T10:00:00.000Z',
 'Asia/Singapore':'2027-01-01T10:00:00.000Z'
};
assert.equal(vm.runInContext('Object.keys(RAID_ZONES).length',ctx),7);
for(const [zone,expected] of Object.entries(expectedZones)){
 assert.equal(ctx.raidNextAt('18:00',zone,now).toISOString(),expected,zone);
}
assert.equal(ctx.raidNextAt('18:00','America/New_York',new Date('2027-07-01T10:00:00Z')).toISOString(),'2027-07-01T22:00:00.000Z');
assert.equal(ctx.raidNextAt('18:00','America/Los_Angeles',new Date('2027-07-01T10:00:00Z')).toISOString(),'2027-07-02T01:00:00.000Z');
assert.equal(ctx.raidTimeLabel(next,'Asia/Seoul'),'02:00');

assert.equal(ctx.compactCountdown(5025000),'01:23:45');
ctx.renderRaids();
assert.match(node('homeRaidNext').innerHTML,/сервер/);
assert.match(node('homeServer').textContent,/Время устройства/);
assert.doesNotMatch(node('homeRaidNext').innerHTML,/МСК/);
assert.doesNotMatch(node('raidSchedule').innerHTML,/МСК/);
assert.match(node('homeRaidNext').innerHTML,/home-countdown/);
assert.equal((node('homeRaidList').innerHTML.match(/home-raid-row/g)||[]).length,2);
assert.match(node('homeServer').textContent,/Europe|Европа/);
assert.equal((node('raidSchedule').innerHTML.match(/<article /g)||[]).length,5);
assert.equal((node('raidScheduleSecond').innerHTML.match(/<article /g)||[]).length,5);
assert.match(node('raidScheduleSecond').innerHTML,/00:00/);
const midnight=ctx.raidNextAt('22:00','Europe/Berlin',now);
assert.equal(ctx.raidTimeLabel(midnight,'Europe/Moscow'),'00:00');
const summer=ctx.raidNextAt('22:00','Europe/Berlin',new Date('2027-07-01T10:00:00Z'));
assert.equal(ctx.raidTimeLabel(summer,'Europe/Moscow'),'23:00');
const night=ctx.raidCurrentOrNext({time:'00:00',endTime:'01:00'},'Europe/Berlin',new Date('2027-01-01T23:30:00Z'));
assert.equal(night.active,true);assert.equal(night.end.toISOString(),'2027-01-02T00:00:00.000Z');
const cross=ctx.raidCurrentOrNext({time:'23:50',endTime:'00:10'},'Europe/Berlin',new Date('2027-01-01T23:05:00Z'));
assert.equal(cross.active,true);assert.equal(cross.end.toISOString(),'2027-01-01T23:10:00.000Z');

const news=html.slice(html.indexOf('let newsItems=[];'),html.indexOf('function renderNews(){'));
vm.runInContext(news,ctx);
vm.runInContext(`newsFetchedAt="2027-01-01";newsItems=[{id:"1",title:"New release",url:"https://example.com/",publishedAt:"2027-01-01"},{id:"aac-manual-1",title:"Старый перевод",url:"https://example.com",publishedAt:"2026-12-24"}];renderHomeNews();`,ctx);
assert.match(node('homeNewsList').innerHTML,/New release/);assert.doesNotMatch(node('homeNewsList').innerHTML,/Старый перевод/);
console.log('PASS home default view, raid timezone/countdown and chronological news feed');

require("./barter.test.cjs");
