/* AAC personal build planner. This records observed values; it never invents game formulas. */
(() => {
'use strict';
const form = document.getElementById('profileBody');
if (!form) return;
const classes = {warrior:['Воин',['Длинный меч','Большой меч','Гладиус']],ranger:['Следопыт',['Длинный лук','Топор']],berserker:['Берсерк',['Топор и щит','Боевой молот']],mage:['Маг',['Элементальный посох','Волнорез-меч']]};
const attrs = {strength:'Сила',agility:'Ловкость',constitution:'Телосложение',intelligence:'Интеллект',talent:'Умение',endurance:'Выносливость'};
const classBase={
 warrior:{strength:29,agility:16,constitution:17,intelligence:10,talent:11,endurance:7},
 ranger:{strength:15,agility:27,constitution:8,intelligence:12,talent:17,endurance:11},
 berserker:{strength:18,agility:6,constitution:26,intelligence:4,talent:11,endurance:25},
 mage:{strength:10,agility:17,constitution:6,intelligence:30,talent:20,endurance:7}
};
const slots = {main:['Основное оружие','weapon'],off:['Дополнительное оружие','weapon'],head:['Шлем','armor'],body:['Броня','armor'],hands:['Перчатки','armor'],feet:['Сапоги','armor'],neck:['Ожерелье','accessory'],ring1:['Кольцо 1','accessory'],ring2:['Кольцо 2','accessory'],ear1:['Серьга 1','accessory'],ear2:['Серьга 2','accessory'],bracelet1:['Браслет 1','accessory'],bracelet2:['Браслет 2','accessory']};
const overview = {attackPower:['Сила атаки','⚔'],defensePower:['Сила защиты','◇'],hp:['Здоровье','♥'],stamina:['Выносливость','⚡']};
const observed = {
 attackPower:['Сила атаки',''],defensePower:['Сила защиты',''],hp:['Здоровье',''],stamina:['Выносливость',''],
 physicalAttack:['Физическая атака',''],physicalEnhancement:['Физическое усиление',''],
 physicalCritRating:['Шанс крит. физ. атаки — значение',''],physicalCrit:['Шанс крит. физ. атаки','%'],
 physicalCritDamageRating:['Урон крит. физ. атаки — значение',''],physicalCritDamage:['Урон крит. физ. атаки','%'],
 physicalPen:['Пробивание физ. защиты',''],
 magicAttack:['Магическая атака',''],magicEnhancement:['Магическое усиление',''],
 magicCritRating:['Шанс крит. маг. атаки — значение',''],magicCrit:['Шанс крит. маг. атаки','%'],
 magicCritDamageRating:['Урон крит. маг. атаки — значение',''],magicCritDamage:['Урон крит. маг. атаки','%'],
 magicPen:['Пробивание маг. защиты',''],normalMonsterDamage:['Урон обычным монстрам ↑','%'],namedMonsterDamage:['Урон именным монстрам ↑','%'],
 physicalDefense:['Физическая защита',''],magicDefense:['Магическая защита',''],physicalEnhancementResist:['Сопротивление физ. усилению',''],magicEnhancementResist:['Сопротивление маг. усилению',''],
 wind:['Атака ветра',''],fog:['Атака тумана',''],fire:['Атака огня',''],wave:['Атака волн',''],lightning:['Атака молнии',''],steel:['Атака стали',''],
 windDefense:['Защита от ветра',''],fogDefense:['Защита от тумана',''],fireDefense:['Защита от огня',''],waveDefense:['Защита от волн',''],lightningDefense:['Защита от молнии',''],steelDefense:['Защита от стали',''],
 maxCarry:['Максимальная грузоподъёмность',''],potionEffect:['Эффективность зелий','%'],moveSpeed:['Скорость передвижения','%']
};
const statGroups=[
 ['Атака',['physicalAttack','physicalEnhancement',['physicalCritRating','physicalCrit'],['physicalCritDamageRating','physicalCritDamage'],'physicalPen','magicAttack','magicEnhancement',['magicCritRating','magicCrit'],['magicCritDamageRating','magicCritDamage'],'magicPen','normalMonsterDamage','namedMonsterDamage']],
 ['Защита',['physicalDefense','magicDefense','physicalEnhancementResist','magicEnhancementResist']],
 ['Стихия',['wind','fog','fire','wave','lightning','steel','windDefense','fogDefense','fireDefense','waveDefense','lightningDefense','steelDefense']],
 ['Прочее',['maxCarry','potionEffect','moveSpeed']]
];
const benchmarks = {
 ranger:{primary:'agility',weights:{agility:60,constitution:25,endurance:14,talent:18},url:'https://raiddex.com/en/archeage-chronicles/builds/storm-hatchet-ranger'},
 warrior:{primary:'strength',weights:{strength:60,constitution:32,endurance:13,talent:12},url:'https://raiddex.com/en/archeage-chronicles/builds/crimson-blade-warrior-longsword'},
 berserker:{primary:'strength',weights:{strength:51,constitution:51,endurance:12,talent:3},url:'https://raiddex.com/en/archeage-chronicles/builds/leveling-build-berserker-axe'},
 mage:{primary:'intelligence',weights:{intelligence:64,constitution:50,talent:3},url:'https://raiddex.com/en/archeage-chronicles/builds/leveling-build-mage-elemental-staff'}
};
const concerns={balanced:'Нет выраженной проблемы',survival:'Быстро погибаю / мало защиты',damage:'Не хватает урона',stamina:'Не хватает выносливости'};
const rarities = {Common:'Обычная',Uncommon:'Необычная',Rare:'Редкая',Epic:'Эпическая',Legendary:'Легендарная'};
const opt = (v,label,selected) => `<option value="${esc(v)}"${String(v)===String(selected)?' selected':''}>${esc(label)}</option>`;
const str = (v,max=160) => typeof v==='string'?v.slice(0,max):'';
const num = (v,min,max,empty=true) => {if(empty&&(v===''||v===null||v===undefined))return '';const n=Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):empty?'':min};
const validClass = v => Object.hasOwn(classes,v)?v:'ranger';
function normalized(raw){
 raw=raw&&typeof raw==='object'?raw:{};const c=validClass(raw.classId);const classChosen=typeof raw.classChosen==='boolean'?raw.classChosen:Object.hasOwn(classes,raw.classId),levelChosen=typeof raw.levelChosen==='boolean'?raw.levelChosen:raw.level!==undefined&&raw.level!==''&&Number(raw.level)>=1;const gear={};
 for(const k of Object.keys(slots)){const g=raw.gear?.[k]||{};gear[k]={name:str(g.name),rarity:Object.hasOwn(rarities,g.rarity)?g.rarity:'',temper:num(g.temper,0,30),itemLevel:num(g.itemLevel,1,1000),builtIn:str(g.builtIn),stones:str(g.stones,500),effects:str(g.effects,500)};}
 const values={};for(const k of Object.keys(observed))values[k]=num(raw.observed?.[k],0,1e9);
 const previous={};for(const k of Object.keys(observed))previous[k]=num(raw.previous?.[k],0,1e9);
 const points={},statTotals={};
 const legacy=raw.version!==3&&Object.values(raw.points||{}).some(v=>Number(v)>0);
 for(const k of Object.keys(attrs)){
  const total=num(raw.statTotals?.[k],0,9999);
  statTotals[k]=total!==''?Math.floor(total):legacy?classBase[c][k]+Math.floor(num(raw.points?.[k],0,999,false)):'';
  points[k]=statTotals[k]!==''?Math.max(0,statTotals[k]-classBase[c][k]):0;
 }
 const allocationKnown=classChosen&&levelChosen&&Object.keys(attrs).every(k=>statTotals[k]!==''&&statTotals[k]>=classBase[c][k]);
 const builds={};for(const [id,cl] of Object.entries(classes))for(const w of cl[1]){const k=id+':'+w;const b=raw.builds?.[k]||{};builds[k]={budget:num(b.budget,0,999),skills:Array.isArray(b.skills)?b.skills.slice(0,100).map(s=>({name:str(s?.name),points:Math.floor(num(s?.points,0,999,false)),active:s?.active===true,unlocked:s?.active===true||s?.unlocked===true})):[]};}
 return {version:3,classChosen,levelChosen,statTotals,allocationKnown,remainingPoints:num(raw.remainingPoints,0,999),xp:num(raw.xp,0,1e12),xpTotal:num(raw.xpTotal,1,1e12),concern:Object.hasOwn(concerns,raw.concern)?raw.concern:'balanced',previousContext:raw.previousContext&&typeof raw.previousContext==='object'?{classId:validClass(raw.previousContext.classId),weapon:str(raw.previousContext.weapon),level:num(raw.previousContext.level,1,100)}:null,nick:str(raw.nick,80),classId:c,level:Math.floor(num(raw.level,1,100,false)),budget:num(raw.budget,0,999),mode:raw.mode==='pvp'?'pvp':'pve',weapon:classes[c][1].includes(raw.weapon)?raw.weapon:classes[c][1][0],gear,points,observed:values,previous,builds};
}
function profile(){data.profile=normalized(data.profile);return data.profile}
function persist(){localStorage.setItem('aac_data',JSON.stringify(data))}
const input=(scope,k,value,attrs='')=>`<input data-scope="${scope}" data-key="${k}" value="${esc(value)}" ${attrs}>`;
let stoneDb=[];
function knownGear(type,p){return [...new Set((data.recipes||[]).filter(r=>r.equipmentType===type&&(type!=='weapon'||!r.classes?.length||r.classes.includes(p.classId))).map(r=>r.name).concat((data.items||[]).filter(r=>r.equipmentType===type).map(r=>r.name)))].sort((a,b)=>a.localeCompare(b,'ru'))}
function buildKey(p){return p.classId+':'+p.weapon}
function render(){const p=profile(),b=p.builds[buildKey(p)];
 form.innerHTML=`<div class="profile-inputs"><div class="panel"><h2>Мой персонаж</h2><div class="row"><div><label>Никнейм</label>${input('base','nick',p.nick,'maxlength="80" placeholder="Имя персонажа"')}</div><div><label>Класс</label><select data-scope="base" data-key="classId">${opt('','Выбери класс',p.classChosen?p.classId:'')}${Object.entries(classes).map(([v,c])=>opt(v,c[0],p.classChosen?p.classId:'')).join('')}</select></div><div><label>Уровень</label>${input('base','level',p.levelChosen?p.level:'','type="number" min="1" max="100" placeholder="Укажи уровень"')}</div><div><label>Назначение билда</label><select data-scope="base" data-key="mode">${opt('pve','PvE',p.mode)}${opt('pvp','PvP',p.mode)}</select></div></div><label>Активное оружие (с которым сняты характеристики)</label><select data-scope="base" data-key="weapon">${classes[p.classId][1].map(w=>opt(w,w,p.weapon)).join('')}</select><div class="profile-exp"><div><label>Текущий EXP</label>${input('base','xp',p.xp,'type="number" min="0" step="1" placeholder="Необязательно"')}</div><div><label>EXP до уровня</label>${input('base','xpTotal',p.xpTotal,'type="number" min="1" step="1" placeholder="Необязательно"')}</div></div><div id="profileExpMeter"></div></div>
 <div class="panel"><h2>Общие показатели</h2><p class="muted" style="font-size:12px">Серый 0 — поле ещё не заполнено. Впиши реальные числа из игры, включая настоящие нули. Анализ не считает незаполненные поля слабостью. Указывай значения при одинаковом оружии и условиях.</p><div class="profile-overview">${Object.entries(overview).map(([k,[label,icon]])=>`<div class="profile-stat"><span class="overview-icon" aria-hidden="true">${icon}</span><label>${label}</label>${input('observed',k,p.observed[k],'type="number" min="0" max="1000000000" step="any" placeholder="0"')}</div>`).join('')}</div>
 <label>Что мешает в бою?</label><select data-scope="base" data-key="concern">${Object.entries(concerns).map(([v,l])=>opt(v,l,p.concern)).join('')}</select>
 <div class="actions"><button data-action="snapshot">Сохранить текущие для сравнения</button><button data-action="clear-snapshot">Сбросить сравнение</button></div><div id="profileComparison"></div></div>
 <div class="panel profile-base-stats"><h2>Базовые физ. характеристики</h2><label>Очки усиления (оставшиеся)</label>${input('base','remainingPoints',p.remainingPoints,'type="number" min="0" max="999" step="1" placeholder="0"')}<p class="muted" style="font-size:12px">Перепиши итоговые числа из окна игры, без вычитания стартовых характеристик. Серый 0 — не введено.</p><div class="profile-fields">${Object.entries(attrs).map(([k,l])=>`<label>${l}${input('statTotals',k,p.statTotals[k],'type="number" min="0" max="9999" step="1" placeholder="0"')}</label>`).join('')}</div><p id="profileBudget" class="notice"></p><details class="profile-details"><summary>Уточнить общий бюджет очков</summary><label>Если отличается от расчёта по уровню</label>${input('base','budget',p.budget,'type="number" min="0" max="999" placeholder="Автоматически"')}</details></div>
 <div class="panel"><h2>Подробные характеристики</h2>${statGroups.map(([name,keys])=>`<details class="profile-details profile-stat-section"><summary>${name}</summary><div class="profile-fields">${keys.map(k=>Array.isArray(k)?`<div class="stat-pair"><div class="stat-pair-name">${observed[k[1]][0]}</div><div class="profile-pair-inputs"><label>Значение${input('observed',k[0],p.observed[k[0]],'type="number" min="0" step="any" placeholder="0"')}</label><label>Процент, %${input('observed',k[1],p.observed[k[1]],'type="number" min="0" step="any" placeholder="0"')}</label></div></div>`:`<label>${observed[k][0]}${observed[k][1]?' (%)':''}${input('observed',k,p.observed[k],'type="number" min="0" step="any" placeholder="0"')}</label>`).join('')}</div></details>`).join('')}</div>
 </div><div class="profile-insights"><div class="panel"><h2>Распределение очков усиления</h2><div id="profileAllocation"></div></div><div class="panel"><h2>Анализ и советы</h2><div id="profileAnalysis"></div></div>
 </div><div class="profile-extras"><div class="panel"><h2>Экипировка и камни</h2><p class="muted">Выбирай из каталога или вписывай названия из игры. Введи реальные свойства камней и уровень заточки. Неизвестные значения не считаются нулями.</p>${['weapon','armor','accessory'].map(t=>`<datalist id="gear-${t}">${knownGear(t,p).map(v=>`<option value="${esc(v)}"></option>`).join('')}</datalist>`).join('')}<datalist id="profileStoneNames">${stoneDb.map(s=>`<option value="${esc(s.name)}"></option>`).join('')}</datalist><div class="profile-gear">${Object.entries(slots).map(([k,[label,type]])=>{const g=p.gear[k];return `<details class="recipe-card" ${g.name?'':' ' }><summary class="recipe-heading">${itemIcon(g.name||label)}<div><b>${label}</b><small class="original-name">${esc(g.name||'Не выбран')}${g.temper!==''?' · +'+g.temper:''}</small></div></summary><label>Предмет</label>${input('gear',k+'.name',g.name,`list="gear-${type}" maxlength="160" placeholder="Название предмета"`)}<div class="row"><div><label>Редкость</label><select data-scope="gear" data-key="${k}.rarity">${opt('','Не указана',g.rarity)}${Object.entries(rarities).map(([v,l])=>opt(v,l,g.rarity)).join('')}</select></div><div><label>Заточка +</label>${input('gear',k+'.temper',g.temper,'type="number" min="0" max="30"')}</div></div><label>Уровень предмета (не уровень персонажа)</label>${input('gear',k+'.itemLevel',g.itemLevel,'type="number" min="1" max="1000" placeholder="Если известен"')}<label>Встроенный лунастоун</label>${input('gear',k+'.builtIn',g.builtIn,'list="profileStoneNames" maxlength="160"')}<label>Установленные руны и камни</label>${input('gear',k+'.stones',g.stones,'maxlength="500" placeholder="Названия через запятую"')}<label>Фактические свойства камней / экипировки</label>${input('gear',k+'.effects',g.effects,'maxlength="500" placeholder="Например: 16 физ. пробивания"')}<p class="muted" id="stoneHint-${k}"></p></details>`}).join('')}</div></div>
 <div class="panel"><h2>Ветка талантов</h2><p class="muted">Активное оружие: ${esc(p.weapon)}</p><label>Доступные очки талантов (из игры)</label>${input('build','budget',b.budget,'type="number" min="0" max="999"')}<p id="talentBudget" class="notice"></p><p class="muted">Ручной список: точные связи и требования дерева пока не подтверждены. Состояния хранятся отдельно для класса и оружия.</p><div id="profileSkills">${b.skills.map((s,i)=>`<div class="recipe-card"><label>Навык</label>${input('skill',i+'.name',s.name,'maxlength="160" placeholder="Название навыка"')}<div class="row"><div><label>Очки</label>${input('skill',i+'.points',s.points,'type="number" min="0" max="999"')}</div><div class="profile-checks"><label><input type="checkbox" data-scope="skill" data-key="${i}.unlocked" ${s.unlocked?'checked':''}> Открыт</label><label><input type="checkbox" data-scope="skill" data-key="${i}.active" ${s.active?'checked':''}> Активен</label></div></div><button type="button" class="danger" data-remove-skill="${i}">Удалить навык</button></div>`).join('')}</div><button type="button" data-action="add-skill">+ Добавить навык</button></div></div>
`;
 update();}
function budgetText(p,budget,points){const count=Object.values(points).reduce((a,b)=>a+(Number(b)||0),0);return budget===''?`Распределено: ${count}. Укажи общий бюджет из игры.`:`Распределено: ${count} из ${budget}. ${budget-count>=0?'Осталось: '+(budget-count):'Превышение: '+(count-budget)}`}
// These are planning references, NOT universal attack/defense/HP targets.
function referenceAllocation(p){
 const ref=benchmarks[p.classId];const expected=(p.level-1)*3;
 const budget=p.budget===''?expected:Math.floor(p.budget);
 const ready=p.classChosen&&p.levelChosen&&(p.level<=40||p.budget!=='');
 const preserveTalent=p.statTotals.talent!==''&&p.statTotals.talent>=classBase[p.classId].talent;
 const savedTalent=preserveTalent?Math.min(budget,p.points.talent):null;
 const weights={...ref.weights};if(preserveTalent)delete weights.talent;
 const total=Math.max(0,budget-(savedTalent??0));
 if(p.concern==='survival'||p.concern==='stamina'){
  const recipient=p.concern==='survival'?'constitution':'endurance';
  const moved=Math.min(weights[ref.primary]||0,Math.round((weights[ref.primary]||0)*.20));
  weights[ref.primary]-=moved;weights[recipient]=(weights[recipient]||0)+moved;
 }else if(p.concern==='damage'){
  const moved=Math.round((weights.constitution||0)*.15);
  weights.constitution-=moved;weights[ref.primary]+=moved;
 }
 const all=Object.values(weights).reduce((a,b)=>a+b,0);
 const parts=Object.entries(weights).map(([k,w])=>({k,raw:total*w/all,n:Math.floor(total*w/all)}));
 let remaining=total-parts.reduce((a,x)=>a+x.n,0);
 [...parts].sort((a,b)=>(b.raw-b.n)-(a.raw-a.n)).forEach(x=>{if(remaining>0){x.n++;remaining--}});
 const target={...Object.fromEntries(Object.keys(attrs).map(k=>[k,0])),...Object.fromEntries(parts.map(x=>[x.k,x.n]))};
 if(preserveTalent)target.talent=savedTalent;
 return {budget,expected,target,ref,ready,preserveTalent};
}
function allocationPanel(p){
 const {budget,expected,target,ref,ready,preserveTalent}=referenceAllocation(p);
 if(!p.classChosen||!p.levelChosen)return '<div class="notice">Выбери класс и укажи уровень персонажа. Тогда калькулятор рассчитает бюджет очков и предложит распределение для этого класса.</div>';
 if(!ready)return '<div class="notice">Для уровня выше 40 введи фактическое количество доступных очков: формула подтверждена только до 40 уровня.</div>';
 const totals=Object.values(target).reduce((a,b)=>a+b,0),allocated=Object.values(p.points).reduce((a,b)=>a+b,0);
 const usable=p.allocationKnown&&allocated<=budget&&(p.remainingPoints===''||allocated+p.remainingPoints===budget);
 const lines=Object.entries(attrs).map(([k,label])=>{
  const base=classBase[p.classId][k],n=target[k],delta=usable?n-p.points[k]:null;
  return '<tr><td>'+esc(label)+'</td><td>'+base+'</td><td>'+(usable?p.points[k]:'—')+'</td><td class="good">+'+n+'</td><td>'+ (base+n)+'</td><td>'+(delta===null?'—':delta>0?'+'+delta:String(delta))+'</td></tr>';
 }).join('');
 const donor=usable?Object.keys(attrs).filter(k=>k!=='talent'&&p.points[k]>target[k]).sort((a,b)=>(p.points[b]-target[b])-(p.points[a]-target[a])):[];
 const recipient=usable?Object.keys(attrs).filter(k=>target[k]>p.points[k]).sort((a,b)=>(target[b]-p.points[b])-(target[a]-p.points[a])):[];
 let advice='';
 if(usable&&recipient.length){
  const k=recipient[0],need=target[k]-p.points[k],unused=budget-allocated;
  if(unused>0)advice='Сначала добавь '+Math.min(need,unused)+' свободных очк. в '+attrs[k].toLowerCase()+'.';
  else if(donor.length)advice='Пробный перенос: '+Math.min(6,need,p.points[donor[0]]-target[donor[0]])+' очк. из «'+attrs[donor[0]]+'» в «'+attrs[k]+'». Сравни реальные показатели и результат боя.';
 }
 return '<p><b>'+esc(classes[p.classId][0])+' · '+p.level+' ур. · '+budget+' очков</b></p><p class="muted">Основной профиль: '+esc(attrs[ref.primary])+'. '+(p.budget===''?'3 очка за каждый уровень после первого.':'Используется введённый бюджет.')+' '+(preserveTalent?'Твоя доля умения сохранена.':'Умение взято из пропорции справочного билда; уточни по своей экипировке.')+'</p><div style="overflow-x:auto"><table class="stat-table"><thead><tr><th>Характеристика</th><th>Старт</th><th>Вложено</th><th>Совет +</th><th>Итого</th><th>Изменить</th></tr></thead><tbody>'+lines+'</tbody></table></div><p><b>Всего рекомендовано: '+totals+' / '+budget+'</b></p>'+(advice?'<div class="notice">'+esc(advice)+'</div>':'')+(!usable&&p.allocationKnown?'<div class="notice">Сверь введённые характеристики и остаток очков с игровым бюджетом, прежде чем перераспределять.</div>':'')+'<p class="muted">Это масштабированный справочный билд класса с поправкой на выбранную боевую проблему, а не гарантированный максимум урона/HP. <a href="'+ref.url+'" target="_blank" rel="noopener noreferrer">Пример билда ↗</a></p>';
}
// Only evidence-backed comparisons; thresholds below are planning flags, not game formulas.
function combatDetail(p){
 const o=p.observed,phys=p.classId!=='mage',a=phys?'physical':'magic',items=[];
 const present=k=>o[k]!=='',fmt=k=>present(k)?String(o[k]).replace('.',',')+(observed[k][1]||''):'не введено';
 const pair=(keys)=>keys.filter(present).map(k=>observed[k][0]+': '+fmt(k)).join(' · ');
 const add=(title,actual,meaning,action)=>{if(actual)items.push({title,actual,meaning,action})};
 const ac=a+'Attack',en=a+'Enhancement',pen=a+'Pen',cr=a+'Crit',cd=a+'CritDamage';
 if([ac,en,pen,cr,cd].some(present)){
  const validCrit=present(cr)&&present(cd)&&o[cr]>=0&&o[cr]<=100&&o[cd]>=100;
  const bonus=validCrit?o[cr]/100*(o[cd]-100):null;
  const crit=bonus===null?'При неполных или нестандартных значениях оценка крита невозможна.':('При '+fmt(cr)+' шанса и '+fmt(cd)+' урона крита условный средний вклад крита составляет +'+bonus.toFixed(2).replace('.',',')+'% к одинаковым ударам без крита. Это арифметический пример при независимом крите, не прогноз DPS игры.');
  add('Урон и пробивание',pair([ac,en,pen,cr,cd]),crit,'На одном боссе/тренировочной цели сравни фактический урон одинакового навыка до и после замены одного камня. Если цель защищена — проверь профильное пробивание; если не хватает базового урона — атаку и усиление. Не сравнивай разные типы атаки как взаимозаменяемые.');
 }
 if(present('physicalDefense')||present('magicDefense')||present('hp')){
  const ph=o.physicalDefense,mg=o.magicDefense,high=Math.max(Number(ph)||0,Number(mg)||0),lo=Math.min(Number(ph)||0,Number(mg)||0),both=present('physicalDefense')&&present('magicDefense')&&high>0;
  let gap=both?'Разница между защитами: '+(high-lo)+' ('+((high-lo)/high*100).toFixed(1)+'% от большей). Это не процент снижения входящего урона.':'Для оценки баланса заполни обе защиты.';
  const side=both&&high!==lo?(ph<mg?'физической':'магической'):'';
  add('Выживаемость',pair(['hp','defensePower','physicalDefense','magicDefense','physicalEnhancementResist','magicEnhancementResist']),gap,side?'Если чаще погибаешь от '+side+' атак, сравни броню/аксессуары с '+side+' защитой и HP. Сравни число выдерживаемых одинаковых ударов, а не только общий рейтинг.':'Проверь, от чего погибаешь: обычный удар, стихия, контроль или механика босса. Сравни HP и защиту после изменения одного предмета.');
 }
 if(present('stamina')||present('moveSpeed')||present('potionEffect'))add('Устойчивость в бою',pair(['stamina','moveSpeed','potionEffect']),p.concern==='stamina'?'Отмечена нехватка выносливости в бою.':'Запас выносливости и эффективность зелий сами по себе не доказывают, что ресурс не заканчивается.','Проверь цикл навыков и уклонений. Если ресурс исчерпывается, оцени выносливость и восстановление SP; если погибаешь при полном SP — ищи проблему в защите или механике.');
 if(p.mode==='pve'&&(present('normalMonsterDamage')||present('namedMonsterDamage'))){
  const zeros=['normalMonsterDamage','namedMonsterDamage'].filter(k=>present(k)&&o[k]===0);
  add('PvE: бонусы против монстров',pair(['normalMonsterDamage','namedMonsterDamage']),zeros.length?'Явно введён нулевой бонус: '+zeros.map(k=>observed[k][0]).join(', ')+'. Это возможный отдельный резерв, не обязательный минимум.':'Эти бонусы зависят от категории противника; не все боссы относятся к одной категории.','Для рейдов сначала проверь категорию босса. Ищи соответствующий эффект на экипировке и сравни реальное время убийства; не жертвуй выживаемостью ради надбавки.');
 }
 const elements=['wind','fog','fire','wave','lightning','steel'],known=elements.filter(present);
 if(known.length){const max=Math.max(...known.map(k=>o[k]));const main=known.filter(k=>o[k]===max&&max>0).map(k=>observed[k][0]+': '+fmt(k));const gaps=elements.map(k=>k+'Defense').filter(k=>present(k)&&o[k]===0);add('Стихии',pair(known),main.length?'Наибольший введённый показатель: '+main.join(', ')+'. Он не обязательно совпадает со стихией навыка.': 'Введённые стихийные атаки равны нулю.',(gaps.length?'Нулевые защиты: '+gaps.map(k=>observed[k][0]).join(', ')+'. Проверяй их только при соответствующих атаках врага. ':'')+'Смотри описания навыков активного оружия и стихию опасного противника; не покупай камень лишь из-за высокого числа стихии.');}
 if(!items.length)return '';
 return '<div class="analysis-group"><h3>Разбор боевых характеристик</h3>'+items.map(x=>'<div class="notice" style="margin:8px 0"><b>'+esc(x.title)+'</b><p>'+esc(x.actual)+'</p><p>'+esc(x.meaning)+'</p><p><b>Действие:</b> '+esc(x.action).replace(/(Проверяй их только при соответствующих атаках врага\.) /,'$1</p><p>')+'</p></div>').join('')+'</div>';
}
function verifiedStoneCandidates(p,survival,lowStamina,lowDamage){
 const needs=[];
 if(survival){if(p.observed.physicalDefense!==''&&p.observed.magicDefense!==''&&p.observed.physicalDefense<p.observed.magicDefense)needs.push('Physical DEF');needs.push('Potion Potency')}
 if(lowStamina)needs.push('SP Regen');
 if(lowDamage)needs.push(...(p.classId==='mage'?['Magic ATK','Magic Crit Chance ↑']:['Physical ATK','Physical Crit Chance ↑']));
 if(p.mode==='pve'&&p.observed.namedMonsterDamage===0)needs.push('Damage to Elite Monsters ↑');
 if(!needs.length)return '';
 const found=stoneDb.filter(s=>s.mappingStatus==='verified'&&s.stats?.some(t=>needs.includes(t.stat))).slice(0,4);
 if(!found.length)return '';
 return '<div class="analysis-group"><h3>Что искать в игре</h3><p class="muted">Кандидаты из проверенных карточек камней. Сначала сверь совместимость, уровень предмета и доступность; бонусы против элитных и именных целей не считаются одинаковыми автоматически.</p><ul>'+found.map(s=>'<li>'+esc(s.name)+' · '+esc(s.socket||'гнездо уточнить')+' · '+esc(s.stats.filter(t=>needs.includes(t.stat)).map(t=>t.stat+': '+t.min+'–'+t.max).join(', '))+(s.preSocketedIn?.length?' · встречается в '+esc(s.preSocketedIn.slice(0,3).join(', ')):'')+'</li>').join('')+'</ul></div>';
}
function analyze(p,b){
 if(!p.classChosen||!p.levelChosen)return '<div class="notice">Для персонального анализа обязательно выбери класс и укажи уровень. Серые нули — пустые поля.</div>';
 const pos=[],neg=[],next=[],missing=[];
 const push=(list,priority,msg)=>list.push({priority,msg});
 const {budget,expected,target,ref,ready}=referenceAllocation(p);
 const allocation=Object.values(p.points).reduce((a,v)=>a+v,0),hasAllocation=p.allocationKnown&&ready;
 const mode=p.mode==='pvp'?'PvP':'PvE';
 const compareOk=!p.previousContext||(p.previousContext.classId===p.classId&&p.previousContext.weapon===p.weapon&&p.previousContext.level===p.level);
 const known=Object.keys(overview).filter(k=>p.observed[k]!=='');
 const countKnown=Object.values(p.observed).filter(v=>v!=='').length;
 const positive=Object.values(p.observed).some(v=>typeof v==='number'&&v>0);
 if(!positive&&!hasAllocation&&!Object.values(p.gear).some(g=>g.name))return '<div class="notice">Заполни свои характеристики. Все серые нули — пустые поля. Анализ начнётся после ввода реальных чисел, а не будет оценивать персонажа с нулевыми значениями.</div>';
 const measure=k=>p.observed[k]!==''&&p.previous[k]!==''&&compareOk?p.observed[k]-p.previous[k]:null;
 const statFocus=p.classId==='mage'?['magicAttack','magicPen','magicCrit']:['physicalAttack','physicalPen','physicalCrit'];
 const survival=p.concern==='survival'||(measure('hp')??0)<0||(measure('defensePower')??0)<0;
 const lowStamina=p.concern==='stamina'||(measure('stamina')??0)<0;
 const lowDamage=p.concern==='damage'||(measure('attackPower')??0)<0;
 for(const k of [...Object.keys(overview),...statFocus,'physicalDefense','magicDefense']){
  const delta=measure(k);if(delta===null||delta===0)continue;
  const [label,unit]=observed[k];const absolute=+(Math.abs(delta)).toFixed(3);
  const old=p.previous[k];const ratio=old>0&&!unit?' ('+(100*delta/old).toFixed(1)+'%)':'';
  push(delta>0?pos:neg,Object.hasOwn(overview,k)?95:65,label+': '+(delta>0?'+':'−')+absolute+(unit?' п.п.':ratio)+' относительно сохранённого состояния.');
 }
 const [attackKey,penKey,critKey]=statFocus;
 const otherAttack=p.classId==='mage'?'physicalAttack':'magicAttack',otherPen=p.classId==='mage'?'physicalPen':'magicPen',otherCrit=p.classId==='mage'?'physicalCrit':'magicCrit';
 for(const [main,other] of [[attackKey,otherAttack],[penKey,otherPen],[critKey,otherCrit]]){
  const v=p.observed[main],o=p.observed[other];if(v===''||o===''||v===o)continue;
  const label=observed[main][0],otherLabel=observed[other][0],unit=observed[main][1];
  if(v>o)push(pos,55,label+' '+v+unit+' против '+otherLabel.toLowerCase()+' '+o+unit+': акцент на профильной характеристике. Это направление билда, не оценка абсолютной силы.');
  else{push(neg,60,label+' '+v+unit+' ниже '+otherLabel.toLowerCase()+' '+o+unit+'. Если выбранное оружие опирается на профильный тип атаки, проверь соответствие камней и экипировки его навыкам.');push(next,61,'Сравни эффекты камней с коэффициентами навыков '+p.weapon+'; не меняй экипировку только ради большего общего числа.');}
 }
 if(p.observed.physicalDefense!==''&&p.observed.magicDefense!==''){
  const ph=p.observed.physicalDefense,mg=p.observed.magicDefense,high=Math.max(ph,mg),low=Math.min(ph,mg);
  if(high>0&&low/high<.8){const label=ph<mg?'физическая':'магическая';push(neg,68,'Неравномерная защита: '+label+' '+low+' против '+high+' другого типа. Это относительный отрыв, а не игровой порог; проверь, какой вид урона опасен в твоём контенте.');push(next,survival?91:72,'Если погибаешь именно от '+(ph<mg?'физических':'магических')+' атак, приоритет — поднять '+label+' защиту.');}
 }
 if(p.mode==='pve'&&p.observed.namedMonsterDamage===0){push(neg,58,'Урон именным монстрам: введён бонус 0%. Если выбранная цель действительно именная, проверь соответствующие эффекты.');push(next,67,'Для рейдов найди экипировку/камни с эффектом против нужной категории монстров; не считай элитных и именных одним типом без проверки.');}
 if(!compareOk)missing.push('Снимок сделан при другом классе, уровне или оружии: разницу можно посмотреть ниже, но она не используется как признак слабости.');
 if(!known.length)missing.push('Введи четыре общих показателя. Без чисел нельзя оценить фактическую боевую силу.');
 else if(known.length<4)missing.push('Общие показатели заполнены: '+known.length+' из 4.');
 if(!hasAllocation)missing.push('Введи шесть итоговых базовых характеристик для расчёта распределённых очков.');
 else{
  if(allocation>budget)push(neg,100,'Указано '+allocation+' очков при бюджете '+budget+' — проверь итоговые числа, класс и бюджет. Расчёт распределения при несовпадении неточен.');
  else{
   if(p.remainingPoints!==''&&allocation+p.remainingPoints!==budget){missing.push('Введённые итоговые характеристики и оставшиеся очки не совпадают с расчётным бюджетом: '+allocation+' + '+p.remainingPoints+' вместо '+budget+'. Проверь класс, уровень и числа из игры.');}
   else if(allocation<budget){push(neg,90,'Не распределено '+(budget-allocation)+' очков по указанному бюджету.');push(next,100,'Сначала распредели оставшиеся '+(budget-allocation)+' очков; ориентир ниже. Перепроверь реальные доступные очки в игре.')}
   const diff=Object.entries(target).filter(([k,v])=>v>0&&k!=='talent').map(([k,v])=>({k,v,d:p.points[k]-v})),tolerance=k=>Math.max(3,Math.round((target[k]||0)*.10));
   for(const {k,v,d} of diff){
    if(d>=-tolerance(k)&&p.points[k]>0)push(pos,k===ref.primary?80:60,attrs[k]+': '+p.points[k]+' вложенных очков, близко к ориентиру '+v+' для выбранного уровня или выше.');
    else if(d < -tolerance(k))push(neg,k==='constitution'&&survival?96:k===ref.primary?85:55,attrs[k]+': '+p.points[k]+' из ориентировочных '+v+' (разница '+d+' очков относительно примера, не обязательного норматива).');
   }
   for(const {k,v,d} of diff.filter(x=>x.d < -tolerance(x.k))){
    const reason=k==='constitution'?'запас HP и устойчивость':k==='endurance'?'расход и запас ресурса в бою':'основной профиль урона';
    push(next,k==='constitution'&&survival?98:k==='endurance'&&lowStamina?97:k===ref.primary&&lowDamage?96:k===ref.primary?85:60,'Рассмотри перенос '+Math.abs(d)+' очков в '+attrs[k].toLowerCase()+' ('+reason+'). Делай по 3–6 очков и сравнивай фактические показатели, не нарушая требования экипировки.');
   }
  }
 }
 if(survival){push(neg,94,p.concern==='survival'?'В боях не хватает выживаемости (по твоему наблюдению).':'Зафиксировано снижение здоровья или общей защиты.');push(next,98,'Приоритет: здоровье и защита. Проверь телосложение, отдельно физическую и магическую защиту; ищи броню и совместимые камни с HP/защитой, прежде чем увеличивать урон.');}
 if(lowStamina)push(next,96,'Приоритет по выносливости: проверь перегрузку экипировки, расход SP и камни на максимальную выносливость. Сравни значение при том же оружии.');
 if(lowDamage)push(next,95,'Приоритет урона: сравни '+(p.classId==='mage'?'магическую атаку, магическое пробивание и крит':'физическую атаку, физическое пробивание и крит')+' и заточку оружия. Стихийный камень выбирай под навыки активного оружия, не только по большому числу стихии.');
 if(p.classId==='ranger'&&p.weapon==='Длинный лук'&&p.observed.lightning!==''&&p.observed.lightning>0)push(next,58,'У лука указана атака молнии '+p.observed.lightning+'. Сверь стихии конкретных навыков: сам показатель не доказывает прирост урона лука и не суммируется автоматически с топором.');
 const ranked=Object.keys(rarities);
 const gear=Object.entries(p.gear).filter(([k,g])=>g.name);
 const weapon=gear.filter(([k])=>slots[k][1]==='weapon');
 const armor=gear.filter(([k])=>slots[k][1]==='armor');
 const accessory=gear.filter(([k])=>slots[k][1]==='accessory');
 for(const [k,g] of gear){
  if(g.rarity&&ranked.indexOf(g.rarity)>=3)push(pos,slots[k][1]==='weapon'?82:48,slots[k][0]+': '+g.name+' — '+rarities[g.rarity].toLowerCase()+' редкость'+(g.temper!==''?', +'+g.temper:'')+'.');
 }
 const maxRarity=group=>Math.max(-1,...group.map(([,g])=>ranked.indexOf(g.rarity)));
 const weaponRank=maxRarity(weapon),armorRank=maxRarity(armor);
 const lag=(group,against)=>group.filter(([,g])=>g.rarity&&ranked.indexOf(g.rarity)<against);
 const armorLag=lag(armor,armorRank),accessoryLag=lag(accessory,Math.max(weaponRank,armorRank));
 if(armorLag.length){push(neg,survival?88:63,'Часть брони ниже редкостью, чем остальные заполненные части: '+armorLag.map(([k,g])=>slots[k][0]+' ('+rarities[g.rarity]+')').join(', ')+'. Редкость сама по себе не гарантирует прирост.');push(next,survival?89:65,'Сравни замену '+armorLag.map(([k])=>slots[k][0].toLowerCase()).join(', ')+' по фактической защите/HP, весу и гнёздам.');}
 if(accessoryLag.length){push(neg,75,'Аксессуары отстают по редкости от оружия/брони: '+accessoryLag.map(([k,g])=>slots[k][0]+' ('+rarities[g.rarity]+')').join(', ')+'.');push(next,weaponRank>=3&&!survival?90:64,'Следующая цель — сравнить более сильные аксессуары на нужные характеристики, начиная с '+slots[accessoryLag[0][0]][0].toLowerCase()+'.');
  if(p.classId!=='mage'&&accessoryLag.some(([k])=>k.startsWith('bracelet')))push(next,72,'Кандидат в крафте: стальной браслет змея (Wavewyrm Steel Bracelet, ур. предмета 45), базовое физ. пробивание +17. Атака стали +14 — отдельная стихия, а не общая атака; сравни со своим браслетом.');
 }
 if(p.level>=30&&weapon.length&&weaponRank>=0&&weaponRank<2){push(neg,88,'Для этапа '+p.level+' уровня оружие ниже редкого качества; это возможный резерв урона.');push(next,94,'Сравни с редким оружием этапа 30 уровня у своего класса. Сначала проверь доступность, тип оружия и фактическую атаку.');}
 if(p.level>=30&&weaponRank>=2&&!survival&&p.concern==='damage'){const t=weapon.filter(([,g])=>g.temper!==''&&g.temper<5);if(t.length)push(next,82,'У '+t.map(([k,g])=>g.name+' +'+g.temper).join(', ')+' есть потенциальный резерв заточки. Сравни стоимость и риск в разделе «Заточка»; +5 — пример этапа, не требование.');}
 if(gear.length<6)missing.push('Заполнено '+gear.length+' из '+Object.keys(slots).length+' слотов; незаполненный слот не считается отсутствующей экипировкой.');
 const slotNames=gear.filter(([k,g])=>g.itemLevel!==''),byType=type=>slotNames.filter(([k])=>slots[k][1]===type);
 for(const type of ['armor','accessory']){const group=byType(type);if(group.length<2)continue;const max=Math.max(...group.map(([,g])=>g.itemLevel));const low=group.filter(([,g])=>g.itemLevel+10<=max);if(low.length)push(neg,69,'Введённый уровень предмета заметно ниже других в той же группе: '+low.map(([k,g])=>slots[k][0]+' (ур. '+g.itemLevel+')').join(', ')+'. Проверь реальную разницу свойств.');}
 if(b.budget!==''&&b.skills.reduce((a,x)=>a+x.points,0)>b.budget)push(neg,93,'В ветке '+p.weapon+' превышен указанный бюджет талантов.');
 if(mode==='PvP'&&p.concern==='balanced')push(next,40,'Для PvP проверь отдельно устойчивость к контролю и выживаемость в дуэли.');
 if(!next.length&&known.length&&hasAllocation)push(next,35,'Сохрани текущий снимок, замени один предмет или камень и сравни четыре показателя при том же оружии — это даст измеримый эффект.');
 const row=(heading,items,cls,empty)=>`<div class="analysis-group"><h3 class="${cls}">${heading}</h3>${items.length?'<ul>'+items.sort((a,b)=>b.priority-a.priority).slice(0,10).map(x=>'<li>'+esc(x.msg)+'</li>').join('')+'</ul>':'<p class="muted">'+empty+'</p>'}</div>`;
 const targetRows=Object.entries(target).map(([k,v])=>`<tr><td>${attrs[k]}</td><td>${hasAllocation?p.points[k]:'—'}</td><td>${v}</td></tr>`).join('');
 return `<p class="muted">${classes[p.classId][0]} · уровень ${p.level} · ${mode} · ${p.weapon}</p>
 ${row('Сильные стороны',pos,'good','Пока недостаточно данных для подтверждённого вывода.')}
 ${row('Слабые стороны и резервы',neg,'bad','По заполненным данным явный резерв не выявлен. Это не означает, что билд идеален.')}
 ${row('Что улучшать следующим',next,'','Заполни характеристики и экипировку, чтобы получить персональный приоритет.')}
 ${combatDetail(p)}
 ${verifiedStoneCandidates(p,survival,lowStamina,lowDamage)}
 <p class="muted">Введено боевых показателей: ${countKnown} из ${Object.keys(observed).length}. Незаданные поля не участвуют.</p>
 <p class="muted">Ориентир распределения для уровня ${p.level} — в отдельном блоке выше.</p>
 ${missing.length?'<div class="notice">'+missing.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>':''}
 <p class="muted" style="font-size:11px">Точных норм общего показателя атаки, защиты, HP и выносливости по уровню нет в проверенной базе. Анализ использует введённые данные, сравнение снимков, относительные резервы экипировки и справочную пропорцию очков; не вычисляет скрытые игровые формулы.</p>`;
}
function update(){const p=profile(),b=p.builds[buildKey(p)];const expected=p.budget===''?(p.level-1)*3:p.budget;
 const count=Object.values(p.points).reduce((a,b)=>a+b,0);
 const totalText=p.allocationKnown?'Распределено по расчёту: '+count+' из '+expected+'. Остаток по расчёту: '+(expected-count)+'.':'Заполни все шесть итоговых характеристик. Числа ниже стартовых для класса требуют сверки.';
 document.getElementById('profileBudget').textContent=totalText+(p.remainingPoints!==''?' В игре осталось: '+p.remainingPoints+'.':'')+(p.allocationKnown&&p.remainingPoints!==''&&count+p.remainingPoints!==expected?' Проверь расхождение.':'');
 const xpMeter=document.getElementById('profileExpMeter');
 if(xpMeter){const ratio=p.xp!==''&&p.xpTotal!==''?Math.min(100,p.xp/p.xpTotal*100):null;xpMeter.innerHTML=ratio===null?'':`<div class="profile-exp-meter" role="progressbar" aria-label="Опыт" aria-valuenow="${ratio}" aria-valuemax="100"><div class="profile-exp-fill" style="width:${ratio}%"></div></div><div class="muted">${ratio.toFixed(2).replace('.',',')}%</div>`;}
 document.getElementById('talentBudget').textContent=budgetText(p,b.budget,b.skills.map(s=>s.points));const rows=Object.entries(observed).filter(([k])=>p.previous[k]!==''&&p.observed[k]!=='').map(([k,[l,u]])=>{const diff=+(p.observed[k]-p.previous[k]).toFixed(3);return `<div class="item"><span>${l}</span><b class="${diff>0?'good':diff<0?'bad':''}">${diff>0?'+':''}${diff}${u?' п.п.':''}</b></div>`});document.getElementById('profileComparison').innerHTML=rows.length?rows.join(''):'<p class="muted">Для сравнения сохрани исходные характеристики и введи новые.</p>';
 document.getElementById('profileAllocation').innerHTML=allocationPanel(p);
 document.getElementById('profileAnalysis').innerHTML=analyze(p,b);
 for(const [k,g] of Object.entries(p.gear)){const h=document.getElementById('stoneHint-'+k);const s=stoneDb.find(x=>x.name===g.builtIn);if(!s){h.textContent='';continue}const expected=slots[k][1];const incompatible=s.socket&&((expected==='weapon'&&s.socket!=='Weapon')||(expected==='armor'&&s.socket!=='Armor'));h.textContent=(incompatible?'Проверь совместимость слота. ':'')+(s.stats||[]).map(x=>`${x.stat}: ${x.min??'?'}–${x.max??'?'}`).join(' · ')+' · Диапазон из справочника; фактическое значение введи вручную.';}}
form.addEventListener('change',e=>{const el=e.target;if(!el.dataset.scope)return;const p=profile(),s=el.dataset.scope,k=el.dataset.key;const v=el.type==='checkbox'?el.checked:el.value;if(s==='base'){p[k]=v;if(k==='classId'){p.classChosen=Object.hasOwn(classes,v);p.weapon=classes[validClass(v)][1][0];}if(k==='level')p.levelChosen=v!==''&&Number(v)>=1;}else if(s==='points'){p.statTotals[k]=v===''?'':classBase[p.classId][k]+Number(v);}else if(s==='statTotals'||s==='observed')p[s][k]=v;else if(s==='gear'){const [slot,f]=k.split('.');p.gear[slot][f]=v;if(f==='name'){const x=itemMeta(v)||(data.recipes||[]).find(r=>r.name===v);p.gear[slot].rarity=x?.rarity||'';p.gear[slot].itemLevel=x?.itemLevel??'';}}else if(s==='build')p.builds[buildKey(p)][k]=v;else if(s==='skill'){const [i,f]=k.split('.'),q=p.builds[buildKey(p)].skills[i];q[f]=v;if(f==='unlocked'&&!v)q.active=false;if(f==='active'&&v)q.unlocked=true;}data.profile=normalized(p);persist();if((s==='base'&&['classId','weapon'].includes(k))||s==='skill'&&el.type==='checkbox'){render();return}if(s==='gear'&&k.endsWith('.name')){const [slot]=k.split('.');const g=data.profile.gear[slot];const details=el.closest('details');details.querySelector('summary small').textContent=(g.name||'Не выбран')+(g.temper!==''?' · +'+g.temper:'');details.querySelector('select[data-key$=".rarity"]').value=g.rarity;details.querySelector('input[data-key$=".itemLevel"]').value=g.itemLevel;}update()});
form.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=profile(),build=p.builds[buildKey(p)];if(b.dataset.action==='add-skill'){if(build.skills.length<100)build.skills.push({name:'',points:0,unlocked:false,active:false});}else if(b.dataset.removeSkill!==undefined)build.skills.splice(+b.dataset.removeSkill,1);else if(b.dataset.action==='snapshot'){p.previous={...p.observed};p.previousContext={classId:p.classId,weapon:p.weapon,level:p.level}}else if(b.dataset.action==='clear-snapshot'){p.previous={};p.previousContext=null;}else return;persist();render()});
document.addEventListener('click',e=>{if(e.target.closest('[data-tab="profile"]')){render();if(!stoneDb.length)fetch(new URL('socket-stones.json',document.baseURI)).then(r=>r.json()).then(j=>{stoneDb=Array.isArray(j.stones)?j.stones:[];const dl=document.getElementById('profileStoneNames');if(dl)dl.innerHTML=stoneDb.map(s=>`<option value="${esc(s.name)}"></option>`).join('');update()}).catch(()=>{});}});
window.addEventListener('aac-profile-imported',()=>{if(!document.getElementById('profile').classList.contains('hidden'))render()});
})();
