/* Offline UI localization. Source data and saved item identities remain unchanged. */
(() => {
'use strict';
const languages={ru:'Русский',en:'English',ko:'한국어',de:'Deutsch'};
const rows=`Главная|Home|홈|Startseite
Калькулятор|Calculator|계산기|Rechner
Ресурсы|Resources|자원|Ressourcen
Склад|Storage|창고|Lager
Крафт|Crafting|제작|Herstellung
Рецепты|Recipes|제작법|Rezepte
Заточка|Enhancement|강화|Aufwertung
Камни|Socket stones|장착석|Sockelsteine
Персонаж|Character|캐릭터|Charakter
Мой персонаж|My character|내 캐릭터|Mein Charakter
Классы|Classes|직업|Klassen
Мир|World|세계|Welt
Рейды|Raids|레이드|Schlachtzüge
Хроники|Chronicles|연대기|Chroniken
Торговля|Trade|무역|Handel
Новости|News|소식|Neuigkeiten
Обновление|Updates|업데이트|Updates
Открыть меню|Open menu|메뉴 열기|Menü öffnen
Закрыть меню|Close menu|메뉴 닫기|Menü schließen
Разделы приложения|App sections|앱 메뉴|App-Bereiche
Язык приложения|App language|앱 언어|App-Sprache
СЛЕДУЮЩИЙ РЕЙД|NEXT RAID|다음 레이드|NÄCHSTER SCHLACHTZUG
Первое|First|첫 번째|Erstes
Второе|Second|두 번째|Zweites
Европа — Германия|Europe — Germany|유럽 — 독일|Europa — Deutschland
Америка — US East|Americas — US East|미주 — 미국 동부|Amerika — US Ost
Америка — US West|Americas — US West|미주 — 미국 서부|Amerika — US West
Америка — São Paulo|Americas — São Paulo|미주 — 상파울루|Amerika — São Paulo
Азия — Seoul|Asia — Seoul|아시아 — 서울|Asien — Seoul
Азия — Hong Kong|Asia — Hong Kong|아시아 — 홍콩|Asien — Hongkong
Азия — Singapore|Asia — Singapore|아시아 — 싱가포르|Asien — Singapur
Ближайшие рейды|Upcoming raids|다가오는 레이드|Nächste Schlachtzüge
Все рейды ›|All raids ›|모든 레이드 ›|Alle Schlachtzüge ›
Новости игры|Game news|게임 소식|Spielneuigkeiten
Все новости ›|All news ›|모든 소식 ›|Alle Neuigkeiten ›
СЛЕДУЮЩЕЕ ОТКРЫТИЕ|NEXT OPENING|다음 입장 시간|NÄCHSTE ÖFFNUNG
До начала|Starts in|시작까지|Beginn in
До ближайшего открытия|Until next opening|다음 입장까지|Bis zur nächsten Öffnung
Окно открыто · до закрытия|Open · closes in|입장 가능 · 종료까지|Offen · schließt in
Обычный|Normal|일반|Normal
Сложный|Hard|어려움|Schwer
Рейд на 4 игроков|4-player raid|4인 레이드|4-Spieler-Schlachtzug
Багровый разлом|Crimson Rift|Crimson Rift|Crimson Rift
Кошмар — Цельтак|Nightmare — Celtak|Nightmare — Celtak|Nightmare — Celtak
Каршид|Karshid|Karshid|Karshid
Расписание рейдов|Raid schedule|레이드 일정|Schlachtzug-Zeitplan
Регион игрового сервера|Game server region|게임 서버 지역|Serverregion
Версия расписания|Schedule version|일정 버전|Zeitplanversion
Первое окно|First window|첫 번째 입장 시간|Erstes Zeitfenster
Второе окно (ночное)|Second window (night)|두 번째 입장 시간 (야간)|Zweites Zeitfenster (Nacht)
Загружаем расписание…|Loading schedule…|일정을 불러오는 중…|Zeitplan wird geladen…
Загружаем официальные новости…|Loading official news…|공식 소식을 불러오는 중…|Offizielle Neuigkeiten werden geladen…
Читать публикацию ↗|Read announcement ↗|공지 읽기 ↗|Mitteilung lesen ↗
Открыть оригинальную публикацию ↗|Open original announcement ↗|원문 공지 열기 ↗|Originalmitteilung öffnen ↗
Обновить|Refresh|새로고침|Aktualisieren
Склад ресурсов|Resource storage|자원 창고|Ressourcenlager
Мои запасы|My inventory|내 보유량|Mein Bestand
Все материалы|All materials|모든 재료|Alle Materialien
Поиск по названию|Search by name|이름으로 검색|Nach Name suchen
Поиск по названию…|Search by name…|이름으로 검색…|Nach Name suchen…
Например, слиток или волк|E.g. ingot or wolf|예: ingot 또는 wolf|Z. B. Barren oder Wolf
Категория|Category|분류|Kategorie
Все категории|All categories|모든 분류|Alle Kategorien
Все|All|전체|Alle
Количество|Quantity|수량|Menge
Сохранено|Saved|저장됨|Gespeichert
Сохранить|Save|저장|Speichern
Показать ещё|Show more|더 보기|Mehr anzeigen
Нет нужного предмета? Добавить вручную|Missing item? Add manually|없는 아이템 직접 추가|Fehlender Gegenstand? Manuell hinzufügen
Название отсутствующего предмета|Missing item name|아이템 이름|Name des fehlenden Gegenstands
Название ресурса|Resource name|자원 이름|Ressourcenname
Редкость|Rarity|희귀도|Seltenheit
Редкость предмета|Item rarity|아이템 희귀도|Gegenstandsseltenheit
Обычная|Common|일반|Gewöhnlich
Необычная|Uncommon|고급|Ungewöhnlich
Редкая|Rare|희귀|Selten
Эпическая|Epic|영웅|Episch
Легендарная|Legendary|전설|Legendär
Редкость не указана|Unknown rarity|희귀도 미확인|Seltenheit unbekannt
Обычное|Common|일반|Gewöhnlich
Стандартное|Standard|표준|Standard
Качественное|Fine|고급|Hochwertig
Превосходное|Superior|우수|Überlegen
Легендарное|Legendary|전설|Legendär
Уровень материала|Material tier|재료 등급|Materialstufe
Единица|Unit|단위|Einheit
шт.|pcs|개|Stk.
Металлы и руды|Metals and ores|금속 및 광석|Metalle und Erze
Камни и кристаллы|Stones and crystals|돌 및 결정|Steine und Kristalle
Археум|Archeum|Archeum|Archeum
Древесина|Wood|목재|Holz
Кожа|Leather|가죽|Leder
Ткани|Textiles|직물|Textilien
Добавки|Additives|첨가제|Zusätze
Костные материалы|Bone materials|뼈 재료|Knochenmaterialien
Ресурсы животных и боссов|Animal and boss materials|동물 및 보스 재료|Tier- und Bossmaterialien
Оружие|Weapons|무기|Waffen
Броня|Armor|방어구|Rüstung
Аксессуары|Accessories|장신구|Accessoires
Рюкзаки|Bags|가방|Taschen
Планеры|Gliders|활공기|Gleiter
Инструменты|Tools|도구|Werkzeuge
Расходники|Consumables|소모품|Verbrauchsgüter
Еда|Food|음식|Nahrung
Улучшение экипировки|Equipment enhancement|장비 강화|Ausrüstungsverbesserung
Камни заточки|Tempering stones|강화석|Aufwertungssteine
Постройки и станции|Buildings and stations|건축물 및 작업대|Gebäude und Werkstationen
Чертежи|Blueprints|설계도|Baupläne
Материалы для построек|Building materials|건축 재료|Baumaterialien
Мебель и украшения|Furniture and decorations|가구 및 장식|Möbel und Dekoration
Торговые товары|Trade goods|무역품|Handelswaren
Материалы|Materials|재료|Materialien
Материалы боссов|Boss materials|보스 재료|Bossmaterialien
Прочее|Other|기타|Sonstiges
Калькулятор изготовления|Crafting calculator|제작 계산기|Herstellungsrechner
Что изготовить|Item to craft|제작할 아이템|Herzustellender Gegenstand
Количество изделий|Item quantity|아이템 수량|Stückzahl
Рассчитать|Calculate|계산|Berechnen
Рассчитать затраты|Calculate cost|비용 계산|Kosten berechnen
Каталог рецептов|Recipe catalog|제작법 목록|Rezeptkatalog
Поиск предмета|Find item|아이템 검색|Gegenstand suchen
Поиск предмета…|Find item…|아이템 검색…|Gegenstand suchen…
Обновить каталог рецептов|Refresh recipe catalog|제작법 업데이트|Rezeptkatalog aktualisieren
Класс персонажа|Character class|캐릭터 직업|Charakterklasse
Класс|Class|직업|Klasse
Выбери класс|Select a class|직업 선택|Klasse auswählen
Уровень|Level|레벨|Stufe
Укажи уровень|Enter level|레벨 입력|Stufe eingeben
Никнейм|Character name|캐릭터 이름|Charaktername
Имя персонажа|Character name|캐릭터 이름|Charaktername
Назначение билда|Build purpose|빌드 목적|Build-Zweck
Активное оружие (с которым сняты характеристики)|Active weapon (used for these stats)|능력치 측정 시 사용한 무기|Aktive Waffe (für diese Werte)
Текущий EXP|Current EXP|현재 경험치|Aktuelle EP
EXP до уровня|EXP for next level|다음 레벨 경험치|EP für nächste Stufe
Необязательно|Optional|선택 사항|Optional
Общие показатели|Overview stats|종합 능력치|Übersichtswerte
Сила атаки|Attack power|공격력|Angriffskraft
Сила защиты|Defense power|방어력|Verteidigungskraft
Здоровье|Health|생명력|Gesundheit
Выносливость|Stamina|지구력|Ausdauer
Базовые физ. характеристики|Base attributes|기본 능력치|Grundattribute
Сила|Strength|힘|Stärke
Ловкость|Agility|민첩|Geschicklichkeit
Телосложение|Constitution|체력|Konstitution
Интеллект|Intelligence|지능|Intelligenz
Умение|Talent|재능|Talent
Талант|Talent|재능|Talent
Распределение очков усиления|Stat point allocation|능력치 포인트 배분|Attributpunkte verteilen
Очки усиления (оставшиеся)|Unspent stat points|남은 능력치 포인트|Verfügbare Attributpunkte
Уточнить общий бюджет очков|Adjust total point budget|총 포인트 조정|Gesamtpunkte anpassen
Если отличается от расчёта по уровню|If different from the level-based total|레벨 기준 총합과 다른 경우|Falls vom Stufenwert abweichend
Автоматически|Automatic|자동|Automatisch
Характеристика|Attribute|능력치|Attribut
Старт|Base|기본|Basis
Вложено|Allocated|투자 포인트|Verteilt
Совет +|Suggested +|추천 +|Vorschlag +
Итого|Total|합계|Gesamt
Изменить|Adjust|조정|Ändern
Анализ и советы|Analysis and recommendations|분석 및 추천|Analyse und Empfehlungen
Сильные стороны|Strengths|강점|Stärken
Слабые стороны и резервы|Weaknesses and opportunities|약점 및 개선점|Schwächen und Potenzial
Что улучшать следующим|Next improvements|다음 개선 사항|Nächste Verbesserungen
Разбор боевых характеристик|Combat stat analysis|전투 능력치 분석|Kampfwertanalyse
Что искать в игре|What to look for in game|게임 내 추천 아이템|Wonach im Spiel suchen
Что мешает в бою?|What is limiting combat?|전투에서 어려운 점은?|Was behindert dich im Kampf?
Нет выраженной проблемы|No specific issue|뚜렷한 문제 없음|Kein besonderes Problem
Быстро погибаю / мало защиты|Die quickly / low defense|빠른 사망 / 낮은 방어력|Sterbe schnell / wenig Schutz
Не хватает урона|Not enough damage|피해량 부족|Zu wenig Schaden
Не хватает выносливости|Not enough stamina|지구력 부족|Zu wenig Ausdauer
Урон и пробивание|Damage and penetration|피해 및 관통|Schaden und Durchdringung
Выживаемость|Survivability|생존력|Überlebensfähigkeit
Устойчивость в бою|Combat endurance|전투 지속력|Ausdauer im Kampf
Подробные характеристики|Detailed stats|상세 능력치|Detaillierte Werte
Атака|Attack|공격|Angriff
Защита|Defense|방어|Verteidigung
Стихия|Element|속성|Element
Физическая атака|Physical attack|물리 공격력|Physischer Angriff
Физическое усиление|Physical amplification|물리 강화|Physische Verstärkung
Шанс крит. физ. атаки|Physical critical chance|물리 치명타 확률|Physische Krit-Chance
Урон крит. физ. атаки|Physical critical damage|물리 치명타 피해|Physischer Krit-Schaden
Пробивание физ. защиты|Physical penetration|물리 방어 관통|Physische Durchdringung
Магическая атака|Magic attack|마법 공격력|Magischer Angriff
Магическое усиление|Magic amplification|마법 강화|Magische Verstärkung
Шанс крит. маг. атаки|Magic critical chance|마법 치명타 확률|Magische Krit-Chance
Урон крит. маг. атаки|Magic critical damage|마법 치명타 피해|Magischer Krit-Schaden
Пробивание маг. защиты|Magic penetration|마법 방어 관통|Magische Durchdringung
Урон обычным монстрам ↑ (%)|Normal monster damage ↑ (%)|일반 몬스터 피해 ↑ (%)|Schaden an normalen Monstern ↑ (%)
Урон именным монстрам ↑ (%)|Named monster damage ↑ (%)|네임드 몬스터 피해 ↑ (%)|Schaden an benannten Monstern ↑ (%)
Физическая защита|Physical defense|물리 방어력|Physische Verteidigung
Магическая защита|Magic defense|마법 방어력|Magische Verteidigung
Сопротивление физ. усилению|Physical amplification resistance|물리 강화 저항|Widerstand gegen physische Verstärkung
Сопротивление маг. усилению|Magic amplification resistance|마법 강화 저항|Widerstand gegen magische Verstärkung
Атака ветра|Wind attack|바람 공격|Windangriff
Атака тумана|Fog attack|안개 공격|Nebelangriff
Атака огня|Fire attack|불 공격|Feuerangriff
Атака волн|Tidal attack|파도 공격|Gezeitenangriff
Атака молнии|Lightning attack|번개 공격|Blitzangriff
Атака стали|Steel attack|강철 공격|Stahlangriff
Защита от ветра|Wind defense|바람 방어|Windverteidigung
Защита от тумана|Fog defense|안개 방어|Nebelverteidigung
Защита от огня|Fire defense|불 방어|Feuerverteidigung
Защита от волн|Tidal defense|파도 방어|Gezeitenverteidigung
Защита от молнии|Lightning defense|번개 방어|Blitzverteidigung
Защита от стали|Steel defense|강철 방어|Stahlverteidigung
Максимальная грузоподъёмность|Maximum carry weight|최대 소지 무게|Maximale Traglast
Эффективность зелий (%)|Potion potency (%)|물약 효율 (%)|Trankwirkung (%)
Скорость передвижения (%)|Movement speed (%)|이동 속도 (%)|Bewegungstempo (%)
Значение|Rating|수치|Wert
Процент, %|Percentage, %|비율, %|Prozent, %
Экипировка и камни|Equipment and stones|장비 및 장착석|Ausrüstung und Steine
Основное оружие|Main weapon|주 무기|Hauptwaffe
Дополнительное оружие|Secondary weapon|보조 무기|Zweitwaffe
Шлем|Helmet|투구|Helm
Перчатки|Gloves|장갑|Handschuhe
Сапоги|Boots|장화|Stiefel
Ожерелье|Necklace|목걸이|Halskette
Кольцо 1|Ring 1|반지 1|Ring 1
Кольцо 2|Ring 2|반지 2|Ring 2
Серьга 1|Earring 1|귀걸이 1|Ohrring 1
Серьга 2|Earring 2|귀걸이 2|Ohrring 2
Браслет 1|Bracelet 1|팔찌 1|Armband 1
Браслет 2|Bracelet 2|팔찌 2|Armband 2
Предмет|Item|아이템|Gegenstand
Название предмета|Item name|아이템 이름|Gegenstandsname
Не выбрана|Not selected|선택 안 함|Nicht ausgewählt
Не указана|Not specified|미입력|Nicht angegeben
Не выбран|Not selected|선택 안 함|Nicht ausgewählt
Не указано|Not specified|미입력|Nicht angegeben
Заточка +|Enhancement +|강화 +|Aufwertung +
Уровень предмета (не уровень персонажа)|Item level (not character level)|아이템 레벨 (캐릭터 레벨 아님)|Gegenstandsstufe (nicht Charakterstufe)
Если известен|If known|알고 있는 경우|Falls bekannt
Встроенный лунастоун|Built-in Lunastone|내장 Lunastone|Integrierter Lunastone
Установленные руны и камни|Equipped runes and stones|장착된 룬 및 장착석|Eingesetzte Runen und Steine
Названия через запятую|Names separated by commas|쉼표로 구분한 이름|Namen durch Kommas trennen
Фактические свойства камней / экипировки|Actual stone / gear bonuses|장착석 / 장비 실제 효과|Tatsächliche Stein- / Ausrüstungsboni
Ветка талантов|Trait tree|특성 트리|Talentbaum
Доступные очки талантов (из игры)|Available trait points (in game)|사용 가능한 특성 포인트|Verfügbare Talentpunkte (im Spiel)
+ Добавить навык|+ Add skill|+ 스킬 추가|+ Fähigkeit hinzufügen
Навык|Skill|스킬|Fähigkeit
Очки|Points|포인트|Punkte
Открыт|Unlocked|해금됨|Freigeschaltet
Активен|Active|활성화|Aktiv
Удалить навык|Remove skill|스킬 삭제|Fähigkeit entfernen
Сохранить текущие для сравнения|Save current stats for comparison|비교용 현재 능력치 저장|Aktuelle Werte zum Vergleich speichern
Сбросить сравнение|Clear comparison|비교 초기화|Vergleich zurücksetzen
Воин|Warrior|전사|Krieger
Следопыт|Ranger|레인저|Waldläufer
Берсерк|Berserker|버서커|Berserker
Маг|Mage|마법사|Magier
Длинный лук|Longbow|장궁|Langbogen
Топор|Hatchet|손도끼|Beil
Топор и щит|Axe and shield|도끼와 방패|Axt und Schild
Длинный меч|Longsword|장검|Langschwert
Большой меч|Greatsword|대검|Großschwert
Гладиус|Gladius|글라디우스|Gladius
Элементальный посох|Elemental staff|원소 지팡이|Elementarstab
Волнорез-меч|Wavesword|파도검|Wellenklinge
Боевой молот|Warhammer|전투 망치|Kriegshammer
Классы персонажей|Character classes|캐릭터 직업|Charakterklassen
Преимущества|Advantages|장점|Vorteile
Недостатки|Disadvantages|단점|Nachteile
Оружие и особенности|Weapons and features|무기 및 특징|Waffen und Merkmale
Стартовые характеристики|Starting attributes|시작 능력치|Startattribute
Рекомендация по прокачке|Progression recommendations|성장 추천|Entwicklungsempfehlungen
Лунные камни и гнёзда|Lunar stones and sockets|달의 장착석 및 소켓|Mondsteine und Sockel
Поиск камня|Find stone|장착석 검색|Stein suchen
Тип записи|Entry type|항목 유형|Eintragstyp
Статус проверки|Verification status|검증 상태|Prüfstatus
Проверено|Verified|검증됨|Geprüft
Требуют проверки|Needs verification|검증 필요|Prüfung erforderlich
Хроники мира|World chronicles|세계 연대기|Weltchroniken
Категория предметов|Item category|아이템 분류|Gegenstandskategorie
Источник получения|Acquisition source|획득처|Bezugsquelle
Где добыть|Where to obtain|획득처|Bezugsquelle
Изготовление|Crafting|제작|Herstellung
Где используется|Used in|사용처|Verwendung
Оригинальное название:|Original name:|원문 이름:|Originalname:
Калькулятор заточки экипировки|Equipment enhancement calculator|장비 강화 계산기|Ausrüstungs-Aufwertungsrechner
Текущий уровень|Current level|현재 레벨|Aktuelle Stufe
Целевой уровень|Target level|목표 레벨|Zielstufe
Качество|Quality|품질|Qualität
Тип экипировки|Equipment type|장비 유형|Ausrüstungstyp
Золото|Gold|골드|Gold
Торговые посты, обмены и расчёт выгоды без карты|Trade posts, exchanges and profit calculator|무역 거점, 교환 및 수익 계산|Handelsposten, Tausch und Gewinnrechner
Откуда|From|출발지|Von
Куда|To|도착지|Nach
Количество товаров|Goods quantity|무역품 수량|Warenmenge
Количество повозок|Number of wagons|수레 수량|Anzahl Wagen
Награда за конкретный груз|Cargo reward|화물 보상|Frachtbelohnung
Обмен материалов между регионами|Interregional material exchange|지역 간 재료 교환|Regionaler Materialtausch
Новости ArcheAge Chronicles|ArcheAge Chronicles news|ArcheAge Chronicles 소식|ArcheAge Chronicles Neuigkeiten
Открыть полный архив Steam|Open full Steam archive|Steam 전체 소식 열기|Vollständiges Steam-Archiv öffnen
Сайт XLGAMES|XLGAMES website|XLGAMES 웹사이트|XLGAMES-Webseite
Версия калькулятора|Calculator version|계산기 버전|Rechnerversion
Проверить обновления приложения|Check for app updates|앱 업데이트 확인|Nach App-Updates suchen
Резервная копия|Backup|백업|Sicherung
Экспорт JSON|Export JSON|JSON 내보내기|JSON exportieren
Импорт JSON|Import JSON|JSON 가져오기|JSON importieren
Фанатский помощник • Неофициальный проект сообщества|Fan companion • Unofficial community project|팬 제작 도우미 • 비공식 커뮤니티 프로젝트|Fan-Helfer • Inoffizielles Community-Projekt
Введи количество прямо в списке или нажми + / −. Сохраняется автоматически и учитывается в крафте.|Enter quantities or use + / −. Saved automatically and included in crafting calculations.|수량을 입력하거나 + / −를 누르세요. 자동 저장되어 제작 계산에 반영됩니다.|Mengen eingeben oder + / − verwenden. Automatisch gespeichert und beim Herstellen berücksichtigt.
Выбери класс и укажи уровень персонажа. Тогда калькулятор рассчитает бюджет очков и предложит распределение для этого класса.|Select your class and enter the character level to calculate the point budget and suggested allocation.|직업과 레벨을 입력하면 포인트 총합과 직업별 추천 배분을 계산합니다.|Klasse und Charakterstufe eingeben, um Gesamtpunkte und Verteilungsvorschlag zu berechnen.
Для персонального анализа обязательно выбери класс и укажи уровень. Серые нули — пустые поля.|Select a class and enter your level for personal analysis. Gray zeros are empty fields.|개인 분석을 위해 직업과 레벨을 입력하세요. 회색 0은 미입력 항목입니다.|Klasse und Stufe für die persönliche Analyse angeben. Graue Nullen sind leere Felder.
Пока недостаточно данных для подтверждённого вывода.|Not enough data for a reliable conclusion yet.|확실한 결론을 내리기 위한 데이터가 부족합니다.|Noch nicht genug Daten für eine verlässliche Aussage.
Заполни характеристики и экипировку, чтобы получить персональный приоритет.|Enter stats and equipment to get personalized priorities.|능력치와 장비를 입력하면 개인별 우선순위를 확인할 수 있습니다.|Attribute und Ausrüstung eingeben, um persönliche Prioritäten zu erhalten.
`;
const dictionaries={en:new Map(),ko:new Map(),de:new Map()};
for(const line of rows.trim().split('\n')){const [key,en,ko,de]=line.split('|');if(key&&en&&ko&&de){dictionaries.en.set(key,en);dictionaries.ko.set(key,ko);dictionaries.de.set(key,de)}}
const key='aac_language';
let locale='ru';
const titles=new Map();
const state=new WeakMap(),attrState=new WeakMap();
const languageNotes={
 ru:'Русский интерфейс. Настройка сохраняется на устройстве.',
 en:'Interface translation in progress. Detailed analysis, some descriptions and game names may remain in Russian or English.',
 ko:'인터페이스 번역 진행 중입니다. 상세 분석, 일부 설명 및 게임 이름은 러시아어 또는 영어로 표시될 수 있습니다.',
 de:'Oberflächenübersetzung in Arbeit. Detailanalysen, einige Beschreibungen und Spielnamen können Russisch oder Englisch bleiben.'
};
try{const saved=localStorage.getItem(key);if(Object.hasOwn(languages,saved))locale=saved}catch(_){}
function tr(raw,lang=locale){
 if(lang==='ru'||typeof raw!=='string')return raw;
 const d=dictionaries[lang];if(!d)return raw;
 const trimmed=raw.trim();
 const patterns=[
  [/^(\d+) в запасах · (\d+) в списке$/,m=>({en:m[1]+" in stock · "+m[2]+" listed",ko:"보유 "+m[1]+" · 목록 "+m[2],de:m[1]+" im Lager · "+m[2]+" in der Liste"})[lang]],
  [/^(\d+) в запасах$/,m=>({en:m[1]+" in stock",ko:"보유 "+m[1],de:m[1]+" im Lager"})[lang]],
  [/^Всего рекомендовано: (\d+) \/ (\d+)$/,m=>({en:"Suggested total: ",ko:"추천 합계: ",de:"Empfohlene Gesamtpunkte: "})[lang]+m[1]+" / "+m[2]],
  [/^(.+) · (\d+) ур. · (\d+) очков$/,m=>(d.get(m[1])||m[1])+({en:" · level ",ko:" · 레벨 ",de:" · Stufe "})[lang]+m[2]+({en:" · "+m[3]+" points",ko:" · "+m[3]+" 포인트",de:" · "+m[3]+" Punkte"})[lang]],
  [/^Введено боевых показателей: (\d+) из (\d+). Незаданные поля не участвуют.$/,m=>({en:"Combat stats entered: "+m[1]+" of "+m[2]+". Empty fields are ignored.",ko:"전투 능력치 "+m[1]+"/"+m[2]+" 입력됨. 미입력 항목은 제외됩니다.",de:"Kampfwerte eingegeben: "+m[1]+" von "+m[2]+". Leere Felder bleiben unberücksichtigt."})[lang]]
 ];
 for(const [re,fn] of patterns){const m=trimmed.match(re);if(m)return raw.replace(trimmed,fn(m))}
 const exact=d.get(trimmed)??titles.get(trimmed);
 if(exact!==undefined)return raw.replace(trimmed,exact);
 // Composed labels retain their separators, dates and numbers. No changes to data values.
 const parts=trimmed.split(' · ');
 if(parts.length>1){
  const converted=parts.map(x=>d.get(x)??titles.get(x)??x).join(' · ');
  if(converted!==trimmed)return raw.replace(trimmed,converted);
 }
 return raw;
}
function translateText(node){
 const parent=node.parentElement;if(!parent||parent.closest('script,style,datalist,[data-i18n-ignore]'))return;
 const prev=state.get(node),raw=prev&&node.nodeValue===prev.rendered?prev.raw:node.nodeValue;
 const val=tr(raw);
 state.set(node,{raw,rendered:val});
 if(node.nodeValue!==val)node.nodeValue=val;
}
function translateAttrs(el){
 if(el.closest('script,style,datalist,[data-i18n-ignore]'))return;
 // Translating an implicit option label must never alter its semantic value.
 if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',el.value);
 for(const name of ['placeholder','aria-label','title']){
  if(!el.hasAttribute(name))continue;
  const old=el.getAttribute(name),m=attrState.get(el)||{},p=m[name],raw=p&&p.rendered===old?p.raw:old,val=tr(raw);
  m[name]={raw,rendered:val};attrState.set(el,m);
  if(old!==val)el.setAttribute(name,val);
 }
}
function walk(root){
 if(!root)return;if(root.nodeType===3){translateText(root);return}
 if(root.nodeType!==1)return;
 translateAttrs(root);
 for(const el of root.querySelectorAll('option,[placeholder],[aria-label],[title]'))translateAttrs(el);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode())translateText(walker.currentNode);
}
function refresh(){document.documentElement.lang=locale;const sel=document.getElementById('appLanguage');if(sel)sel.value=locale;const note=document.getElementById('languageStatus');if(note)note.textContent=languageNotes[locale];walk(document.body);}
function setLocale(lang){if(!Object.hasOwn(languages,lang))return false;locale=lang;try{localStorage.setItem(key,lang)}catch(_){}refresh();window.dispatchEvent(new CustomEvent('aac-language-changed',{detail:{lang}}));return true}
function setCatalog(items=[],recipes=[]){titles.clear();for(const x of [...items,...recipes])if(x.name&&x.originalName&&x.name!==x.originalName)titles.set(x.name,x.originalName);if(document.body)refresh()}
window.AAC_I18N={get locale(){return locale},tr,setLocale,setCatalog,refresh,labels:languages};
function start(){
 const select=document.getElementById('appLanguage');if(select)select.addEventListener('change',()=>setLocale(select.value));
 refresh();
 const obs=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')translateText(r.target);else if(r.type==='attributes')translateAttrs(r.target);else for(const node of r.addedNodes)walk(node)}});
 obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
