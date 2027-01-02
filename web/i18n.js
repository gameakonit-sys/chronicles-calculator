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
Выберите язык|Choose language|언어 선택|Sprache wählen
Выберите игровой сервер|Choose your game server|게임 서버 선택|Spielserver auswählen
Выберите сервер|Select a server|서버 선택|Server auswählen
Мы покажем рейды по времени вашего сервера и устройства. Настройки можно изменить позже в боковом меню.|Raid times will match your server and device. You can change these settings later in the side menu.|서버와 기기의 시간에 맞춰 레이드 시간을 표시합니다. 나중에 사이드 메뉴에서 설정을 변경할 수 있습니다.|Schlachtzugzeiten werden für deinen Server und dein Gerät angezeigt. Du kannst diese Einstellungen später im Seitenmenü ändern.
Назад|Back|뒤로|Zurück
Открыть приложение|Open app|앱 열기|App öffnen
Не удалось сохранить настройки. Проверьте доступность хранилища и попробуйте снова.|Settings could not be saved. Check storage access and try again.|설정을 저장하지 못했습니다. 저장소 접근을 확인하고 다시 시도하세요.|Einstellungen konnten nicht gespeichert werden. Prüfe den Speicherzugriff und versuche es erneut.
Время устройства|Device time|기기 시간|Gerätezeit
Часовой пояс устройства|Device time zone|기기 시간대|Gerätezeitzone
На устройстве|On device|기기 시간|Auf dem Gerät
Начнётся через|Starts in|시작까지|Beginnt in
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
Выбери класс и укажи уровень персонажа. Тогда калькулятор рассчитает бюджет очков и предложит распределение для этого класса.|Select your class and enter your level to calculate your point budget and suggested allocation.|직업과 레벨을 선택하면 포인트 총량과 직업별 추천 배분을 계산합니다.|Wähle deine Klasse und Stufe, um das Punktebudget und die empfohlene Verteilung zu berechnen.
Для персонального анализа обязательно выбери класс и укажи уровень. Серые нули — пустые поля.|Select a class and enter your level for personal analysis. Gray zeros represent empty fields.|개인 분석을 위해 직업과 레벨을 입력하세요. 회색 0은 미입력 항목입니다.|Wähle Klasse und Stufe für die persönliche Analyse. Graue Nullen stehen für leere Felder.
Пока недостаточно данных для подтверждённого вывода.|Not enough data for a reliable conclusion yet.|신뢰할 수 있는 결론을 내리기에는 데이터가 부족합니다.|Noch nicht genügend Daten für einen verlässlichen Schluss.
Заполни характеристики и экипировку, чтобы получить персональный приоритет.|Enter stats and equipment for personalized priorities.|개인별 우선순위를 확인하려면 능력치와 장비를 입력하세요.|Gib Werte und Ausrüstung für persönliche Prioritäten ein.
Все классы|All classes|모든 직업|Alle Klassen
Что ищем?|What are you looking for?|무엇을 찾으시나요?|Was suchst du?
Выбери предмет для изготовления|Select an item to craft|제작할 아이템 선택|Gegenstand zum Herstellen auswählen
Желаемый уровень|Target level|목표 레벨|Zielstufe
Сохрани склад и личные данные в файл для переноса или восстановления.|Save inventory and personal data to a file for transfer or restoration.|창고 및 개인 데이터를 파일로 저장해 이전하거나 복원하세요.|Lager und persönliche Daten in einer Datei sichern und übertragen oder wiederherstellen.
Добавь рецепты во вкладке «Рецепты». Калькулятор разложит изготовление на составляющие, учтёт склад и покажет, чего не хватает.|Add recipes in the Recipes tab. The calculator breaks down crafting, includes inventory and shows missing materials.|제작법 탭에서 제작법을 추가하세요. 계산기가 재료와 창고 수량을 계산하고 부족한 재료를 표시합니다.|Rezepte im Bereich „Rezepte“ hinzufügen. Der Rechner ermittelt Materialien, berücksichtigt das Lager und zeigt Fehlmengen.
Оружие улучшается до +15, броня — до +10. При неудаче уровень сохраняется, материалы и золото расходуются. Разрушение: 0% по опубликованным данным. Аксессуары, рюкзаки, планеры и инструменты не заточиваются.|Weapons can be enhanced to +15 and armor to +10. Failure consumes materials and gold but preserves the level. Destruction: 0% according to published data. Accessories, bags, gliders and tools cannot be enhanced.|무기는 +15, 방어구는 +10까지 강화할 수 있습니다. 실패 시 강화 단계는 유지되지만 재료와 골드는 소모됩니다. 공개 자료상 파괴 확률은 0%입니다. 장신구, 가방, 활공기, 도구는 강화할 수 없습니다.|Waffen bis +15, Rüstung bis +10. Bei Fehlschlag bleibt die Stufe erhalten; Material und Gold werden verbraucht. Zerstörung: laut veröffentlichten Daten 0 %. Accessoires, Taschen, Gleiter und Werkzeuge sind nicht aufwertbar.
Время рейдов привязано к часовому поясу выбранного игрового сервера. Часовой пояс устройства определяется автоматически. Пересчёт учитывает даты и переходы на летнее/зимнее время. Два ежедневных окна. Расписание сверено с изменениями 17.12.2026.|Raid times use the selected game server time zone. Your device time zone is detected automatically. Dates and daylight saving changes are taken into account. Two daily windows. Schedule checked against the 17 Dec 2026 update.|레이드 시간은 선택한 게임 서버의 시간대를 기준으로 합니다. 기기 시간대는 자동으로 감지되며 날짜와 서머타임을 반영합니다. 매일 두 번 진행됩니다. 2026년 12월 17일 업데이트 기준 일정입니다.|Schlachtzugzeiten richten sich nach der Zeitzone des gewählten Spielservers. Die Zeitzone deines Geräts wird automatisch erkannt. Datum und Sommerzeit werden berücksichtigt. Zwei tägliche Zeitfenster. Stand: 17.12.2026.

Официальные новости ↗|Official news ↗|공식 소식 ↗|Offizielle Neuigkeiten ↗
Обновления Android проверяются при запуске. Скачать новую версию можно на странице релиза в браузере. Калькулятор не устанавливает APK самостоятельно.|Android checks for updates at launch. Download new versions from the release page in a browser. The calculator does not install APK files itself.|Android 앱은 시작 시 업데이트를 확인합니다. 브라우저의 릴리스 페이지에서 새 버전을 다운로드할 수 있습니다. 앱이 APK를 직접 설치하지는 않습니다.|Android prüft beim Start auf Updates. Neue Versionen stehen im Browser auf der Release-Seite bereit. Der Rechner installiert keine APK-Dateien selbst.
Сводка игровых изменений и новых возможностей|Summary of game changes and new features|게임 변경 및 신규 기능 요약|Übersicht der Spieländerungen und neuen Funktionen
АКТУАЛЬНО|CURRENT|최신|AKTUELL
Официальные новости Steam ↗|Official Steam news ↗|Steam 공식 소식 ↗|Offizielle Steam-Neuigkeiten ↗
Раскрой запись, чтобы увидеть рецепт и требуемые материалы.|Expand an entry to see its recipe and required materials.|항목을 펼쳐 제작법과 필요한 재료를 확인하세요.|Eintrag aufklappen, um Rezept und benötigte Materialien zu sehen.
Полная база игровых рецептов|Game recipe database|게임 제작법 데이터베이스|Spielrezept-Datenbank
Проверяем и загружаем каталог рецептов…|Checking and loading recipe catalog…|제작법 목록 확인 및 불러오는 중…|Rezeptkatalog wird geprüft und geladen…
Введи реальные числа из игры|Enter actual game values|게임의 실제 수치를 입력하세요|Tatsächliche Spielwerte eingeben
Серый 0 — поле ещё не заполнено. Впиши реальные числа из игры, включая настоящие нули. Анализ не считает незаполненные поля слабостью. Указывай значения при одинаковом оружии и условиях.|A gray 0 is an empty field. Enter actual game values, including real zeros. Empty fields do not count as weaknesses. Use the same weapon and conditions.|회색 0은 미입력 항목입니다. 실제 0을 포함해 게임 수치를 입력하세요. 미입력 항목을 약점으로 간주하지 않습니다. 동일한 무기와 조건에서 측정하세요.|Eine graue 0 ist ein leeres Feld. Tatsächliche Spielwerte einschließlich echter Nullen eingeben. Leere Felder gelten nicht als Schwäche. Dieselbe Waffe und Bedingungen verwenden.
Перепиши итоговые числа из окна игры, без вычитания стартовых характеристик. Серый 0 — не введено.|Enter the final values shown in game without subtracting base stats. A gray 0 means not entered.|기본 능력치를 빼지 말고 게임 화면의 최종 수치를 입력하세요. 회색 0은 미입력입니다.|Endwerte aus dem Spiel übernehmen, ohne Grundwerte abzuziehen. Graue 0 bedeutet nicht eingegeben.
Выбирай из каталога или вписывай названия из игры. Введи реальные свойства камней и уровень заточки. Неизвестные значения не считаются нулями.|Choose from the catalog or enter names from the game. Enter actual stone bonuses and enhancement levels. Unknown values are not treated as zeros.|목록에서 선택하거나 게임의 이름을 입력하세요. 실제 장착석 효과와 강화 단계를 입력하세요. 알 수 없는 값은 0으로 처리하지 않습니다.|Aus dem Katalog auswählen oder Spielnamen eingeben. Tatsächliche Steinboni und Aufwertungsstufe eintragen. Unbekannte Werte gelten nicht als null.
Ручной список: точные связи и требования дерева пока не подтверждены. Состояния хранятся отдельно для класса и оружия.|Manual list: exact tree connections and requirements are not yet verified. States are saved separately for each class and weapon.|수동 목록: 특성 트리의 정확한 연결 및 조건은 아직 확인되지 않았습니다. 직업과 무기별로 상태가 저장됩니다.|Manuelle Liste: Genaue Verbindungen und Voraussetzungen im Baum sind noch nicht bestätigt. Zustände werden pro Klasse und Waffe gespeichert.
Для уровня выше 40 введи фактическое количество доступных очков: формула подтверждена только до 40 уровня.|Above level 40, enter the actual point budget; the formula is verified only through level 40.|40레벨 초과 시 실제 포인트 총량을 입력하세요. 공식은 40레벨까지만 확인되었습니다.|Über Stufe 40 bitte das tatsächliche Punktebudget eingeben; die Formel ist nur bis Stufe 40 bestätigt.
3 очка за каждый уровень после первого.|3 points for each level after the first.|첫 레벨 이후 레벨당 3포인트.|3 Punkte für jede Stufe nach der ersten.
Используется введённый бюджет.|Using the entered point budget.|입력한 총 포인트를 사용합니다.|Das eingegebene Punktebudget wird verwendet.
Твоя доля умения сохранена.|Your existing Talent allocation is preserved.|기존 재능 포인트 배분을 유지합니다.|Deine bisherige Talentverteilung bleibt erhalten.
Умение взято из пропорции справочного билда; уточни по своей экипировке.|Talent follows the reference build ratio; adjust for your equipment.|재능은 참고 빌드 비율을 따릅니다. 장비에 맞게 조정하세요.|Talent folgt der Referenzverteilung; an die eigene Ausrüstung anpassen.
Сверь введённые характеристики и остаток очков с игровым бюджетом, прежде чем перераспределять.|Check your entered attributes and remaining points against the in-game budget before reallocating.|재분배 전에 입력한 능력치와 남은 포인트를 게임 내 총량과 비교하세요.|Prüfe die eingegebenen Werte und Restpunkte vor der Neuverteilung anhand des Spielbudgets.
Это масштабированный справочный билд класса с поправкой на выбранную боевую проблему, а не гарантированный максимум урона/HP.|This reference build is scaled to your class and combat concern; it does not guarantee maximum damage or HP.|직업과 전투 문제에 맞춘 참고 빌드이며 최대 피해량이나 HP를 보장하지 않습니다.|Dieser Referenzbuild ist an Klasse und Kampfproblem angepasst; er garantiert kein maximales Schadens- oder HP-Niveau.
Пример билда ↗|Reference build ↗|참고 빌드 ↗|Referenzbuild ↗
Приоритет: здоровье и защита. Проверь телосложение, отдельно физическую и магическую защиту; ищи броню и совместимые камни с HP/защитой, прежде чем увеличивать урон.|Priority: health and defense. Check constitution and each defense type; look for armor and compatible HP or defense stones before increasing damage.|우선순위: 체력과 방어력. 체질과 물리/마법 방어력을 각각 확인하고 공격력을 올리기 전에 HP 또는 방어력 장비와 호환 장착석을 찾으세요.|Priorität: Gesundheit und Verteidigung. Prüfe Konstitution und beide Verteidigungsarten; suche Rüstung und passende HP- oder Verteidigungssteine, bevor du den Schaden erhöhst.
В боях не хватает выживаемости (по твоему наблюдению).|You reported insufficient survivability in combat.|전투 중 생존력이 부족하다고 선택했습니다.|Du hast unzureichende Überlebensfähigkeit im Kampf angegeben.
Зафиксировано снижение здоровья или общей защиты.|A reduction in health or overall defense was recorded.|체력 또는 종합 방어력 감소가 확인되었습니다.|Ein Rückgang von Gesundheit oder Gesamtverteidigung wurde erfasst.
Действие:|Action:|조치:|Maßnahme:
Не введено|Not entered|미입력|Nicht eingegeben
не введено|not entered|미입력|nicht eingegeben
Укажи название и корректное количество.|Enter a name and a valid quantity.|이름과 올바른 수량을 입력하세요.|Namen und gültige Menge eingeben.
Каталог загружается…|Loading catalog…|목록을 불러오는 중…|Katalog wird geladen…
Запасов пока нет. Открой «Все материалы», чтобы добавить ресурсы.|No inventory yet. Open All materials to add resources.|아직 보유 재료가 없습니다. 모든 재료에서 추가하세요.|Noch kein Lagerbestand. Unter „Alle Materialien“ Ressourcen hinzufügen.
Ничего не найдено. Проверь название или категорию.|No results. Check the name or category.|검색 결과가 없습니다. 이름이나 분류를 확인하세요.|Keine Ergebnisse. Name oder Kategorie prüfen.
Ничего не найдено.|No results.|검색 결과 없음.|Keine Ergebnisse.
Все предметы|All items|모든 아이템|Alle Gegenstände
Есть источник или рецепт|Source or recipe available|획득처 또는 제작법 있음|Quelle oder Rezept vorhanden
Справочник предметов и материалов ArcheAge Chronicles. Ищи по русскому или английскому названию и отбирай предметы по категории.|ArcheAge Chronicles item and material guide. Search by an item name and filter by category.|ArcheAge Chronicles 아이템 및 재료 도감입니다. 이름으로 검색하고 분류별로 필터링하세요.|Gegenstands- und Materialübersicht für ArcheAge Chronicles. Nach Namen suchen und nach Kategorie filtern.
Загружаем предметы из каталога…|Loading catalog items…|목록의 아이템을 불러오는 중…|Gegenstände werden geladen…
Справочник загружается…|Loading guide…|도감을 불러오는 중…|Übersicht wird geladen…
О полноте справочника|About catalog coverage|도감 범위 안내|Zur Vollständigkeit
Справочник обновляется партиями. Если карточка отмечена как требующая проверки, точное место добычи или рецепт ещё не сверены. Неизвестные данные не заменяются догадками.|The guide is updated in batches. A card marked for verification means the exact source or recipe has not been checked. Missing data is not guessed.|도감은 단계적으로 업데이트됩니다. 확인 필요 표시가 있는 항목은 정확한 획득처나 제작법이 아직 검증되지 않았습니다. 미확인 데이터는 추측하지 않습니다.|Die Übersicht wird schrittweise aktualisiert. Bei „Prüfung erforderlich“ sind Fundort oder Rezept noch nicht abgeglichen. Fehlende Daten werden nicht geraten.
Открыть внешний справочник предметов ↗|Open external item database ↗|외부 아이템 데이터베이스 열기 ↗|Externe Gegenstandsdatenbank öffnen ↗
Аксессуар|Accessory|장신구|Accessoire
Форма Lunagem|Lunagem shape|Lunagem 모양|Lunagem-Form
Тип экипировки Lunastone|Lunastone equipment type|Lunastone 장비 유형|Lunastone-Ausrüstungstyp
Круглая|Circular|원형|Rund
Квадратная|Square|사각형|Quadratisch
Треугольная|Triangular|삼각형|Dreieckig
Нужна сверка|Needs verification|검증 필요|Prüfung erforderlich
Только метаданные|Metadata only|메타데이터만|Nur Metadaten
Загружаем справочник камней…|Loading stone database…|장착석 도감을 불러오는 중…|Steindatenbank wird geladen…
Как учитываются встроенные камни|How built-in stones are counted|내장 장착석 계산 방식|Anrechnung integrierter Steine
Официальные публикации XLGAMES · автоматический архив|Official XLGAMES announcements · automatic archive|XLGAMES 공식 공지 · 자동 아카이브|Offizielle XLGAMES-Mitteilungen · automatisches Archiv
Загружаем архив официальных объявлений…|Loading official announcement archive…|공식 공지 아카이브를 불러오는 중…|Offizielles Mitteilungsarchiv wird geladen…
Новости загружаются…|Loading news…|소식을 불러오는 중…|Neuigkeiten werden geladen…
Проверяем архив официальных объявлений…|Checking official announcement archive…|공식 공지 아카이브 확인 중…|Offizielles Mitteilungsarchiv wird geprüft…
Загружаем публикации…|Loading announcements…|공지를 불러오는 중…|Mitteilungen werden geladen…
Дата неизвестна|Unknown date|날짜 미확인|Datum unbekannt
В архиве пока нет публикаций.|No announcements in the archive yet.|아직 아카이브에 공지가 없습니다.|Noch keine Mitteilungen im Archiv.
По этому запросу новости не найдены.|No news matches this search.|해당 검색어와 일치하는 소식이 없습니다.|Keine passenden Neuigkeiten gefunden.
Не удалось загрузить архив. Проверь подключение к интернету и попробуй ещё раз.|Could not load archive. Check your internet connection and try again.|아카이브를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요.|Archiv konnte nicht geladen werden. Internetverbindung prüfen und erneut versuchen.
Архив временно недоступен.|Archive temporarily unavailable.|아카이브를 일시적으로 사용할 수 없습니다.|Archiv vorübergehend nicht verfügbar.
Новости временно недоступны.|News temporarily unavailable.|소식을 일시적으로 사용할 수 없습니다.|Neuigkeiten vorübergehend nicht verfügbar.
Повторить загрузку|Retry loading|다시 불러오기|Erneut laden
Показываются заголовки, даты и ссылки на оригиналы. Тексты и изображения разработчиков не копируются в калькулятор.|Shows headlines, dates and links to the original announcements. Developer texts and images are not copied into the calculator.|제목, 날짜, 원문 링크를 표시합니다. 개발사의 본문과 이미지는 계산기에 복사하지 않습니다.|Zeigt Überschriften, Daten und Links zu Originalmeldungen. Texte und Bilder der Entwickler werden nicht in den Rechner kopiert.
Авторы, источники и лицензии|Credits, sources and licenses|제작자, 출처 및 라이선스|Mitwirkende, Quellen und Lizenzen
Выбери класс, чтобы посмотреть его стиль боя, сильные и слабые стороны, доступное оружие и рекомендации по характеристикам.|Select a class to view combat style, strengths and weaknesses, available weapons and recommended stats.|직업을 선택해 전투 스타일, 장단점, 사용 가능 무기 및 추천 능력치를 확인하세요.|Klasse auswählen, um Kampfstil, Stärken, Schwächen, verfügbare Waffen und Attributempfehlungen zu sehen.
Загружаем справочник классов…|Loading class guide…|직업 도감을 불러오는 중…|Klassenübersicht wird geladen…
Выбери класс выше.|Select a class above.|위에서 직업을 선택하세요.|Oben eine Klasse auswählen.
Что дают основные характеристики|What base attributes do|기본 능력치 효과|Wirkung der Grundattribute
Повышает физическую атаку.|Increases physical attack.|물리 공격력을 높입니다.|Erhöht den physischen Angriff.
Повышает шанс критического удара и физическую атаку.|Increases critical chance and physical attack.|치명타 확률과 물리 공격력을 높입니다.|Erhöht Krit-Chance und physischen Angriff.
Повышает магическую атаку.|Increases magic attack.|마법 공격력을 높입니다.|Erhöht den magischen Angriff.
Увеличивает здоровье и сопротивление критическим ударам.|Increases health and critical hit resistance.|생명력과 치명타 저항을 높입니다.|Erhöht Gesundheit und Widerstand gegen kritische Treffer.
Повышает запас выносливости и защиту.|Increases stamina and defense.|지구력과 방어력을 높입니다.|Erhöht Ausdauer und Verteidigung.
Выбери торговую точку.|Select a trade post.|무역 거점을 선택하세요.|Handelsposten auswählen.
Лучшие маршруты, если нужна выплата золотом|Best routes for gold rewards|골드 보상에 유리한 경로|Beste Routen für Goldbelohnungen
Себестоимость ингредиентов на 1 товар|Ingredient cost per trade good|무역품 1개당 재료 원가|Materialkosten je Handelsgut
Какой груз везём|Select cargo|운송할 화물 선택|Fracht auswählen
Куда доставляем|Destination|배송 목적지|Zielort
Количество грузов|Cargo quantity|화물 수량|Frachtmenge
Откуда везём|Departure|출발지|Abfahrt
Куда везём|Destination|목적지|Zielort
Материал на стартовом посту|Material at origin post|출발 거점 재료|Material am Startposten
Камень|Stone|돌|Stein
Как работает торговля|How trade works|무역 방식|So funktioniert Handel
Количество торговых товаров|Number of trade goods|무역품 수량|Anzahl Handelsgüter
Полная база маршрутов ↗|Full route database ↗|전체 경로 데이터베이스 ↗|Vollständige Routendatenbank ↗
Гайд по торговле ↗|Trade guide ↗|무역 가이드 ↗|Handelsleitfaden ↗
кг|kg|kg|kg
г|g|g|g
л|L|L|l
мл|mL|mL|ml
МСК|MSK|모스크바 시간|Moskauer Zeit
сервер|server|서버|Server
Сервер|Server|서버|Server
Телефон|Device|기기|Gerät
На телефоне|On device|기기 시간|Auf dem Gerät
Сейчас у сервера|Server time now|현재 서버 시간|Aktuelle Serverzeit
расписание от 17.12.2026|schedule dated 17 Dec 2026|2026-12-17 일정|Zeitplan vom 17.12.2026
Подтверждённое|Verified|검증됨|Bestätigt
Начало цикла|Window start|시작 시간|Beginn des Zeitfensters
В строках — ближайшие даты каждого рейда.|Rows show the next dates for each raid.|각 행은 다음 레이드 날짜를 표시합니다.|Die Zeilen zeigen die nächsten Termine jedes Schlachtzugs.
Железная руда|Iron Ore|철광석|Eisenerz
Кристаллическая руда|Crystalline Ore|수정 광석|Kristallerz
Клык волка|Wolf Fang|늑대 송곳니|Wolfszahn
Волчий клык|Wolf Fang|늑대 송곳니|Wolfszahn
Пшеница|Wheat|밀|Weizen
Морковь|Carrot|당근|Karotte
Картофель|Potato|감자|Kartoffel
Батат|Sweet Potato|고구마|Süßkartoffel
Арбуз|Watermelon|수박|Wassermelone
Мясо|Meat|고기|Fleisch
Крахмал|Starch|전분|Stärke
Серверное время|Server time|서버 시간|Serverzeit
Расписание|Schedule|일정|Zeitplan
Уменьшить|Decrease|감소|Verringern
Увеличить|Increase|증가|Erhöhen
Источник или рецепт есть|Source or recipe available|획득처 또는 제작법 있음|Quelle oder Rezept vorhanden
Источник уточняется|Source pending verification|획득처 확인 중|Quelle wird geprüft
Без категории|Uncategorized|미분류|Ohne Kategorie
Ничего не найдено. Измени запрос или категорию.|No results. Change the search or category.|검색 결과가 없습니다. 검색어나 분류를 바꿔 주세요.|Keine Ergebnisse. Suche oder Kategorie ändern.
Требуемые материалы|Required materials|필요 재료|Benötigte Materialien
Состав не указан|Ingredients not specified|재료 미확인|Zutaten nicht angegeben
По этому фильтру рецептов нет.|No recipes match this filter.|조건에 맞는 제작법이 없습니다.|Keine passenden Rezepte.
Активное оружие|Active weapon|활성 무기|Aktive Waffe
Распределено|Allocated|배분|Verteilt
Осталось|Remaining|남음|Verbleibend
Превышение|Over budget|초과|Überschritten
Опыт|Experience|경험치|Erfahrung
Для сравнения сохрани исходные характеристики и введи новые.|Save your starting stats and enter new ones to compare.|비교하려면 기본 기록을 저장한 후 새 수치를 입력하세요.|Speichere die Ausgangswerte und gib zum Vergleich neue Werte ein.
Заполни все шесть итоговых характеристик. Числа ниже стартовых для класса требуют сверки.|Enter all six final attributes. Values below the class starting stats need checking.|최종 능력치 여섯 가지를 모두 입력하세요. 직업 기본값보다 낮은 수치는 확인이 필요합니다.|Gib alle sechs endgültigen Attribute ein. Werte unter den Klassenstartwerten müssen geprüft werden.
По заполненным данным явный резерв не выявлен. Это не означает, что билд идеален.|The entered data reveals no obvious improvement area. This does not mean the build is optimal.|입력 데이터에서 뚜렷한 개선점이 발견되지 않았습니다. 최적의 빌드라는 뜻은 아닙니다.|Die eingegebenen Werte zeigen keinen eindeutigen Verbesserungsbedarf. Das bedeutet nicht, dass der Build optimal ist.
Точных норм общего показателя атаки, защиты, HP и выносливости по уровню нет в проверенной базе. Анализ использует введённые данные, сравнение снимков, относительные резервы экипировки и справочную пропорцию очков; не вычисляет скрытые игровые формулы.|Verified level-specific benchmarks for overall attack, defense, HP and stamina are unavailable. Analysis uses your data, snapshot comparisons, relative gear improvements and a reference point allocation; it does not calculate hidden game formulas.|레벨별 종합 공격력, 방어력, HP, 지구력의 검증된 기준이 없습니다. 입력 데이터, 기록 비교, 장비의 상대적 개선점, 참고 포인트 배분을 사용하며 숨겨진 게임 공식을 계산하지 않습니다.|Verifizierte stufenspezifische Richtwerte für Gesamtangriff, Verteidigung, HP und Ausdauer fehlen. Die Analyse nutzt deine Daten, Vergleichsstände, relative Ausrüstungsverbesserungen und Referenzpunkteverteilung; sie berechnet keine verborgenen Spielformeln.
Эффективность зелий|Potion potency|물약 효율|Trankwirkung
Скорость передвижения|Movement speed|이동 속도|Bewegungstempo
Урон обычным монстрам ↑|Normal monster damage ↑|일반 몬스터 피해 ↑|Schaden an normalen Monstern ↑
Урон именным монстрам ↑|Named monster damage ↑|네임드 몬스터 피해 ↑|Schaden an benannten Monstern ↑
не проверена|unverified|미검증|ungeprüft
Класс не подтверждён|Class not verified|직업 미확인|Klasse nicht bestätigt
Класс не указан; смотри тип брони|Class unspecified; check armor type|직업 미지정, 방어구 유형 확인|Klasse nicht angegeben; Rüstungstyp prüfen
Класс не указан в базе|Class not listed in database|데이터베이스에 직업 없음|Klasse nicht in Datenbank angegeben
Для дома|For housing|주거용|Für Wohnhaus
Данные импортированы|Data imported|데이터 가져오기 완료|Daten importiert
При неполных или нестандартных значениях оценка крита невозможна.|Critical hits cannot be evaluated with incomplete or unusual values.|불완전하거나 비정상적인 값으로는 치명타를 평가할 수 없습니다.|Bei unvollständigen oder ungewöhnlichen Werten ist eine Krit-Bewertung nicht möglich.
На одном боссе/тренировочной цели сравни фактический урон одинакового навыка до и после замены одного камня. Если цель защищена — проверь профильное пробивание; если не хватает базового урона — атаку и усиление. Не сравнивай разные типы атаки как взаимозаменяемые.|Test the same skill on the same boss or training target before and after changing one stone. Check relevant penetration against armored targets, or attack and enhancement if base damage is low. Attack types are not interchangeable.|같은 보스나 훈련 대상에게 같은 스킬을 사용해 장착석 하나를 교체하기 전후의 피해를 비교하세요. 방어력이 높은 대상은 관통을, 기본 피해가 낮으면 공격력과 증폭을 확인하세요. 공격 유형은 서로 대체할 수 없습니다.|Teste dieselbe Fähigkeit am selben Boss oder Übungsziel vor und nach dem Austausch eines Steins. Prüfe bei hoher Zielverteidigung die passende Durchdringung, bei niedrigem Grundschaden Angriff und Verstärkung. Angriffsarten sind nicht austauschbar.
Для оценки баланса заполни обе защиты.|Enter both defenses to assess their balance.|방어 균형을 평가하려면 두 방어력을 모두 입력하세요.|Gib beide Verteidigungswerte ein, um ihre Balance zu beurteilen.
Проверь, от чего погибаешь: обычный удар, стихия, контроль или механика босса. Сравни HP и защиту после изменения одного предмета.|Identify what defeats you: basic hits, elements, crowd control or boss mechanics. Compare HP and defenses after changing one item.|일반 공격, 원소 공격, 군중 제어 또는 보스 패턴 중 사망 원인을 확인하세요. 장비 하나를 교체한 후 HP와 방어력을 비교하세요.|Bestimme die Todesursache: normale Treffer, Elemente, Kontrolle oder Bossmechanik. Vergleiche HP und Verteidigung nach Änderung eines Gegenstands.
Отмечена нехватка выносливости в бою.|You reported running out of stamina in combat.|전투 중 지구력 부족을 선택했습니다.|Du hast Ausdauermangel im Kampf angegeben.
Запас выносливости и эффективность зелий сами по себе не доказывают, что ресурс не заканчивается.|Stamina capacity and potion efficiency alone cannot show whether you run out of resources.|지구력 최대치와 물약 효율만으로는 자원이 부족한지 알 수 없습니다.|Ausdauervorrat und Trankeffizienz allein zeigen nicht, ob dir die Ressource ausgeht.
Проверь цикл навыков и уклонений. Если ресурс исчерпывается, оцени выносливость и восстановление SP; если погибаешь при полном SP — ищи проблему в защите или механике.|Review your skill and dodge cycle. If you run out, check stamina and SP regeneration; if you die with full SP, investigate defenses or mechanics.|스킬과 회피 순환을 점검하세요. 자원이 고갈되면 지구력과 SP 회복을, SP가 충분한데 사망하면 방어력이나 패턴을 확인하세요.|Prüfe den Ablauf von Fähigkeiten und Ausweichen. Bei Ressourcenmangel Ausdauer und SP-Regeneration prüfen; bei Tod mit vollen SP Verteidigung oder Mechanik untersuchen.
Эти бонусы зависят от категории противника; не все боссы относятся к одной категории.|These bonuses depend on enemy category; not all bosses belong to the same category.|이 보너스는 적 유형에 따라 적용되며 모든 보스가 같은 유형은 아닙니다.|Diese Boni hängen von der Gegnerkategorie ab; nicht alle Bosse gehören derselben Kategorie an.
Для рейдов сначала проверь категорию босса. Ищи соответствующий эффект на экипировке и сравни реальное время убийства; не жертвуй выживаемостью ради надбавки.|Check the boss category first. Look for matching gear effects and compare actual kill times; do not sacrifice survivability just for a bonus.|레이드에서는 먼저 보스 유형을 확인하세요. 해당 장비 효과와 실제 처치 시간을 비교하고 보너스 때문에 생존력을 희생하지 마세요.|Prüfe zuerst die Bosskategorie. Suche passende Ausrüstungseffekte und vergleiche echte Tötungszeiten; opfere nicht die Überlebensfähigkeit für einen Bonus.
Введённые стихийные атаки равны нулю.|Entered elemental attacks are zero.|입력된 원소 공격력은 0입니다.|Die eingegebenen Elementarangriffe sind null.
Смотри описания навыков активного оружия и стихию опасного противника; не покупай камень лишь из-за высокого числа стихии.|Check active weapon skill descriptions and the dangerous enemy's element; do not buy a stone just for a high elemental value.|현재 무기의 스킬 설명과 위험한 적의 원소를 확인하세요. 원소 수치가 높다는 이유만으로 장착석을 구매하지 마세요.|Prüfe die Fähigkeiten der aktiven Waffe und das Element gefährlicher Gegner; kaufe keinen Stein nur wegen eines hohen Elementwerts.
Кандидаты из проверенных карточек камней. Сначала сверь совместимость, уровень предмета и доступность; бонусы против элитных и именных целей не считаются одинаковыми автоматически.|Candidates from verified stone records. Check compatibility, item level and availability. Elite and named-target bonuses are not automatically equivalent.|확인된 장착석 정보에서 추천합니다. 호환성, 아이템 레벨, 획득 가능성을 확인하세요. 정예와 네임드 대상 보너스는 자동으로 동일하게 취급하지 않습니다.|Kandidaten aus überprüften Steindaten. Prüfe Kompatibilität, Gegenstandsstufe und Verfügbarkeit. Elite- und benannte Gegnerboni sind nicht automatisch gleichwertig.
Заполни свои характеристики. Все серые нули — пустые поля. Анализ начнётся после ввода реальных чисел, а не будет оценивать персонажа с нулевыми значениями.|Enter your actual stats. Gray zeros are empty fields; analysis starts with real values and does not assume zero stats.|실제 능력치를 입력하세요. 회색 0은 미입력 항목이며 실제 수치를 입력해야 분석이 시작됩니다.|Gib deine tatsächlichen Werte ein. Graue Nullen sind leere Felder; die Analyse beginnt mit echten Werten und nimmt keine Nullwerte an.
Урон именным монстрам: введён бонус 0%. Если выбранная цель действительно именная, проверь соответствующие эффекты.|Named monster damage: entered bonus is 0%. Check relevant effects if your target is actually a named monster.|네임드 몬스터 피해: 입력한 보너스가 0%입니다. 대상이 실제 네임드라면 관련 효과를 확인하세요.|Schaden gegen benannte Monster: eingegebener Bonus 0 %. Prüfe passende Effekte, wenn dein Ziel tatsächlich benannt ist.
Для рейдов найди экипировку/камни с эффектом против нужной категории монстров; не считай элитных и именных одним типом без проверки.|For raids, find gear or stones affecting the correct monster category. Do not equate elites and named monsters without verification.|레이드에 맞는 몬스터 유형에 효과가 있는 장비나 장착석을 찾으세요. 정예와 네임드를 확인 없이 같은 유형으로 간주하지 마세요.|Suche für Schlachtzüge Ausrüstung oder Steine für die passende Monsterkategorie. Setze Elite- und benannte Monster nicht ungeprüft gleich.
Снимок сделан при другом классе, уровне или оружии: разницу можно посмотреть ниже, но она не используется как признак слабости.|The snapshot used a different class, level or weapon. Differences are shown below but not treated as weaknesses.|저장한 기록의 직업, 레벨 또는 무기가 다릅니다. 차이는 아래에 표시되지만 약점 판단에는 사용하지 않습니다.|Der Vergleichsstand hat eine andere Klasse, Stufe oder Waffe. Unterschiede stehen unten, gelten aber nicht als Schwäche.
Введи четыре общих показателя. Без чисел нельзя оценить фактическую боевую силу.|Enter the four overview stats. Actual combat capability cannot be assessed without values.|종합 능력치 네 가지를 입력하세요. 수치 없이는 실제 전투력을 평가할 수 없습니다.|Gib die vier Gesamtwerte ein. Ohne Zahlen ist keine Bewertung der tatsächlichen Kampfstärke möglich.
Введи шесть итоговых базовых характеристик для расчёта распределённых очков.|Enter all six final base attributes to calculate allocated points.|배분 포인트를 계산하려면 최종 기본 능력치 여섯 가지를 입력하세요.|Gib alle sechs endgültigen Grundattribute ein, um verteilte Punkte zu berechnen.
Приоритет по выносливости: проверь перегрузку экипировки, расход SP и камни на максимальную выносливость. Сравни значение при том же оружии.|Stamina priority: check equipment load, SP consumption and maximum-stamina stones. Compare values with the same weapon.|지구력 우선: 장비 중량, SP 소비량, 최대 지구력 장착석을 확인하세요. 같은 무기로 수치를 비교하세요.|Ausdauerpriorität: Prüfe Ausrüstungslast, SP-Verbrauch und Steine für maximale Ausdauer. Vergleiche Werte mit derselben Waffe.
Кандидат в крафте: стальной браслет змея (Wavewyrm Steel Bracelet, ур. предмета 45), базовое физ. пробивание +17. Атака стали +14 — отдельная стихия, а не общая атака; сравни со своим браслетом.|Crafting candidate: Wavewyrm Steel Bracelet (item level 45), base physical penetration +17. Steel attack +14 is a separate element, not total attack; compare your bracelet.|제작 후보: Wavewyrm Steel Bracelet (아이템 레벨 45), 기본 물리 관통 +17. 강철 공격 +14는 별도 원소이지 종합 공격력이 아닙니다. 현재 팔찌와 비교하세요.|Herstellungskandidat: Wavewyrm Steel Bracelet (Gegenstandsstufe 45), physische Durchdringung +17. Stahlangriff +14 ist ein separates Element, kein Gesamtangriff. Vergleiche dein Armband.
Сравни с редким оружием этапа 30 уровня у своего класса. Сначала проверь доступность, тип оружия и фактическую атаку.|Compare with level-30 rare weapons for your class. Check availability, weapon type and actual attack first.|직업에 맞는 30레벨 희귀 무기와 비교하세요. 획득 가능성, 무기 종류, 실제 공격력을 먼저 확인하세요.|Vergleiche seltene Waffen der Stufe 30 für deine Klasse. Prüfe zuerst Verfügbarkeit, Waffentyp und tatsächlichen Angriff.
Для PvP проверь отдельно устойчивость к контролю и выживаемость в дуэли.|For PvP, test crowd-control resistance and duel survivability separately.|PvP에서는 군중 제어 저항과 결투 생존력을 따로 확인하세요.|Teste für PvP Kontrollresistenz und Überlebensfähigkeit im Duell getrennt.
Сохрани текущий снимок, замени один предмет или камень и сравни четыре показателя при том же оружии — это даст измеримый эффект.|Save a snapshot, change one item or stone and compare the four overview stats with the same weapon to measure the effect.|현재 기록을 저장하고 장비 또는 장착석 하나를 교체한 뒤 같은 무기로 종합 능력치 네 가지를 비교하세요.|Speichere einen Vergleichsstand, ändere einen Gegenstand oder Stein und vergleiche die vier Gesamtwerte mit derselben Waffe, um den Effekt zu messen.
Проверь совместимость слота.|Check slot compatibility.|슬롯 호환성을 확인하세요.|Prüfe die Sockelkompatibilität.
Диапазон из справочника; фактическое значение введи вручную.|Catalog range; enter the actual value manually.|도감 범위입니다. 실제 수치를 직접 입력하세요.|Katalogbereich; tatsächlichen Wert manuell eingeben.
физическая|physical|물리|physisch
магическая|magic|마법|magisch
физических|physical|물리|physischen
магических|magic|마법|magischen
физической|physical|물리|physischen
магической|magic|마법|magischen
запас HP и устойчивость|HP and survivability|HP 및 생존력|HP und Überlebensfähigkeit
расход и запас ресурса в бою|combat resource use and capacity|전투 자원 소비 및 최대치|Ressourcenverbrauch und -vorrat
основной профиль урона|primary damage attribute|주 피해 능력치|primäres Schadensattribut
магическую атаку, магическое пробивание и крит|magic attack, penetration and critical hits|마법 공격력, 관통 및 치명타|Magieangriff, Magiedurchdringung und Krit
физическую атаку, физическое пробивание и крит|physical attack, penetration and critical hits|물리 공격력, 관통 및 치명타|physischer Angriff, Durchdringung und Krit
Время|Time|시간|Zeit
+ Добавить ингредиент|+ Add ingredient|+ 재료 추가|+ Zutat hinzufügen
Ингредиент|Ingredient|재료|Zutat
Ингредиенты пока не добавлены.|No ingredients added yet.|아직 추가된 재료가 없습니다.|Noch keine Zutaten hinzugefügt.
Ингредиенты рецепта|Recipe ingredients|제작 재료|Rezeptzutaten
Категория изделия|Item category|제품 분류|Gegenstandskategorie
Качество изделия|Item quality|제품 품질|Gegenstandsqualität
Качество результата|Output quality|결과물 품질|Ergebnisqualität
Количество результата|Output quantity|결과물 수량|Ergebnismenge
Любое качество|Any quality|모든 품질|Beliebige Qualität
Название результата|Output name|결과물 이름|Ergebnisname
Название, характеристика или предмет…|Name, stat or item…|이름, 능력치 또는 아이템…|Name, Attribut oder Gegenstand…
Например, редкий слиток металла|E.g. rare metal ingot|예: 희귀 금속 주괴|Z. B. seltener Metallbarren
Например: железная руда, Wolf Fang…|E.g. iron ore, Wolf Fang…|예: 철광석, Wolf Fang…|Z. B. Eisenerz, Wolf Fang…
Например: шлем, лук, нагрудник|E.g. helmet, bow, chest armor|예: 투구, 활, 흉갑|Z. B. Helm, Bogen, Brustpanzer
Очистить|Clear|지우기|Leeren
Сохранить рецепт|Save recipe|제작법 저장|Rezept speichern
Управление рецептами · режим владельца|Recipe management · owner mode|제작법 관리 · 소유자 모드|Rezeptverwaltung · Eigentümermodus
Изменения здесь сохраняются только в локальных данных этой сборки. Общий каталог для всех игроков обновляется отдельно через репозиторий владельца.|Changes here affect only this build's local data. The shared catalog is updated separately through the owner's repository.|변경은 이 빌드의 로컬 데이터에만 저장됩니다. 공용 도감은 소유자 저장소에서 별도로 갱신합니다.|Änderungen betreffen nur lokale Daten dieses Builds. Der gemeinsame Katalog wird separat im Repository des Eigentümers aktualisiert.
Серое · обычное|Gray · common|회색 · 일반|Grau · gewöhnlich
Зелёное · стандартное / необычное|Green · standard / uncommon|녹색 · 표준 / 고급|Grün · Standard / ungewöhnlich
Синее · качественное / редкое|Blue · fine / rare|파랑 · 고급 / 희귀|Blau · hochwertig / selten
Фиолетовое · превосходное / эпическое|Purple · superior / epic|보라 · 우수 / 영웅|Violett · überlegen / episch
Золотое · легендарное (материал)|Gold · legendary (material)|금색 · 전설 (재료)|Gold · legendär (Material)
Золотое · легендарное (предмет)|Gold · legendary (item)|금색 · 전설 (아이템)|Gold · legendär (Gegenstand)
Превосходное (Superior)|Superior|우수 (Superior)|Überlegen (Superior)
Тонкое (Fine)|Fine|고급 (Fine)|Hochwertig (Fine)
Каталог оружия, брони, материалов, аксессуаров и других предметов загружается автоматически. Русские названия пока рабочие; оригинальные названия сохранены.|Weapons, armor, materials, accessories and other items load automatically. Names are unofficial translations; original names are retained.|무기, 방어구, 재료, 장신구 등 아이템 도감이 자동으로 로드됩니다. 비공식 번역이며 원래 이름도 보존합니다.|Waffen, Rüstung, Materialien, Zubehör und weitere Gegenstände werden automatisch geladen. Die Namen sind inoffizielle Übersetzungen; Originalnamen bleiben erhalten.
Локальная база частичная: новые записи со статусом «Нужна сверка» показываются отдельно и не считаются полностью подтверждёнными.|The local catalog is incomplete: entries marked Needs verification are shown separately and are not considered confirmed.|로컬 도감은 일부만 포함합니다. 확인 필요 항목은 별도로 표시하며 확인 완료로 취급하지 않습니다.|Der lokale Katalog ist unvollständig: Einträge mit Prüfbedarf werden getrennt angezeigt und gelten nicht als bestätigt.
Источники и сверка|Sources and verification|출처 및 검증|Quellen und Prüfung
Иллюстрации предметов: Game-icons.net (CC BY 3.0) и оригинальные SVG проекта; это не официальные иконки игры.|Item illustrations: Game-icons.net (CC BY 3.0) and original project SVGs; these are not official game icons.|아이템 그림: Game-icons.net (CC BY 3.0) 및 프로젝트 자체 SVG. 공식 게임 아이콘이 아닙니다.|Gegenstandsbilder: Game-icons.net (CC BY 3.0) und eigene SVGs des Projekts; keine offiziellen Spielsymbole.
Независимый фанатский помощник · версия для ознакомления. Не связан с XLGAMES и не одобрен издателем. Игровые данные и переводы носят справочный характер.|Independent fan companion · review preview. Not affiliated with or endorsed by XLGAMES. Game data and translations are for reference only.|독립 팬 도우미 · 검토용 버전. XLGAMES와 제휴하지 않았으며 공식 승인을 받지 않았습니다. 게임 데이터와 번역은 참고용입니다.|Unabhängige Fan-Begleitapp · Prüfungsversion. Nicht mit XLGAMES verbunden oder von XLGAMES bestätigt. Spieldaten und Übersetzungen dienen als Referenz.
6 точек · 3 региона|6 posts · 3 regions|교역소 6곳 · 지역 3곳|6 Posten · 3 Regionen
Европа · время МСК|Europe · Moscow time|유럽 · 모스크바 시간|Europa · Moskauer Zeit
Сначала выбери конкретный груз на стартовом посту. Его карточка показывает список пунктов назначения и тип награды: золото, материалы, саженцы или предметы.|Choose a specific cargo at the departure post. Its card lists destinations and reward types: gold, materials, seedlings or items.|출발 교역소에서 화물을 선택하세요. 카드에 목적지와 보상 유형(골드, 재료, 묘목 또는 아이템)이 표시됩니다.|Wähle eine konkrete Fracht am Startposten. Ihre Karte zeigt Ziele und Belohnungsarten: Gold, Materialien, Setzlinge oder Gegenstände.
Нажми на торговый пост: его описание откроется прямо под выбранной карточкой. Указанный материал — награда за специальные материальные торговые товары, а не универсальная награда за любой груз.|Tap a trade post to open its details. The indicated material rewards specific material cargo, not every shipment.|교역소를 누르면 선택한 카드 아래에 설명이 표시됩니다. 표시된 재료는 특정 재료 교역품 보상이며 모든 화물의 공통 보상이 아닙니다.|Tippe auf einen Handelsposten, um Details zu öffnen. Das genannte Material belohnt spezielle Materialfracht, nicht jede Lieferung.
Купленные товары компании и изготовленные из ресурсов торговые товары — разные грузы. Один маршрут может платить золотом за первый груз и выдавать материалы за второй.|Purchased company goods and crafted trade goods are different cargoes. A route may reward gold for one and materials for the other.|구매한 회사 상품과 재료로 제작한 교역품은 다른 화물입니다. 같은 경로에서 한쪽은 골드, 다른 쪽은 재료를 받을 수 있습니다.|Gekaufte Handelswaren und hergestellte Handelsgüter sind unterschiedliche Fracht. Dieselbe Route kann Gold für die eine und Materialien für die andere bringen.
Лимит разрешений: 3 в мирном канале и 3 в конфликтном канале в день.|Permit limit: 3 peace-channel and 3 conflict-channel permits per day.|허가증 제한: 하루 평화 채널 3개, 분쟁 채널 3개.|Genehmigungslimit: täglich 3 im Friedens- und 3 im Konfliktkanal.
Повозка стоит 100 золота; вместимость зависит от веса торгового товара (лимит нагрузки — 7). Сертификат — 20 золота на один товар, если он требуется.|A wagon costs 100 gold; capacity depends on cargo weight (load limit 7). A certificate costs 20 gold per shipment item when required.|마차는 100골드이며 적재량은 화물 무게에 따라 달라집니다(한도 7). 필요한 경우 인증서는 상품당 20골드입니다.|Ein Wagen kostet 100 Gold; Kapazität hängt vom Frachtgewicht ab (Lastlimit 7). Ein Zertifikat kostet bei Bedarf 20 Gold pro Handelsgut.
Товар с ограниченным сроком действия нужно доставить в течение 24 часов.|Time-limited cargo must be delivered within 24 hours.|기간 제한 화물은 24시간 내에 배송해야 합니다.|Zeitlich begrenzte Fracht muss innerhalb von 24 Stunden geliefert werden.
Таблица показывает самый выгодный известный груз за золото на каждом направлении. Это не означает, что любой груз на этом маршруте даст золото: некоторые товары вместо денег обмениваются на саженцы, материалы или предметы.|The table shows the best known gold-paying cargo for each route. Not all cargo rewards gold; some yields seedlings, materials or items.|표는 각 경로에서 알려진 최고 골드 보상 화물을 보여 줍니다. 모든 화물이 골드를 지급하지 않으며 일부는 묘목, 재료 또는 아이템으로 교환됩니다.|Die Tabelle zeigt die beste bekannte Goldfracht je Route. Nicht jede Fracht bringt Gold; manche liefert Setzlinge, Materialien oder Gegenstände.
Это отдельный тип груза: ты создаёшь торговый товар из своих материалов и сертификата, а на другом посту получаешь материал местной специализации — не золото. Выбери стартовый пост, материал и качество, чтобы увидеть количество на выходе.|This is separate cargo: craft trade goods from materials and a certificate; receive the destination's specialty material, not gold. Pick departure, material and quality to see the yield.|별도의 화물 유형입니다. 재료와 인증서로 교역품을 만들어 도착 교역소의 특산 재료를 받습니다. 골드 보상이 아닙니다. 출발지, 재료, 품질을 선택하여 수량을 확인하세요.|Separate Frachtart: Stelle Handelsgut aus Materialien und Zertifikat her; am Ziel erhältst du dessen Spezialmaterial statt Gold. Wähle Start, Material und Qualität für den Ertrag.
Выплата — опубликованная сумма для выбранного направления. Учитывай дневной лимит: 3 разрешения на мирный канал и 3 на конфликтный; товар хранится 1 440 минут. Торговая повозка стоит 100 золота, её грузоподъёмность — 7 единиц (слоты: 1 / 5 / 7). Цены и ограничения могут меняться после обновлений.|Payout is the published route value. Daily limits: 3 peace and 3 conflict permits; cargo lasts 1,440 minutes. Wagon cost: 100 gold; load limit: 7 (slots 1/5/7). Updates may change prices and limits.|보상은 선택한 경로의 공개 수치입니다. 일일 허가증은 평화 3개, 분쟁 3개이며 화물은 1,440분 유지됩니다. 마차 비용 100골드, 적재 한도 7(슬롯 1/5/7). 패치 후 변경될 수 있습니다.|Auszahlung ist der veröffentlichte Routenwert. Tageslimit: 3 Friedens- und 3 Konfliktgenehmigungen; Fracht hält 1.440 Minuten. Wagen: 100 Gold, Lastlimit 7 (Slots 1/5/7). Preise und Limits können sich ändern.
Проверь два частых варианта: купленный товар Братства Синей Соли (платит золотом) и региональные ящики трав (дают саженцы). Выбери груз и пункт назначения — приложение покажет именно его награду.|Compare two common cases: purchased Blue Salt Brotherhood goods pay gold; regional herb crates reward seedlings. Select the cargo and destination for its specific reward.|대표 유형 두 가지를 비교하세요. Blue Salt Brotherhood 구매 상품은 골드, 지역 약초 상자는 묘목을 줍니다. 화물과 목적지를 선택하면 해당 보상이 표시됩니다.|Vergleiche zwei häufige Fälle: gekaufte Blue Salt Brotherhood-Waren bringen Gold, regionale Kräuterkisten Setzlinge. Wähle Fracht und Ziel für die konkrete Belohnung.
Справочные данные: таблица маршрутов RaidDex (67 грузов и 335 направлений, данные до патча 10.12.2026), справочник Astralia. Это сторонние базы, не официальная публикация XLGAMES. Перед погрузкой сверяй тип награды и сумму в окне продажи игры: оно имеет приоритет при изменении баланса.|Reference data: RaidDex routes (67 cargoes, 335 destinations, before the December 10, 2026 patch) and Astralia. Third-party sources, not XLGAMES publications. Verify reward type and amount in the game before loading; in-game data takes priority.|참고 자료: RaidDex 경로(화물 67개, 목적지 335개, 2026년 12월 10일 패치 이전)와 Astralia. XLGAMES 공식 자료가 아닌 외부 데이터입니다. 적재 전 게임에서 보상 유형과 수량을 확인하세요. 게임 정보가 우선입니다.|Referenzdaten: RaidDex-Routen (67 Frachten, 335 Ziele, vor dem Patch vom 10.12.2026) und Astralia. Drittquellen, keine offiziellen XLGAMES-Publikationen. Prüfe Belohnungsart und Betrag vor dem Laden im Spiel; Spielwerte haben Vorrang.
Товар Братства Синей Соли — из Гавани|Blue Salt Brotherhood goods — harbor|Blue Salt Brotherhood 상품 — 항구|Blue Salt Brotherhood-Ware — Hafen
Ящик трав Алмазных берегов — от Наблюдателей|Diamond Shores herb crate — Watchers|Diamond Shores 약초 상자 — Watchers|Kräuterkiste Diamond Shores — Watchers
Ящик трав Равнин Астрон — из Храма Теневой Тропы|Astron Plains herb crate — Shadow Trail Temple|Astron Plains 약초 상자 — Shadow Trail Temple|Kräuterkiste Astron Plains — Shadow Trail Temple
Ящик трав Руин Гилдана — из Водного Предела|Gylden Ruins herb crate — Water's Edge|Gylden Ruins 약초 상자 — Water's Edge|Kräuterkiste Gylden Ruins — Water's Edge
Lunastones выбираются по типу экипировки (Weapon / Armor / Accessory). Lunagems — отдельно по форме гнезда (circular / square / triangular). Эти две системы совместимости не смешиваются.|Lunastones match equipment type (Weapon / Armor / Accessory). Lunagems match socket shape (circular / square / triangular). These are separate compatibility systems.|Lunastone은 장비 종류(무기/방어구/장신구)에 맞추고 Lunagem은 슬롯 모양(원형/사각형/삼각형)에 맞춥니다. 두 호환 시스템은 별개입니다.|Lunastones passen zum Ausrüstungstyp (Waffe/Rüstung/Zubehör); Lunagems zur Sockelform (rund/quadratisch/dreieckig). Es sind getrennte Kompatibilitätssysteme.
У предмета хранится ссылка на начальный камень, а у камня — обратная ссылка на предметы. Это одна и та же встроенная руна, а не два эффекта. В расчёте персонажа её характеристика должна учитываться ровно один раз. Диапазон показывает возможный бросок; фактическое значение нужно будет вводить отдельно.|An item's built-in stone and the stone's reverse item reference describe the same effect, not two effects. Count it once in the character calculation. The range is the possible roll; enter the actual value separately.|아이템의 기본 장착석과 장착석의 아이템 역참조는 동일한 효과입니다. 캐릭터 계산에는 한 번만 반영하세요. 범위는 가능한 수치이며 실제 수치는 별도로 입력합니다.|Ein eingebauter Stein und seine Rückverknüpfung zum Gegenstand beschreiben denselben Effekt. Zähle ihn genau einmal. Der Bereich zeigt mögliche Werte; den tatsächlichen Wert separat eingeben.
За каждый уровень персонажа даётся 3 очка характеристик. Очки талантов оружия — отдельная система. Советы по распределению — стартовые ориентиры, а не обязательный билд; проверяй требование к показателю «Талант» у выбранного оружия.|Each level gained grants 3 attribute points. Weapon talent points are a separate system. Suggested allocations are reference builds, not mandatory; check your weapon's Talent requirement.|레벨 상승마다 능력치 포인트 3점을 얻습니다. 무기 특성 포인트는 별도 시스템입니다. 추천 배분은 참고용이며 무기의 Talent 요구치를 확인하세요.|Jeder Stufenaufstieg gibt 3 Attributpunkte. Waffentalentpunkte sind ein eigenes System. Empfehlungen sind Referenzen, keine Pflichtbuilds; prüfe die Talentanforderung der Waffe.
Повышает магическую атаку и нужен для требований к экипировке; с 30-го уровня предмета часто требуется определённое значение.|Increases magic attack and helps meet gear requirements; item level 30 and above often has a specific threshold.|마법 공격력을 높이고 장비 요구 조건 충족에 필요합니다. 아이템 레벨 30 이상은 특정 수치가 필요한 경우가 많습니다.|Erhöht Magieangriff und hilft, Ausrüstungsanforderungen zu erfüllen; ab Gegenstandsstufe 30 ist häufig ein bestimmter Wert erforderlich.
Фронтовой боец · ближний бой|Frontline fighter · melee|전선 전투원 · 근접|Frontkämpfer · Nahkampf
Охотник · дальний и ближний бой|Hunter · ranged and melee|사냥꾼 · 원거리 및 근접|Jäger · Fern- und Nahkampf
Прорыв линии · тяжёлый ближний бой|Line breaker · heavy melee|돌격 · 중무장 근접|Linienbrecher · schwerer Nahkampf
Элементальный маг · дальний и ближний бой|Elemental mage · ranged and melee|원소 마법사 · 원거리 및 근접|Elementarmagier · Fern- und Nahkampf
Воин держит линию фронта, сочетая физический урон и защиту. Сильнее всего раскрывается в ближнем бою, когда игрок умеет выбирать момент для блока и контратаки.|The Warrior holds the frontline with physical damage and defense. In melee, well-timed blocks and counterattacks are key.|전사는 물리 피해와 방어를 결합해 전선을 지킵니다. 근접전에서는 적절한 방어와 반격 타이밍이 핵심입니다.|Der Krieger hält die Front mit physischem Schaden und Verteidigung. Im Nahkampf sind richtig getimte Blocks und Konter entscheidend.
Следопыт контролирует дистанцию и может менять стиль боя: поражать врагов из лука или быстро входить в ближний бой с топором. Это мобильный и гибкий класс.|The Ranger controls distance and switches between bow attacks and quick axe melee. A mobile, flexible class.|추적자는 거리를 조절하고 활 공격과 도끼를 이용한 빠른 근접전을 전환합니다. 기동성과 유연성이 뛰어납니다.|Der Waldläufer kontrolliert die Distanz und wechselt zwischen Bogenangriffen und schnellem Axtnahkampf. Mobil und flexibel.
Берсерк первым врывается в бой, принимает удары и ломает строй противника. Это самый выносливый из четырёх классов по стартовым Телосложение и Выносливость.|The Berserker rushes into combat, absorbs hits and breaks enemy lines. It has the highest starting constitution and endurance of the four classes.|광전사는 전투에 돌입해 공격을 받아내고 적의 진형을 무너뜨립니다. 네 직업 중 초기 체질과 지구력이 가장 높습니다.|Der Berserker stürmt in den Kampf, fängt Treffer ab und bricht Gegnerlinien. Er hat die höchste Startkonstitution und -ausdauer der vier Klassen.
Маг использует огонь, молнию и лёд. Посох специализируется на заклинаниях с зарядкой и уроном на расстоянии, а волнорез-меч позволяет сражаться вблизи ледяными и энергетическими атаками.|The Mage uses fire, lightning and ice. The staff specializes in charged ranged magic; the Wavesword enables ice and energy melee attacks.|마법사는 불, 번개, 얼음을 사용합니다. 지팡이는 충전형 원거리 마법, Wavesword는 얼음과 에너지 근접 공격에 특화됩니다.|Der Magier nutzt Feuer, Blitz und Eis. Der Stab spezialisiert sich auf aufgeladene Fernmagie; das Wavesword ermöglicht Eis- und Energienahkampf.
Сильный физический урон и хорошая выживаемость для бойца ближнего боя.|Strong physical damage and good melee survivability.|강한 물리 피해와 뛰어난 근접 생존력.|Starker physischer Schaden und gute Überlebensfähigkeit im Nahkampf.
Длинный меч позволяет парировать блокируемые атаки и отвечать контрударом.|Longsword parries blockable attacks and enables counters.|장검은 방어 가능한 공격을 받아넘기고 반격할 수 있습니다.|Das Langschwert pariert blockbare Angriffe und ermöglicht Konter.
Большой меч накапливает Resolve и усиливает тяжёлые заряженные удары.|Greatsword builds Resolve and boosts heavy charged attacks.|대검은 Resolve를 축적하여 강력한 충전 공격을 강화합니다.|Das Großschwert sammelt Resolve und verstärkt schwere aufgeladene Angriffe.
После обновления 10 декабря доступен третий путь — Гладиус.|The Gladius path became available in the December 10 update.|12월 10일 업데이트 이후 Gladius 유형이 추가되었습니다.|Seit dem Update vom 10. Dezember ist der Gladius verfügbar.
Нужно постоянно держать дистанцию ближнего боя.|Requires staying in melee range.|계속 근접 거리를 유지해야 합니다.|Muss in Nahkampfreichweite bleiben.
Игра через парирование требует хорошего знания атак противника.|Parry-based play requires knowledge of enemy attacks.|받아넘기기 중심 플레이는 적 공격에 대한 이해가 필요합니다.|Paradebasierter Spielstil erfordert Kenntnis der Gegnerangriffe.
Тяжёлые удары большим мечом требуют выбора момента и времени на заряд.|Heavy greatsword strikes require timing and charge time.|대검의 강력한 공격은 타이밍과 충전 시간이 필요합니다.|Schwere Großschwertangriffe brauchen Timing und Ladezeit.
Самая высокая стартовая Ловкость среди четырёх классов.|Highest starting Agility among the four classes.|네 직업 중 초기 민첩이 가장 높습니다.|Höchste Startgeschicklichkeit der vier Klassen.
Длинный лук позволяет держать дистанцию, преследовать и добивать цели.|Longbow allows ranged pressure, pursuit and finishing targets.|장궁으로 거리를 유지하며 추격하고 적을 마무리할 수 있습니다.|Der Langbogen ermöglicht Distanzdruck, Verfolgung und das Ausschalten von Zielen.
Топор даёт уклонения, контратаки и быстрые молниеносные серии вблизи.|Hatchet provides dodges, counters and quick lightning combos in melee.|손도끼는 회피, 반격 및 빠른 번개 근접 연계를 제공합니다.|Die Handaxt bietet Ausweichen, Konter und schnelle Blitzkombos im Nahkampf.
Можно переключаться между дальним и ближним стилем.|Can switch between ranged and melee styles.|원거리 및 근접 스타일을 전환할 수 있습니다.|Kann zwischen Fern- und Nahkampfstil wechseln.
Низкая стартовая Телосложение — меньше запаса здоровья, чем у Воина и Берсерка.|Low starting Constitution means less HP than Warrior and Berserker.|초기 체질이 낮아 전사와 광전사보다 HP가 적습니다.|Niedrige Startkonstitution bedeutet weniger HP als Krieger und Berserker.
Нужно следить за дистанцией и вовремя уклоняться.|Requires distance management and well-timed dodges.|거리 조절과 적절한 회피 타이밍이 필요합니다.|Erfordert Distanzkontrolle und rechtzeitiges Ausweichen.
Для высокоуровневого оружия требуется заметно повышать Талант.|High-level weapons may require substantially more Talent.|고레벨 무기는 높은 Talent 수치가 필요할 수 있습니다.|Hochstufige Waffen können deutlich mehr Talent erfordern.
Самые высокие стартовые Телосложение и Выносливость.|Highest starting Constitution and Endurance.|초기 체질과 지구력이 가장 높습니다.|Höchste Startkonstitution und -ausdauer.
Самый высокий стартовый лимит веса экипировки.|Highest starting equipment load limit.|초기 장비 중량 한도가 가장 높습니다.|Höchstes Startlimit für Ausrüstungslast.
Топор со щитом позволяет блокировать фронтальные атаки и безопаснее входить в бой.|Axe and shield can block frontal attacks and enter combat more safely.|도끼와 방패로 정면 공격을 막고 더 안전하게 전투에 돌입할 수 있습니다.|Axt und Schild können Frontalangriffe blocken und einen sichereren Kampfeinstieg ermöglichen.
Боевой клич и тяжёлые удары помогают давить группу противников.|War cries and heavy strikes pressure groups of enemies.|전투 함성과 강력한 공격으로 적 무리를 압박합니다.|Kriegsschreie und schwere Treffer setzen Gegnergruppen unter Druck.
Почти нет преимуществ в дальнем бою — нужно сближаться.|Few ranged advantages; must close the distance.|원거리 장점이 적어 거리를 좁혀야 합니다.|Wenig Vorteile im Fernkampf; muss die Distanz schließen.
Стартовая Ловкость самая низкая среди четырёх классов.|Lowest starting Agility of the four classes.|네 직업 중 초기 민첩이 가장 낮습니다.|Niedrigste Startgeschicklichkeit der vier Klassen.
Молот делает акцент на тяжёлых ударах и требует выбирать момент.|Warhammer focuses on heavy strikes and requires timing.|전투 망치는 강력한 공격에 집중하며 타이밍이 중요합니다.|Der Kriegshammer setzt auf schwere Schläge und erfordert Timing.
Самая высокая стартовая Интеллект.|Highest starting Intelligence.|초기 지능이 가장 높습니다.|Höchste Startintelligenz.
Посох даёт сильный магический и площадной урон на расстоянии.|Staff offers strong ranged magic and area damage.|지팡이는 강력한 원거리 마법 및 광역 피해를 제공합니다.|Der Stab bietet starken magischen Fern- und Flächenschaden.
Волнорез-меч позволяет перейти в ближний бой и имеет защитные приёмы.|Wavesword enables melee combat and defensive skills.|Wavesword는 근접 전투와 방어 기술을 제공합니다.|Das Wavesword ermöglicht Nahkampf und Defensivfähigkeiten.
Разные элементальные эффекты помогают контролировать противников.|Different elemental effects help control enemies.|다양한 원소 효과로 적을 제어할 수 있습니다.|Verschiedene Elementareffekte helfen bei der Gegnerkontrolle.
Самая низкая стартовая Телосложение — класс хрупкий.|Lowest starting Constitution; a fragile class.|초기 체질이 가장 낮아 생존력이 약합니다.|Niedrigste Startkonstitution; eine fragile Klasse.
Зарядка заклинаний требует времени и безопасной позиции.|Charging spells requires time and safe positioning.|주문 충전에는 시간과 안전한 위치가 필요합니다.|Zauberaufladung braucht Zeit und eine sichere Position.
Для сильного оружия посоха может потребоваться высокий Талант.|Powerful staves may require high Talent.|강력한 지팡이는 높은 Talent가 필요할 수 있습니다.|Starke Stäbe können hohe Talentwerte erfordern.
Парирование блокируемых атак открывает окно для контратаки. Ветка Path of Blood использует здоровье для серии ударов и временного снижения получаемого урона.|Parrying blockable attacks enables counters. Path of Blood spends health for a series of attacks and temporary damage reduction.|방어 가능한 공격을 받아넘기면 반격 기회가 생깁니다. Path of Blood는 체력을 사용해 연속 공격과 일시적인 받는 피해 감소를 얻습니다.|Parieren blockbarer Angriffe eröffnet Konterfenster. Path of Blood verbraucht Gesundheit für Angriffsketten und temporäre Schadensreduktion.
Дальний бой: прицельные выстрелы, преследование и контроль. Ледяная стрела накапливает Freeze, полностью заряженный Aimed Shot отбрасывает цель.|Ranged combat: aimed shots, pursuit and control. Ice arrows build Freeze; fully charged Aimed Shot knocks targets back.|원거리 전투: 조준 사격, 추격, 제어. 얼음 화살은 Freeze를 축적하며 완전 충전 Aimed Shot은 대상을 밀쳐냅니다.|Fernkampf: gezielte Schüsse, Verfolgung und Kontrolle. Eispfeile sammeln Freeze; ein voll geladener Aimed Shot stößt zurück.
Ближний бой: уклонения, контратаки и молниеносные атаки. Lightning Rush позволяет быстро сблизиться и избежать части атак.|Melee: dodges, counters and lightning attacks. Lightning Rush closes distance quickly and avoids some attacks.|근접 전투: 회피, 반격, 번개 공격. Lightning Rush로 빠르게 접근하고 일부 공격을 피할 수 있습니다.|Nahkampf: Ausweichen, Konter und Blitzangriffe. Lightning Rush schließt Distanzen schnell und vermeidet einige Angriffe.
Защитный стиль: Shield Up блокирует фронтальные атаки; Brutal Crash помогает врываться с уменьшенным получаемым уроном; Reel In притягивает обычных гуманоидных врагов, но не боссов.|Defensive style: Shield Up blocks frontal attacks; Brutal Crash closes in with reduced incoming damage; Reel In pulls regular humanoids, not bosses.|방어 스타일: Shield Up은 정면 공격을 막고 Brutal Crash는 받는 피해를 줄이며 돌진합니다. Reel In은 일반 인간형 적을 끌어오며 보스는 제외됩니다.|Defensivstil: Shield Up blockt frontal; Brutal Crash ermöglicht Vorstöße mit reduziertem Schaden; Reel In zieht normale humanoide Gegner heran, keine Bosse.
Тяжёлые удары с огнём и молнией. Накопление силы и мощные завершающие атаки; после обновления 10 декабря у ряда умений выросли урон и стоимость SP.|Heavy fire and lightning strikes, power buildup and finishers. The December 10 update increased damage and SP costs for several skills.|불과 번개를 활용한 강력한 공격, 힘 축적과 마무리 기술. 12월 10일 업데이트로 일부 스킬 피해와 SP 소비가 증가했습니다.|Schwere Feuer- und Blitzschläge, Kraftaufbau und Finisher. Das Update vom 10. Dezember erhöhte Schaden und SP-Kosten mehrerer Fähigkeiten.
Дальний магический бой: заряжает заклинания, позволяет удерживать подготовленное заклинание и выпускать огненные, электрические и магические атаки по области.|Ranged magic: charge and hold spells, release fire, lightning and magical area attacks.|원거리 마법: 주문을 충전하고 유지하며 불, 번개, 마법 광역 공격을 사용합니다.|Magischer Fernkampf: Zauber laden und halten, Feuer-, Blitz- und magische Flächenangriffe entfesseln.
Магический ближний бой: ледяные и энергетические клинки, накопление Freeze и защитные умения. После балансного обновления сильнее зависит от Magic ATK.|Magic melee: ice and energy blades, Freeze buildup and defensive abilities. More dependent on Magic ATK after the balance update.|마법 근접 전투: 얼음 및 에너지 검, Freeze 축적, 방어 기술. 밸런스 업데이트 이후 마법 공격력 의존도가 높아졌습니다.|Magischer Nahkampf: Eis- und Energieklingen, Freeze-Aufbau und Defensivfähigkeiten. Seit dem Balanceupdate stärker von Magic ATK abhängig.
Легендарный вариант оружия Каршида, добавленный 17.12.2026. Уровень предмета 80; рецепт выдаётся за завершение Gylden Throne.|Legendary Karshid weapon added December 17, 2026. Item level 80; recipe reward from Gylden Throne.|2026년 12월 17일 추가된 Karshid 전설 무기. 아이템 레벨 80, Gylden Throne 완료 보상 제작법.|Legendäre Karshid-Waffe vom 17.12.2026. Gegenstandsstufe 80; Rezeptbelohnung aus Gylden Throne.
Третий тип оружия указан в справочниках как будущий/закрытый для текущего раннего доступа. Не считаем его доступным без подтверждения патчем.|Listed as a planned or locked third weapon in early access. Not considered available until confirmed in a patch.|얼리 액세스에서 향후 또는 잠긴 세 번째 무기로 기록됩니다. 패치 확인 전에는 사용 가능으로 간주하지 않습니다.|Als geplanter oder gesperrter dritter Waffentyp im Early Access aufgeführt. Verfügbarkeit erst nach Patchbestätigung.
Третий тип оружия заявлен в планах на январь 2027 года; в текущую доступную экипировку не включать до выхода обновления.|A third weapon was planned for January 2027; not counted as available until the update arrives.|세 번째 무기는 2027년 1월 예정으로 발표되었습니다. 업데이트 출시 전 사용 가능 장비에 포함하지 않습니다.|Dritter Waffentyp für Januar 2027 geplant; bis zum Update nicht als verfügbar zählen.
Оружие поддержки с лечением союзников; в текущей версии раннего доступа отмечено как ещё не доступное.|Support weapon with ally healing; marked unavailable in current early access.|아군 치유 지원 무기이며 현재 얼리 액세스에서는 사용 불가로 표시됩니다.|Unterstützungswaffe mit Verbündetenheilung; im aktuellen Early Access als nicht verfügbar markiert.
Для оружия 30-го уровня сначала доведи Талант с 11 до 14 (3 очка). Затем основной упор — Сила. Если часто погибаешь, часть следующих очков можно направить в Телосложение или Выносливость. Для конкретного оружия сверяй требование к показателю «Талант» в его карточке.|For level-30 weapons, raise Talent from 11 to 14 first (3 points), then focus on Strength. If you die often, put some points into Constitution or Endurance. Check individual weapon requirements.|30레벨 무기에는 먼저 Talent를 11에서 14로 올린 후(3점) 힘에 집중하세요. 자주 사망하면 체질 또는 지구력에 일부 투자하고 무기별 요구치를 확인하세요.|Erhöhe für Stufe-30-Waffen zuerst Talent von 11 auf 14 (3 Punkte), dann Stärke. Bei häufigem Tod einige Punkte in Konstitution oder Ausdauer investieren. Prüfe individuelle Waffenanforderungen.
Для оружия 30-го уровня сначала доведи Талант с 17 до 20 (3 очка). Затем основной упор — Ловкость. Перед покупкой следующего оружия проверяй требование к показателю «Талант»: у некоторых эпических вариантов 45-го уровня требуется 24–26, а отдельные варианты требуют больше.|For level-30 weapons, raise Talent from 17 to 20 (3 points), then focus on Agility. Check the next weapon's Talent requirement; some epic level-45 options need 24–26 and others more.|30레벨 무기에는 Talent를 17에서 20으로 올린 후(3점) 민첩에 집중하세요. 다음 무기의 요구치를 확인하세요. 일부 45레벨 영웅 무기는 24~26, 다른 무기는 더 높을 수 있습니다.|Erhöhe für Stufe-30-Waffen Talent von 17 auf 20 (3 Punkte), dann Geschicklichkeit. Prüfe das Talent der nächsten Waffe; manche epischen Stufe-45-Varianten brauchen 24–26, andere mehr.
Для оружия 30-го уровня сначала доведи Талант с 11 до 14 (3 очка). Затем для более стойкой игры вкладывайся в Телосложение и Выносливость. Если хочешь больше урона, добавляй очки в Силу. Для топора со щитом обычно разумнее не жертвовать выживаемостью ради чистого урона.|For level-30 weapons, raise Talent from 11 to 14 (3 points), then Constitution and Endurance for durability. Add Strength for damage; axe and shield generally benefits from preserving survivability.|30레벨 무기에는 Talent를 11에서 14로 올린 후(3점) 체질과 지구력에 투자하세요. 피해가 필요하면 힘을 올리되 도끼와 방패는 생존력을 유지하는 편이 좋습니다.|Erhöhe für Stufe-30-Waffen Talent von 11 auf 14 (3 Punkte), dann Konstitution und Ausdauer für Robustheit. Stärke erhöht Schaden; bei Axt und Schild Überlebensfähigkeit bewahren.
Талант у Мага уже 20, но для конкретного оружия проверь требование: некоторые эпические посохи требуют 40. После достижения нужного значения основной упор делай в Интеллект. Если слишком часто погибаешь, добавь несколько очков в Телосложение.|Mage starts with 20 Talent; check your weapon as some epic staves require 40. After meeting the requirement, focus on Intelligence. Add Constitution if you die too often.|마법사의 기본 Talent는 20입니다. 일부 영웅 지팡이는 40을 요구하므로 무기 요구치를 확인하세요. 충족 후 지능에 집중하고 자주 사망하면 체질을 올리세요.|Magier startet mit 20 Talent; manche epischen Stäbe brauchen 40. Prüfe die Waffe. Nach Erreichen der Anforderung Intelligenz erhöhen; bei häufigem Tod Konstitution ergänzen.
1 декабря · фермы, экономика и удобство|Dec 1 · farms, economy and usability|12월 1일 · 농장, 경제, 편의성|1. Dez. · Farmen, Wirtschaft, Komfort
10 декабря · большой контентный патч|Dec 10 · major content update|12월 10일 · 대규모 콘텐츠 업데이트|10. Dez. · Großes Inhaltsupdate
17, 12 и 7 ноября · баланс и предметы|Nov 17, 12 and 7 · balance and items|11월 17, 12, 7일 · 밸런스 및 아이템|17., 12. und 7. Nov. · Balance und Gegenstände
20 ноября · рейды и лунные камни|Nov 20 · raids and Lunastones|11월 20일 · 레이드 및 Lunastone|20. Nov. · Schlachtzüge und Lunastones
23 декабря: основные изменения|Dec 23: key changes|12월 23일: 주요 변경 사항|23. Dez.: wichtige Änderungen
24 декабря:|Dec 24:|12월 24일:|24. Dez.:
25 ноября · поиск группы и ремесло|Nov 25 · matchmaking and crafting|11월 25일 · 그룹 매칭 및 제작|25. Nov. · Gruppensuche und Handwerk
Боевые изменения 10 декабря:|Dec 10 combat changes:|12월 10일 전투 변경:|Kampfänderungen vom 10. Dez.:
Берсерк · Warhammer:|Berserker · Warhammer:|광전사 · 전투 망치:|Berserker · Kriegshammer:
Берсерк · молот:|Berserker · Warhammer:|광전사 · 망치:|Berserker · Kriegshammer:
Берсерк · топор:|Berserker · axe:|광전사 · 도끼:|Berserker · Axt:
Воин · Greatsword:|Warrior · Greatsword:|전사 · 대검:|Krieger · Großschwert:
Воин · большой меч:|Warrior · Greatsword:|전사 · 대검:|Krieger · Großschwert:
Маг · Wavesword:|Mage · Wavesword:|마법사 · Wavesword:|Magier · Wavesword:
Маг · элементальный посох:|Mage · Elemental Staff:|마법사 · 원소 지팡이:|Magier · Elementarstab:
Следопыт · Longbow:|Ranger · Longbow:|추적자 · 장궁:|Waldläufer · Langbogen:
Следопыт · длинный лук:|Ranger · Longbow:|추적자 · 장궁:|Waldläufer · Langbogen:
Глайдеры:|Gliders:|글라이더:|Gleiter:
Статусные эффекты:|Status effects:|상태 효과:|Statuseffekte:
Торговля:|Trade:|무역:|Handel:
Хранилище и жильё:|Storage and housing:|창고 및 주거:|Lager und Wohnen:
Профиль персонажа:|Character profile:|캐릭터 프로필:|Charakterprofil:
Рейд Azhra:|Azhra raid:|Azhra 레이드:|Azhra-Schlachtzug:
Рейд Каршид:|Karshid raid:|Karshid 레이드:|Karshid-Schlachtzug:
Награды и предметы:|Rewards and items:|보상 및 아이템:|Belohnungen und Gegenstände:
Жетоны Херсандера:|Hersander's Tokens:|Hersander's Token:|Hersander-Marken:
Новые камни заточки:|New tempering stones:|새 강화석:|Neue Aufwertungssteine:
Изменения классов и боевых навыков|Class and combat skill changes|직업 및 전투 스킬 변경|Klassen- und Kampffähigkeitsänderungen
Изменения экономики, склада и удобства|Economy, storage and usability changes|경제, 창고 및 편의성 변경|Wirtschafts-, Lager- und Komfortänderungen
Молниевые деревья — новый мировой контент|Thunderstruck trees — new world content|번개 맞은 나무 — 신규 월드 콘텐츠|Vom Blitz getroffene Bäume — neue Weltinhalte
Новые легендарные оружия Каршида|New legendary Karshid weapons|신규 Karshid 전설 무기|Neue legendäre Karshid-Waffen
Воин получил третье оружие — Gladius|Warrior receives a third weapon — Gladius|전사 세 번째 무기 — Gladius|Krieger erhält dritte Waffe — Gladius
Крупное обновление 10 декабря — то, что тоже должно быть в калькуляторе|Major December 10 update|12월 10일 대규모 업데이트|Großes Update vom 10. Dezember
Что изменилось в предыдущих обновлениях|Changes in earlier updates|이전 업데이트 변경 사항|Änderungen in früheren Updates
Переработан легендарный комплект Golden Tree Warden|Golden Tree Warden legendary set revised|Golden Tree Warden 전설 세트 개편|Legendäres Set Golden Tree Warden überarbeitet
Официальный патчноут 10 декабря в Steam ↗|Official December 10 patch notes on Steam ↗|12월 10일 공식 Steam 패치 노트 ↗|Offizielle Patchnotes vom 10. Dez. auf Steam ↗
Официальный патчноут 17 декабря в Steam ↗|Official December 17 patch notes on Steam ↗|12월 17일 공식 Steam 패치 노트 ↗|Offizielle Patchnotes vom 17. Dez. auf Steam ↗
Список изменений и предметов по патчам RaidDex ↗|RaidDex patch and item history ↗|RaidDex 패치 및 아이템 이력 ↗|RaidDex Patch- und Gegenstandsverlauf ↗
Карточка Red Lightning-Infused Hide ↗|Red Lightning-Infused Hide record ↗|Red Lightning-Infused Hide 정보 ↗|Eintrag Red Lightning-Infused Hide ↗
Подтверждённое · 17.12.2026|Confirmed · 17 Dec 2026|확인됨 · 2026.12.17|Bestätigt · 17.12.2026
Последнее обновление · 23 декабря 2026|Last update · 23 Dec 2026|마지막 업데이트 · 2026년 12월 23일|Letztes Update · 23. Dezember 2026
Все четыре рецепта подтверждены.|All four recipes are confirmed.|제작법 네 개가 모두 확인되었습니다.|Alle vier Rezepte sind bestätigt.
Вкладка объединяет то, что добавили в игру, и изменения, которые влияют на фарм, крафт, экипировку и расписание.|This section summarizes game additions affecting gathering, crafting, gear and schedules.|채집, 제작, 장비 및 일정에 영향을 주는 게임 업데이트를 안내합니다.|Dieser Bereich fasst Neuerungen für Sammeln, Herstellung, Ausrüstung und Zeitpläne zusammen.
Окно события: 22:00–24:00 по времени игрового сервера.|Event window: 22:00–24:00 server time.|이벤트 시간: 서버 기준 22:00~24:00.|Ereigniszeit: 22:00–24:00 Serverzeit.
Молниевые деревья теперь появляются в конфликтных каналах с 22:00 до 00:00 по локальному времени каждого сервера.|Thunderstruck trees now appear in conflict channels from 22:00 to 00:00 local server time.|번개 맞은 나무는 서버 현지 시간 22:00~00:00에 분쟁 채널에서 나타납니다.|Blitzbäume erscheinen nun von 22:00 bis 00:00 lokaler Serverzeit im Konfliktkanal.
Молния может поражать деревья только на конфликтных каналах.|Lightning can strike trees only in conflict channels.|번개는 분쟁 채널에서만 나무에 떨어집니다.|Blitze können Bäume nur im Konfliktkanal treffen.
Количество точек и гарантированный выход за одно событие не указаны в официальных заметках — калькулятор не показывает выдуманные цифры.|Official notes do not specify spawn count or guaranteed event yield; no invented figures are displayed.|공식 공지에서 생성 지점 수나 보장 수량을 명시하지 않아 임의 수치를 표시하지 않습니다.|Offizielle Hinweise nennen weder Spawnanzahl noch garantierten Ertrag; keine erfundenen Zahlen werden angezeigt.
Регионы появления: Алмазные берега, Руины Гилдана и Равнины Астрон. Поражённые деревья можно срубать ограниченное число раз; рядом появляются монстры, заряженные красной молнией — Lightning-Calling Wolf (уровни 50 и 79).|Regions: Diamond Shores, Gylden Ruins and Astron Plains. Struck trees have limited harvests; red-lightning monsters Lightning-Calling Wolf (levels 50 and 79) spawn nearby.|출현 지역: Diamond Shores, Gylden Ruins, Astron Plains. 번개 맞은 나무는 제한된 횟수만 벌목할 수 있으며 주변에 붉은 번개 몬스터 Lightning-Calling Wolf(50, 79레벨)가 등장합니다.|Regionen: Diamond Shores, Gylden Ruins und Astron Plains. Blitzbäume sind begrenzt abbaubar; rote Blitzmonster Lightning-Calling Wolf (Stufe 50/79) erscheinen in der Nähe.
— редкий материал с дерева, поражённого молнией. Не путай его с отдельным обычным предметом Thunderstruck Branch из категории Other.|— rare material from a lightning-struck tree. Distinct from the common Thunderstruck Branch in Other.|— 번개 맞은 나무의 희귀 재료. Other 분류의 일반 Thunderstruck Branch와 구분하세요.|— seltenes Material vom Blitzbaum. Nicht mit dem gewöhnlichen Thunderstruck Branch in Sonstiges verwechseln.
— эпический материал, выпадает с существ, заряженных красной молнией.|— epic material dropped by creatures infused with red lightning.|— 붉은 번개에 충전된 생물에게서 획득하는 영웅 재료.|— episches Material von Kreaturen mit rotem Blitz.
Старые компоненты удалены из четырёх рецептов. Теперь для изготовления используются Red Lightning-Infused Hide, Thunderstruck Branch, Superior Leather и Superior Textile.|Old components were removed from four recipes. Crafting now uses Red Lightning-Infused Hide, Thunderstruck Branch, Superior Leather and Superior Textile.|네 제작법의 기존 재료가 제거되었으며 이제 Red Lightning-Infused Hide, Thunderstruck Branch, Superior Leather, Superior Textile을 사용합니다.|Alte Komponenten wurden aus vier Rezepten entfernt. Jetzt werden Red Lightning-Infused Hide, Thunderstruck Branch, Superior Leather und Superior Textile benötigt.
Это состав базового рецепта; материалы для промежуточных стадий Superior Leather и Superior Textile калькулятор раскладывает по отдельным рецептам, если они есть в каталоге.|This is the base recipe; intermediate Superior Leather and Superior Textile are expanded into their own recipes when present in the catalog.|기본 제작법입니다. Superior Leather 및 Superior Textile의 중간 재료는 도감에 있는 경우 별도 제작법으로 계산됩니다.|Dies ist das Grundrezept; Zwischenmaterialien Superior Leather und Superior Textile werden in eigene Rezepte aufgelöst, sofern im Katalog vorhanden.
Wrathful Tyrant's Breath — Дыхание гневного тирана.|Wrathful Tyrant's Breath|Wrathful Tyrant's Breath|Wrathful Tyrant's Breath
Wrathful Tyrant's Roar — Рёв гневного тирана.|Wrathful Tyrant's Roar|Wrathful Tyrant's Roar|Wrathful Tyrant's Roar
Wrathful Tyrant's Tail — Хвост гневного тирана.|Wrathful Tyrant's Tail|Wrathful Tyrant's Tail|Wrathful Tyrant's Tail
Wrathful Tyrant's Wing — Крыло гневного тирана.|Wrathful Tyrant's Wing|Wrathful Tyrant's Wing|Wrathful Tyrant's Wing
Smithing Lv.1, стоимость каждого — 300 000 золота, станция Weapon Workbench или Blacksmith's Workbench. Tail, Roar и Breath требуют 30 Karshid's Fang, 30 Karshid's Horn, 40 Superior Ingot, 20 Superior Additive и 30 Immortal Heart. Wing использует 40 Superior Lumber вместо Superior Ingot; остальные компоненты такие же.|Smithing Lv.1; 300,000 gold each; Weapon Workbench or Blacksmith's Workbench. Tail, Roar and Breath require 30 Karshid's Fang, 30 Karshid's Horn, 40 Superior Ingot, 20 Superior Additive and 30 Immortal Heart. Wing replaces Ingot with 40 Superior Lumber.|Smithing Lv.1, 각각 300,000골드, Weapon Workbench 또는 Blacksmith's Workbench. Tail, Roar, Breath: Karshid's Fang 30, Karshid's Horn 30, Superior Ingot 40, Superior Additive 20, Immortal Heart 30. Wing은 Ingot 대신 Superior Lumber 40을 사용합니다.|Smithing Stufe 1, je 300.000 Gold; Weapon Workbench oder Blacksmith's Workbench. Tail, Roar und Breath: 30 Karshid's Fang, 30 Karshid's Horn, 40 Superior Ingot, 20 Superior Additive, 30 Immortal Heart. Wing ersetzt Ingot durch 40 Superior Lumber.
Для каждого добавлен отдельный предмет-рецепт; свитки выдаются за завершение Gylden Throne. Каждое оружие 80-го уровня имеет собственный легендарный Lunastone с Fire ATK 10–76, уже вставленный в предмет; камни разбираются в 45 Mysterious Lunar Fragment. В карточках оружия, справочнике классов и калькуляторе крафта новые варианты уже отражены.|Each has a recipe scroll rewarded by Gylden Throne. Each level-80 weapon has a built-in legendary Lunastone with Fire ATK 10–76; dismantling yields 45 Mysterious Lunar Fragment. Added to weapon cards, classes and crafting.|각 무기 제작법 두루마리는 Gylden Throne 완료 보상입니다. 80레벨 무기에는 Fire ATK 10~76 전설 Lunastone이 기본 장착되며 분해 시 Mysterious Lunar Fragment 45개를 얻습니다. 무기, 직업, 제작 도감에 추가했습니다.|Jede Waffe hat eine Rezeptrolle als Gylden-Throne-Belohnung. Jede Stufe-80-Waffe enthält einen legendären Lunastone mit Fire ATK 10–76; Zerlegung ergibt 45 Mysterious Lunar Fragment. Waffen-, Klassen- und Herstellungskatalog aktualisiert.
Dazzling Weapon Tempering Stone — 192 жетона Херсандера; Dazzling Armor Tempering Stone — 96 жетонов. Добавлены в справочник ресурсов, но пока не подключены к отдельному калькулятору заточки.|Dazzling Weapon Tempering Stone: 192 Hersander's Tokens; Armor: 96. Added to resource catalog, not yet integrated into the enhancement calculator.|Dazzling Weapon Tempering Stone: Hersander's Token 192개, Armor: 96개. 자원 도감에 추가했으나 강화 계산기에는 미반영입니다.|Dazzling Weapon Tempering Stone: 192 Hersander-Marken; Armor: 96. Im Ressourcenkatalog, noch nicht im Aufwertungsrechner.
Лимит веса Character Storage и Account Storage увеличен до 5 000 для каждого хранилища.|Character Storage and Account Storage weight limits increased to 5,000 each.|Character Storage 및 Account Storage 중량 한도가 각각 5,000으로 증가했습니다.|Gewichtslimits von Character Storage und Account Storage je auf 5.000 erhöht.
Вес Standard, Fine и Superior Archeum уменьшен вдвое.|Standard, Fine and Superior Archeum weight halved.|Standard, Fine, Superior Archeum의 무게가 절반으로 감소했습니다.|Gewicht von Standard, Fine und Superior Archeum halbiert.
Лимит покупки Emergency Repair Tools теперь сбрасывается ежедневно.|Emergency Repair Tools purchase limit now resets daily.|Emergency Repair Tools 구매 한도가 매일 초기화됩니다.|Kauflimit für Emergency Repair Tools wird täglich zurückgesetzt.
Потеря прочности экипировки при смерти уменьшена до одной трети прежнего значения.|Equipment durability loss on death reduced to one third.|사망 시 장비 내구도 감소량이 기존의 3분의 1로 줄었습니다.|Haltbarkeitsverlust bei Tod auf ein Drittel reduziert.
Оружие медленнее теряет прочность при парировании в PvP.|Weapons lose durability more slowly when parrying in PvP.|PvP 받아넘기기 시 무기 내구도가 더 천천히 감소합니다.|Waffen verlieren beim Parieren im PvP langsamer Haltbarkeit.
В Proving Grounds теперь можно сражаться с любыми игроками независимо от гильдии и группы.|Proving Grounds now allows combat against any player regardless of guild or party.|Proving Grounds에서 길드나 파티에 관계없이 모든 플레이어와 전투할 수 있습니다.|In Proving Grounds sind Kämpfe gegen alle Spieler unabhängig von Gilde oder Gruppe möglich.
В праздничной зоне Seaglass Harbor теперь можно подбирать и бросать снежки: 5 за взаимодействие, максимум 30 в день.|Seaglass Harbor festival snowballs: 5 per interaction, up to 30 per day.|Seaglass Harbor 축제 눈덩이: 상호작용당 5개, 하루 최대 30개.|Schneebälle in Seaglass Harbor: 5 je Interaktion, maximal 30 täglich.
Базовый сбор Wild Petals с Wildflowers увеличен до 4–6.|Base Wild Petals yield from Wildflowers increased to 4–6.|Wildflowers의 Wild Petals 기본 채집량이 4~6으로 증가했습니다.|Grundertrag von Wild Petals aus Wildflowers auf 4–6 erhöht.
Повышены EXP и золото с обычных/сильных/элитных врагов и обычных боссов; рейдовые боссы не затронуты.|Increased EXP and gold from normal/strong/elite enemies and regular bosses; raid bosses unchanged.|일반/강력/정예 적 및 일반 보스의 경험치와 골드가 증가했으며 레이드 보스는 변경되지 않았습니다.|EXP und Gold normaler/starker/Elitegegner und normaler Bosse erhöht; Raidbosse unverändert.
Снижена сложность сюжетного босса «Вечный кошмар — Цельтак»; улучшены звуки атак Каршида.|Reduced difficulty of the story boss Eternal Nightmare — Celtak; improved Karshid attack sounds.|스토리 보스 Eternal Nightmare — Celtak의 난도가 낮아지고 Karshid 공격 사운드가 개선되었습니다.|Schwierigkeit von Eternal Nightmare — Celtak reduziert; Angriffssounds von Karshid verbessert.
Добавлен четырёхместный рейд Каршид и цепочка заданий в Руинах Гилдана; появились первые четыре легендарных оружия Каршида и их рецепты.|Added the 4-player Karshid raid and Gylden Ruins quest chain; first four legendary weapons and recipes introduced.|4인 Karshid 레이드 및 Gylden Ruins 퀘스트 연계, 최초 전설 무기 4종과 제작법이 추가되었습니다.|4-Spieler-Raid Karshid und Gylden-Ruins-Questreihe hinzugefügt; erste vier legendäre Karshid-Waffen und Rezepte eingeführt.
Добавлены сложные рейды на 8 игроков с 35-го уровня, доски поручений на региональных боссов и призыв Rift Rancor.|Added hard 8-player raids from level 35, regional boss task boards and Rift Rancor summoning.|35레벨부터 8인 어려움 레이드, 지역 보스 의뢰 게시판, Rift Rancor 소환이 추가되었습니다.|Schwere 8-Spieler-Raids ab Stufe 35, regionale Bossaufträge und Rift-Rancor-Beschwörung hinzugefügt.
Добавлены Account Storage, общие жилищные объекты и верстаки мебели; праздничные задания и декор Seaglass Harbor.|Added Account Storage, shared housing objects, furniture workbenches, Seaglass Harbor festival quests and decor.|계정 창고, 공용 주거 물품, 가구 작업대, Seaglass Harbor 축제 퀘스트와 장식이 추가되었습니다.|Account Storage, gemeinsame Wohnobjekte, Möbelwerkbänke sowie Festquests und Dekor in Seaglass Harbor hinzugefügt.
Добавлены Meeting Stones у подземелий и крупных регионов для автоматического поиска группы.|Added Meeting Stones near dungeons and major regions for matchmaking.|던전 및 주요 지역에 자동 그룹 매칭 Meeting Stones가 추가되었습니다.|Meeting Stones bei Dungeons und großen Regionen zur Gruppensuche hinzugefügt.
Добавлены Store All, Favorite Friend и Block List; зелья больше не задерживают восстановление SP.|Added Store All, Favorite Friend and Block List; potions no longer delay SP recovery.|Store All, Favorite Friend, Block List가 추가되었으며 물약이 SP 회복을 더 이상 지연시키지 않습니다.|Store All, Favorite Friend und Block List hinzugefügt; Tränke verzögern SP-Regeneration nicht mehr.
Добавлены планер Waterspout Glider и рецепт; изменена скорость пикирования планеров.|Added Waterspout Glider and recipe; adjusted glider dive speed.|Waterspout Glider와 제작법이 추가되고 글라이더 급강하 속도가 변경되었습니다.|Waterspout Glider und Rezept hinzugefügt; Sturzfluggeschwindigkeit angepasst.
Появились Moonshadow Weapon/Armor Lunastones и рецепт Hereafter Stone; расширена разборка лунных камней.|Added Moonshadow Weapon/Armor Lunastones and Hereafter Stone recipe; expanded Lunastone dismantling.|Moonshadow Weapon/Armor Lunastone과 Hereafter Stone 제작법이 추가되고 Lunastone 분해가 확대되었습니다.|Moonshadow Weapon/Armor Lunastones und Hereafter-Stone-Rezept hinzugefügt; Zerlegung erweitert.
Уменьшена частота потери прочности оружия; окно экипировки, сумка и подсказки стали показывать номера слотов.|Reduced weapon durability loss frequency; gear window, bag and tooltips now show slot numbers.|무기 내구도 감소 빈도가 줄었으며 장비 창, 가방 및 툴팁에 슬롯 번호가 표시됩니다.|Häufigkeit des Waffenhaltbarkeitsverlusts gesenkt; Ausrüstung, Tasche und Tooltips zeigen Slotnummern.
Standard Leather и Standard Bonecraft теперь требуют по 6 исходных материалов вместо 15; добавлены 18 торговых наборов.|Standard Leather and Standard Bonecraft now require 6 raw materials rather than 15; added 18 trade packs.|Standard Leather 및 Standard Bonecraft의 원재료 요구량이 15에서 6으로 감소하고 교역품 18종이 추가되었습니다.|Standard Leather und Standard Bonecraft benötigen 6 statt 15 Rohstoffe; 18 Handelspakete ergänzt.
Wolf Molar, Crocodile Hide, Turtle Shell Fragment, Buffalo Horn и Mountain Goat Wool стали редкими; у рейдов разделены обычная и сложная сложности.|Wolf Molar, Crocodile Hide, Turtle Shell Fragment, Buffalo Horn and Mountain Goat Wool became rare; normal and hard raids separated.|Wolf Molar, Crocodile Hide, Turtle Shell Fragment, Buffalo Horn, Mountain Goat Wool이 희귀 등급으로 변경되었으며 일반/어려움 레이드가 분리되었습니다.|Wolf Molar, Crocodile Hide, Turtle Shell Fragment, Buffalo Horn und Mountain Goat Wool wurden selten; normale und schwere Raids getrennt.
XLGAMES подтвердило, что продолжит поддержку и развитие игры после реорганизации; команда планирует облегчить доступ к групповому контенту при меньшем онлайне.|XLGAMES confirmed continued game support and development after restructuring, with plans to improve group-content access at lower population.|XLGAMES는 조직 개편 후에도 게임 지원 및 개발을 지속하고 접속자가 적을 때 그룹 콘텐츠 접근성을 개선할 계획이라고 밝혔습니다.|XLGAMES bestätigte fortgesetzte Unterstützung und Entwicklung nach der Umstrukturierung sowie Pläne für besseren Gruppenzugang bei geringerer Spielerzahl.
Сводка основана на истории патчей; в калькулятор уже перенесены те изменения, которые непосредственно влияют на каталог, рецепты, расписание, торговлю и учёт ресурсов. Полный каталог всех игровых предметов и 333 рецептов ещё требует отдельного поэтапного импорта и проверки.|This summary uses patch history. Relevant catalog, recipe, schedule, trade and resource changes have been added. Full item coverage and all 333 recipes still require staged import and verification.|패치 이력 기반 요약입니다. 도감, 제작법, 일정, 무역, 자원 관리 변경을 반영했습니다. 전체 아이템과 333개 제작법은 단계적 가져오기 및 검증이 필요합니다.|Zusammenfassung anhand des Patchverlaufs. Relevante Katalog-, Rezept-, Zeitplan-, Handels- und Ressourcenänderungen wurden ergänzt. Vollständige Gegenstandsabdeckung und alle 333 Rezepte erfordern weiteren Import und Prüfung.
Планер «Водяной смерч» (Waterspout Glider):|Waterspout Glider:|Waterspout Glider:|Waterspout Glider:
легендарный планер 45-го уровня, инженерное дело, инженерный верстак, стоимость изготовления 60 000 золота. Рецепт и пять основных ингредиентов уже добавлены в каталог.|legendary level-45 glider, Engineering, Engineering Workbench, 60,000 gold crafting cost. Recipe and five main ingredients are in the catalog.|45레벨 전설 글라이더, 기계 제작, Engineering Workbench, 제작비 60,000골드. 제작법 및 주요 재료 5개를 도감에 추가했습니다.|legendärer Gleiter Stufe 45, Engineering, Engineering Workbench, Herstellungskosten 60.000 Gold. Rezept und fünf Hauptzutaten im Katalog.
новый четырёхместный рейд Gylden Throne в Руинах Гильдена; победа даёт материалы для легендарного оружия и планера.|new 4-player Gylden Throne raid in Gylden Ruins; rewards materials for legendary weapons and glider.|Gylden Ruins의 신규 4인 레이드 Gylden Throne. 전설 무기와 글라이더 재료를 보상합니다.|neuer 4-Spieler-Raid Gylden Throne in Gylden Ruins; Materialien für legendäre Waffen und Gleiter als Belohnung.
открыт путь из Руин Гильдена к логову; сражение связано с материалами для легендарного оружия и лёгкой брони.|route from Gylden Ruins to the lair opened; battle relates to legendary weapon and light armor materials.|Gylden Ruins에서 소굴로 가는 길이 열렸으며 전투는 전설 무기와 경갑 재료와 관련됩니다.|Weg von Gylden Ruins zur Höhle geöffnet; Kampf mit Materialien für legendäre Waffen und leichte Rüstung verbunden.
изменена скорость пикирования у всех моделей.|dive speed adjusted for all models.|모든 모델의 급강하 속도가 조정되었습니다.|Sturzfluggeschwindigkeit aller Modelle angepasst.
больше не занимают ячейку сумки и отображаются отдельно, как золото.|no longer occupy a bag slot and appear separately like gold.|가방 슬롯을 차지하지 않고 골드처럼 별도로 표시됩니다.|belegen keinen Taschenplatz mehr und werden wie Gold separat angezeigt.
В этом же обновлении улучшена визуальная среда Загробного мира (Hereafter), а для праздничной зоны добавлен снежный бой.|Hereafter visuals were improved and snowball fights added to the festival area.|Hereafter 시각 효과가 개선되고 축제 지역에 눈싸움이 추가되었습니다.|Hereafter-Umgebung visuell verbessert und Schneeballschlacht im Festgebiet hinzugefügt.
Тяжёлые заряженные удары. Атаки и защита накапливают Resolve, который расходуется на мощные приёмы.|Heavy charged attacks. Attacks and defense build Resolve for powerful techniques.|강력한 충전 공격. 공격과 방어로 Resolve를 쌓아 강력한 기술에 사용합니다.|Schwere aufgeladene Angriffe. Angriff und Verteidigung sammeln Resolve für starke Techniken.
Одноручный меч со щитом: отдельное дерево умений и защитно-контратакующий стиль.|One-handed sword and shield: separate skill tree and defensive counterattack style.|한손검과 방패: 별도 스킬 트리와 방어 및 반격 스타일.|Einhandschwert und Schild: eigener Fähigkeitsbaum und defensiver Konterstil.
Арбалет|Crossbow|석궁|Armbrust
Большой щит|Greatshield|대형 방패|Großschild
Посох жизненной силы|Vitality Staff|Vitality Staff|Vitalitätsstab
Хвост гневного тирана (Большой меч)|Wrathful Tyrant's Tail (Greatsword)|Wrathful Tyrant's Tail (대검)|Wrathful Tyrant's Tail (Großschwert)
Крыло гневного тирана (Длинный лук)|Wrathful Tyrant's Wing (Longbow)|Wrathful Tyrant's Wing (장궁)|Wrathful Tyrant's Wing (Langbogen)
Рёв гневного тирана (Боевой молот)|Wrathful Tyrant's Roar (Warhammer)|Wrathful Tyrant's Roar (전투 망치)|Wrathful Tyrant's Roar (Kriegshammer)
Дыхание гневного тирана (Волнорез-меч)|Wrathful Tyrant's Breath (Wavesword)|Wrathful Tyrant's Breath (Wavesword)|Wrathful Tyrant's Breath (Wavesword)
12 ноября скорректированы веса предметов, уровни экипировки, значения заточки и источники добычи; добавлен Broken Iron Fragment, который торговцы покупают за 10 000 золота.|Nov 12 adjusted item weights, equipment levels, enhancement values and sources; added Broken Iron Fragment, sold to vendors for 10,000 gold.|11월 12일 아이템 무게, 장비 레벨, 강화 수치, 획득처 조정. 상점 판매가 10,000골드인 Broken Iron Fragment 추가.|12. Nov.: Gegenstandsgewicht, Ausrüstungsstufen, Aufwertungswerte und Quellen angepasst; Broken Iron Fragment für 10.000 Gold Händlerverkauf hinzugefügt.
17 ноября переработаны рецепты промежуточных материалов: убраны некоторые лут-компоненты и Sweetgrass Powder, стоимость обработки стала 125 золота; изменены цены продажи и редкость предметов, добавлена разборка лунных камней.|Nov 17 revised intermediate recipes: removed some loot components and Sweetgrass Powder; processing now costs 125 gold, sell prices and rarities adjusted, Lunastone dismantling added.|11월 17일 중간 재료 제작법 개편: 일부 전리품 재료 및 Sweetgrass Powder 제거, 가공 비용 125골드, 판매가와 희귀도 조정, Lunastone 분해 추가.|17. Nov.: Zwischenrezepte überarbeitet, einige Beutekomponenten und Sweetgrass Powder entfernt; Verarbeitung 125 Gold, Verkaufspreise und Seltenheiten angepasst, Lunastone-Zerlegung ergänzt.
7 ноября увеличен лимит веса склада с 200 до 1 000; исправлены цены Watcher's Bowstring, отдельные задания, зоны и достижения.|Nov 7 raised storage weight limit from 200 to 1,000; corrected Watcher's Bowstring prices and selected quests, zones and achievements.|11월 7일 창고 중량 한도 200에서 1,000으로 증가, Watcher's Bowstring 가격과 일부 퀘스트, 지역, 업적 수정.|7. Nov.: Lagergewichtslimit von 200 auf 1.000 erhöht; Preise von Watcher's Bowstring sowie einzelne Quests, Zonen und Erfolge korrigiert.
Meeting Stones получили постоянную подсветку; при перемещении предметов в Storage автоматически выбирается максимально возможное количество.|Meeting Stones are permanently highlighted; storage transfers default to the maximum possible quantity.|Meeting Stones가 항상 강조 표시되며 창고 이동 시 가능한 최대 수량이 자동 선택됩니다.|Meeting Stones dauerhaft hervorgehoben; beim Lagern wird automatisch die maximal mögliche Menge ausgewählt.
Novella, запускающая зимний фестиваль, теперь видна персонажам с жильём; исправлена повторная доступность объекта сопоставления рейда Каршида.|Novella, who starts the winter festival, is visible to characters with housing; Karshid raid matchmaking object availability fixed.|겨울 축제를 시작하는 Novella가 주택 보유 캐릭터에게 표시되며 Karshid 레이드 매칭 오브젝트 재이용 문제가 수정되었습니다.|Novella, die das Winterfest startet, ist für Charaktere mit Wohnsitz sichtbar; erneute Verfügbarkeit des Karshid-Matchingobjekts korrigiert.
Overpower больше не требует накопленных стаков и получил перезарядку 30 секунд; Tempest накладывает Poison; Unbound Might сбрасывает перезарядку Overpower.|Overpower no longer requires stacks and has a 30-second cooldown; Tempest applies Poison; Unbound Might resets Overpower cooldown.|Overpower의 중첩 요구 조건이 제거되고 재사용 대기시간 30초가 적용됩니다. Tempest는 Poison을 부여하며 Unbound Might는 Overpower 재사용 대기시간을 초기화합니다.|Overpower benötigt keine Stapel mehr und hat 30 Sekunden Abklingzeit; Tempest verursacht Poison; Unbound Might setzt Overpower zurück.
Воин получил третье оружие Gladius (меч и щит); добавлены создание женского персонажа-воина, бесплатная смена внешности/пола на ограниченный срок и обмен кодами внешности.|Warrior received Gladius (sword and shield), female Warrior creation, limited-time free appearance/gender changes and appearance code sharing.|전사 세 번째 무기 Gladius(검과 방패), 여성 전사 생성, 기간 한정 무료 외형/성별 변경, 외형 코드 공유가 추가되었습니다.|Krieger erhält Gladius (Schwert und Schild), weibliche Charaktererstellung, zeitlich begrenzte kostenlose Aussehen-/Geschlechtsänderung und Austausch von Aussehenscodes.
Добавлен Tri-Color Snow Specimen Box; изменены награды Princess in the Forest, увеличено золото из сундуков и мест осмотра.|Added Tri-Color Snow Specimen Box; Princess in the Forest rewards changed; more gold from chests and inspection sites.|Tri-Color Snow Specimen Box 추가, Princess in the Forest 보상 변경, 상자와 조사 지점 골드 증가.|Tri-Color Snow Specimen Box hinzugefügt; Belohnungen von Princess in the Forest angepasst; mehr Gold aus Truhen und Untersuchungsorten.
Добавлены Garden Crop Delivery и Rare Crop Delivery, а также Small Nutritious Garden Crate у Хиллера; лимит Standard Rental Deed — 60 в месяц.|Added Garden Crop Delivery, Rare Crop Delivery and Hiller's Small Nutritious Garden Crate; Standard Rental Deed limit 60 per month.|Garden Crop Delivery, Rare Crop Delivery, Hiller의 Small Nutritious Garden Crate 추가. Standard Rental Deed 월 한도 60개.|Garden Crop Delivery, Rare Crop Delivery und Hillers Small Nutritious Garden Crate hinzugefügt; Limit für Standard Rental Deed 60 pro Monat.
Исправлены препятствующие прохождению ошибки заданий и лестниц; добавлены праздничные наряды и копирование имени персонажа.|Fixed quest and ladder progression blockers; added festive outfits and character-name copying.|진행을 막는 퀘스트 및 사다리 오류 수정, 축제 의상과 캐릭터 이름 복사 기능 추가.|Fortschrittsblockierende Quest- und Leiterfehler behoben; Festkleidung und Kopieren von Charakternamen hinzugefügt.
На малых/средних/больших участках помещается 10/15/20 садов; полностью выросшие культуры дают примерно втрое больше урожая, повреждённые насекомыми — примерно вдвое.|Small/medium/large plots fit 10/15/20 gardens; fully grown crops yield roughly triple and insect-damaged crops roughly double.|소형/중형/대형 부지에는 정원 10/15/20개를 배치할 수 있습니다. 완전 성장 작물은 약 3배, 해충 피해 작물은 약 2배 수확합니다.|Kleine/mittlere/große Grundstücke fassen 10/15/20 Gärten; ausgewachsene Pflanzen bringen etwa dreifachen, insektenbeschädigte etwa doppelten Ertrag.
При отправке Whisper без получателя появляется предупреждение; меню поддержки ведёт на новую страницу, подсказки управления транспортом и глайдерами показываются 4 секунды.|Whisper without a recipient shows a warning; support menu links to a new page; vehicle and glider control hints last 4 seconds.|수신자 없이 Whisper를 보내면 경고가 표시되고 지원 메뉴는 새 페이지로 이동합니다. 탈것 및 글라이더 조작 안내는 4초간 표시됩니다.|Whisper ohne Empfänger zeigt eine Warnung; Supportmenü führt auf neue Seite; Fahrzeug- und Gleiterhinweise erscheinen 4 Sekunden.
Увеличены вместимости рюкзаков; саженцы и урожай можно выставлять на Marketplace; появились новые миссии компаний и задания для Равнин Астрон.|Increased bag capacity; seedlings and crops can be listed on Marketplace; new company missions and Astron Plains quests added.|가방 용량 증가, Marketplace에 묘목 및 수확물 등록 가능, 회사 임무와 Astron Plains 퀘스트 추가.|Taschenkapazitäten erhöht; Setzlinge und Ernte auf dem Marketplace handelbar; neue Firmenmissionen und Astron-Plains-Quests.
Это отдельный пласт изменений 10 декабря, не патч 17 декабря. Детали торговых правил и рейда добавлены в обзор, но точные маршруты и таблицы наград требуют отдельной сверки.|These are December 10 changes, not the December 17 patch. Trade and raid details are summarized, while exact routes and rewards require separate verification.|12월 17일이 아닌 12월 10일 변경 사항입니다. 무역 및 레이드 규칙을 요약했으며 정확한 경로와 보상은 별도 확인이 필요합니다.|Dies sind Änderungen vom 10., nicht vom 17. Dezember. Handels- und Raiddetails sind zusammengefasst; genaue Routen und Belohnungen müssen separat geprüft werden.
в патче добавлен Berserk Buff; Snow-Covered связан с праздничными снежками.|Berserk Buff was added; Snow-Covered is associated with festival snowballs.|Berserk Buff가 추가되었으며 Snow-Covered는 축제 눈덩이와 관련됩니다.|Berserk Buff hinzugefügt; Snow-Covered gehört zu den Festschneebällen.
добавлены фото-профили из игровых селфи и статусные сообщения; внешний вид можно передавать другим игрокам кодом.|added profile photos from in-game selfies and status messages; appearance can be shared by code.|게임 셀카 프로필 사진 및 상태 메시지 추가, 코드로 외형 공유 가능.|Profilbilder aus Spielselfies und Statusmeldungen hinzugefügt; Aussehen per Code teilbar.
повышен урон ряда навыков Большого меча и Боевого молота, но увеличен расход SP; снижен урон навыков в PvP для всех классов. Процентные характеристики лунных камней теперь правильно отображаются как проценты (сами значения не изменены).|increased damage and SP costs for several Greatsword and Warhammer skills; reduced PvP skill damage for all classes. Lunastone percentage stats display correctly; values unchanged.|일부 대검 및 전투 망치 스킬 피해와 SP 소비 증가, 모든 직업 PvP 스킬 피해 감소. Lunastone 백분율 능력치는 올바르게 표시되며 수치는 변경되지 않았습니다.|Schaden und SP-Kosten mehrerer Großschwert- und Hammerfähigkeiten erhöht; PvP-Fähigkeitenschaden aller Klassen gesenkt. Lunastone-Prozentwerte korrekt angezeigt, Werte unverändert.
попадание Lightning Rush теперь даёт стаки Thrill of the Hunt.|Lightning Rush hits now grant Thrill of the Hunt stacks.|Lightning Rush 적중 시 Thrill of the Hunt 중첩을 부여합니다.|Lightning-Rush-Treffer geben jetzt Thrill-of-the-Hunt-Stapel.
появилось общее хранилище аккаунта и совместное использование жилищных участков на уровне аккаунта; расширены функции автоматического подбора группы.|added shared account storage and account-wide housing plots; expanded automatic matchmaking.|계정 공용 창고와 계정 내 주거 부지 공유 추가, 자동 그룹 매칭 확대.|Gemeinsames Kontolager und accountweite Wohngrundstücke hinzugefügt; automatische Gruppensuche erweitert.
при изученном Cleaving Art Fatal Cleave расходует 8% максимального HP вместо 10%.|with Cleaving Art learned, Fatal Cleave consumes 8% of maximum HP instead of 10%.|Cleaving Art 습득 시 Fatal Cleave의 최대 HP 소비량이 10%에서 8%로 감소합니다.|Bei erlerntem Cleaving Art verbraucht Fatal Cleave 8% statt 10% maximaler HP.
с собственными боевыми чертами; снято ограничение на экипировку Gladius. Также появилась возможность выбрать женского персонажа и временно бесплатно изменить внешность/пол уже созданного персонажа.|with its own combat features; Gladius equipment restriction removed. Female character option and temporary free appearance/gender changes also introduced.|독자 전투 특성을 가지며 Gladius 장비 제한을 해제했습니다. 여성 캐릭터 선택 및 기존 캐릭터 외형/성별 기간 한정 무료 변경도 추가되었습니다.|mit eigenen Kampfeigenschaften; Gladius-Ausrüstungsbeschränkung aufgehoben. Weibliche Charaktere und zeitlich begrenzte kostenlose Aussehens-/Geschlechtsänderung ergänzt.
снижено уменьшение урона от Untouchable Veil; условие получения эффекта изменено на применение Flaming Blossom.|Untouchable Veil provides less damage reduction; activation condition changed to using Flaming Blossom.|Untouchable Veil 피해 감소가 하향되고 효과 조건이 Flaming Blossom 사용으로 변경되었습니다.|Schadensreduktion durch Untouchable Veil gesenkt; Auslösebedingung auf Flaming Blossom geändert.
стадии Meteor Hammer теперь набираются раньше при начале зарядки; Masterpiece можно получить попаданием Charge Stage 2 или Blue Flame. Surging Heat и Canned Heat дают защиту от ошеломления и снижение урона. Thundering Hurl получил перезарядку 60 секунд без требования стаков; попадания Resonating Strike могут её сбросить.|Meteor Hammer stages build earlier during charge; Masterpiece can trigger on Charge Stage 2 or Blue Flame hits. Surging Heat and Canned Heat protect from stagger and reduce damage. Thundering Hurl has 60-second cooldown without stacks; Resonating Strike hits can reset it.|Meteor Hammer 단계 축적이 충전 초기에 시작됩니다. Charge Stage 2 또는 Blue Flame 적중으로 Masterpiece 획득 가능. Surging Heat와 Canned Heat는 경직 방지 및 피해 감소. Thundering Hurl은 중첩 없이 재사용 대기시간 60초이며 Resonating Strike 적중으로 초기화될 수 있습니다.|Meteor-Hammer-Stufen bauen früher beim Laden auf; Masterpiece durch Treffer von Charge Stage 2 oder Blue Flame möglich. Surging Heat und Canned Heat schützen vor Taumeln und reduzieren Schaden. Thundering Hurl hat 60 Sekunden Abklingzeit ohne Stapel; Resonating-Strike-Treffer können zurücksetzen.
торговля автоматически завершается после продажи всех товаров; если телега уничтожена или отъехать от неё более чем на 200 м, торговля отменяется и груз теряется; после смерти есть 5 минут, чтобы вернуться к телеге. Обработанные сельхозтовары стали продаваться дороже.|trade ends after all goods are sold. If the wagon is destroyed or you move over 200 m away, trade is canceled and cargo lost; after death you have 5 minutes to return. Processed farm goods sell for more.|모든 상품 판매 후 무역 자동 종료. 마차가 파괴되거나 200m 이상 떨어지면 무역 취소 및 화물 손실. 사망 후 5분 내 마차 복귀 가능. 가공 농산물 판매가 상승.|Handel endet nach Verkauf aller Waren. Bei zerstörtem Wagen oder mehr als 200 m Entfernung wird Handel abgebrochen und Fracht geht verloren; nach Tod 5 Minuten zur Rückkehr. Verarbeitete Agrarwaren erzielen höhere Preise.
увеличено количество золота в точках исследования и сундуках; добавлен Tri-Color Snow Specimen Box за событие Princess in the Forest; Hersander’s Token теперь отображается отдельно от сумки, как золото.|more gold at exploration points and chests; Tri-Color Snow Specimen Box added to Princess in the Forest; Hersander's Token appears separately like gold.|탐사 지점 및 상자 골드 증가, Princess in the Forest에 Tri-Color Snow Specimen Box 추가. Hersander's Token은 골드처럼 가방과 별도로 표시됩니다.|Mehr Gold an Erkundungspunkten und in Truhen; Tri-Color Snow Specimen Box zu Princess in the Forest ergänzt. Hersander's Token wird wie Gold separat angezeigt.
ускорено продолжение Rushing Tide, добавлено окно уклонения; Nebe's Might действует 8 вместо 6 секунд; добавлены Forced Breakthrough и Pale Edge с перезарядкой 25 секунд.|Rushing Tide follow-up accelerated and dodge window added; Nebe's Might lasts 8 instead of 6 seconds; Forced Breakthrough and Pale Edge added with 25-second cooldown.|Rushing Tide 후속 공격이 빨라지고 회피 구간이 추가되었습니다. Nebe's Might 지속시간 6초에서 8초로 증가, Forced Breakthrough 및 Pale Edge 추가(재사용 대기시간 25초).|Rushing Tide Folgeangriff beschleunigt, Ausweichfenster hinzugefügt; Nebe's Might dauert 8 statt 6 Sekunden; Forced Breakthrough und Pale Edge mit 25 Sekunden Abklingzeit ergänzt.
Руда и металлические заготовки для кузнечного дела и других рецептов.|Ores and metal stock for smithing and other recipes.|대장 제작 및 기타 제작법에 사용하는 광석 및 금속 재료.|Erze und Metallrohlinge für Schmiedekunst und weitere Rezepte.
Каменные и кристаллические материалы для изготовления и улучшения предметов.|Stone and crystal materials for crafting and improving items.|아이템 제작과 개선에 사용하는 돌 및 결정 재료.|Stein- und Kristallmaterialien für Herstellung und Verbesserung.
Магические материалы, применяемые в рецептах и улучшении экипировки.|Magical materials used in crafting and equipment upgrades.|제작 및 장비 개선에 사용하는 마법 재료.|Magische Materialien für Rezepte und Ausrüstungsverbesserung.
Материалы животного происхождения для ремесленных рецептов.|Animal-derived crafting materials.|동물에게서 획득하는 제작 재료.|Tierische Handwerksmaterialien.
Компоненты для переработки и повышения уровня материалов.|Components for processing and upgrading materials.|재료 가공 및 등급 향상에 필요한 구성품.|Komponenten für Verarbeitung und Materialaufwertung.
Дерево и обработанные древесные материалы для ремесла и строительства.|Wood and processed timber for crafting and construction.|제작과 건설에 사용하는 나무 및 가공 목재.|Holz und verarbeitetes Holz für Handwerk und Bau.
Кожаные материалы для изготовления экипировки и других предметов.|Leather materials for crafting equipment and other items.|장비 및 기타 아이템 제작용 가죽 재료.|Ledermaterialien zur Herstellung von Ausrüstung und weiteren Gegenständen.
Текстильные материалы для пошива и изготовления предметов.|Textiles for tailoring and item crafting.|재봉 및 아이템 제작용 직물.|Textilien für Schneiderei und Herstellung.
Предметы, получаемые с животных, монстров или боссов; точный источник зависит от конкретного предмета.|Drops from animals, monsters or bosses; exact sources depend on the item.|동물, 몬스터, 보스에서 획득하며 정확한 획득처는 아이템에 따라 다릅니다.|Beute von Tieren, Monstern oder Bossen; genaue Quelle abhängig vom Gegenstand.
Редкие компоненты, связанные с наградами за боссов и рейды.|Rare components associated with boss and raid rewards.|보스 및 레이드 보상과 관련된 희귀 재료.|Seltene Komponenten aus Boss- und Raidbelohnungen.
Элементы защитной экипировки. Смотри материал, тип слота и редкость.|Protective gear; check material, slot and rarity.|방어 장비입니다. 재질, 슬롯, 희귀도를 확인하세요.|Schutzausrüstung; Material, Slot und Seltenheit prüfen.
Оружие с собственными требованиями, параметрами и классовой привязкой, если она подтверждена.|Weapons with individual requirements, stats and verified class associations.|개별 요구 조건 및 능력치와 확인된 직업 연계가 있는 무기.|Waffen mit eigenen Anforderungen, Werten und bestätigter Klassenzuordnung.
Зелья, еда и другие предметы с временными или одноразовыми эффектами.|Potions, food and other temporary or single-use effects.|물약, 음식 및 일시적 또는 일회성 효과 아이템.|Tränke, Essen und weitere zeitlich begrenzte oder einmalige Effekte.
Материалы, применяемые для усиления и заточки экипировки.|Materials for improving and tempering equipment.|장비 개선 및 강화 재료.|Materialien für Ausrüstungsverbesserung und Aufwertung.
Приготовленные блюда и ингредиенты для кулинарии.|Prepared food and cooking ingredients.|요리 및 요리 재료.|Zubereitete Gerichte und Kochzutaten.
Чертежи для строительства, мебели и производственных объектов.|Blueprints for building, furniture and production objects.|건설, 가구, 생산 시설 설계도.|Baupläne für Gebäude, Möbel und Produktionsobjekte.
Ресурсы, используемые при строительстве и улучшении жилья.|Resources for building and improving housing.|주택 건설 및 개선 자원.|Ressourcen für Bau und Verbesserung von Wohnhäusern.
Станки и рабочие станции для ремесленных профессий.|Workbenches and stations for crafting professions.|제작 전문 기술용 작업대 및 시설.|Werkbänke und Stationen für Handwerksberufe.
Предметы обстановки и декора для дома.|Furniture and home decorations.|주택 가구 및 장식.|Möbel und Wohndekoration.
Упакованные грузы, ящики и наборы для торговых перевозок.|Packed cargo, crates and sets for trade deliveries.|무역 배송용 포장 화물, 상자 및 세트.|Gepackte Fracht, Kisten und Sets für Handelslieferungen.
Игровой предмет из каталога ArcheAge Chronicles.|Game item from the ArcheAge Chronicles catalog.|ArcheAge Chronicles 도감 아이템.|Spielgegenstand aus dem ArcheAge-Chronicles-Katalog.
Волки|Wolves|늑대|Wölfe
Аллигаторовые черепахи|Alligator turtles|악어거북|Alligatorschildkröten
Медведи и полевые боссы|Bears and field bosses|곰 및 필드 보스|Bären und Feldbosse
Буйволы|Buffaloes|물소|Büffel
Крокодилы|Crocodiles|악어|Krokodile
Горные козлы|Mountain goats|산양|Bergziegen
Алмазные берега|Diamond Shores|Diamond Shores|Diamond Shores
Руины Гилдана|Gylden Ruins|Gylden Ruins|Gylden Ruins
Равнины Астрон|Astron Plains|Astron Plains|Astron Plains
Волки и медведи|Wolves and bears|늑대와 곰|Wölfe und Bären
Аллигаторовые черепахи и крокодилы|Alligator turtles and crocodiles|악어거북과 악어|Alligatorschildkröten und Krokodile
Аметистовая жила и боссы загробного мира|Amethyst Vein and Hereafter bosses|Amethyst Vein 및 Hereafter 보스|Amethyst Vein und Hereafter-Bosse
Звёздный метеорит и боссы загробного мира|Star Meteor and Hereafter bosses|Star Meteor 및 Hereafter 보스|Star Meteor und Hereafter-Bosse
Дерево Blushpetal и боссы загробного мира|Blushpetal Tree and Hereafter bosses|Blushpetal Tree 및 Hereafter 보스|Blushpetal Tree und Hereafter-Bosse
Вечерний колокольчик и боссы загробного мира|Evening Dew Bellflower and Hereafter bosses|Evening Dew Bellflower 및 Hereafter 보스|Evening Dew Bellflower und Hereafter-Bosse
Дерево Goldroot|Goldroot Tree|Goldroot Tree|Goldroot Tree
Алмазные берега (Meadow Wolf, Alpha Wolf), Руины Гилдана (Forest Incisor), Ferrous Ravine (Fierce Wolf).|Diamond Shores (Meadow Wolf, Alpha Wolf), Gylden Ruins (Forest Incisor), Ferrous Ravine (Fierce Wolf).|Diamond Shores(Meadow Wolf, Alpha Wolf), Gylden Ruins(Forest Incisor), Ferrous Ravine(Fierce Wolf).|Diamond Shores (Meadow Wolf, Alpha Wolf), Gylden Ruins (Forest Incisor), Ferrous Ravine (Fierce Wolf).
Добыча с волков; также награды некоторых торговых перевозок.|Wolf drops; also rewards from certain trade deliveries.|늑대 전리품 및 일부 무역 배송 보상.|Wolfsbeute; auch Belohnungen bestimmter Handelslieferungen.
Затерянная рыбацкая деревня (Giant Alligator Turtle); дворец Гилденлорда (Prince of the Ruins); Central Wetlands.|Lost Fishing Village (Giant Alligator Turtle); Gyldenlord Palace (Prince of the Ruins); Central Wetlands.|Lost Fishing Village(Giant Alligator Turtle), Gyldenlord Palace(Prince of the Ruins), Central Wetlands.|Lost Fishing Village (Giant Alligator Turtle); Gyldenlord Palace (Prince of the Ruins); Central Wetlands.
Добыча с черепах; также торговые маршруты.|Turtle drops; also trade routes.|거북 전리품 및 무역 경로 보상.|Schildkrötenbeute; auch Handelsrouten.
Алмазные берега (Great Wild Bear); Gloam Ruins, Fell Woods, Central Wetlands.|Diamond Shores (Great Wild Bear); Gloam Ruins, Fell Woods, Central Wetlands.|Diamond Shores(Great Wild Bear), Gloam Ruins, Fell Woods, Central Wetlands.|Diamond Shores (Great Wild Bear); Gloam Ruins, Fell Woods, Central Wetlands.
Добыча с указанных боссов; некоторые торговые перевозки в пост Наблюдателей.|Listed boss drops; some trade deliveries to the Watchers' post.|표시된 보스 전리품 및 Watchers 교역소 일부 배송 보상.|Beute der genannten Bosse; einige Handelslieferungen zum Watchers-Posten.
Руины Гилдана и Равнины Астрон, также Mistwind Plateau.|Gylden Ruins and Astron Plains; also Mistwind Plateau.|Gylden Ruins, Astron Plains 및 Mistwind Plateau.|Gylden Ruins und Astron Plains, auch Mistwind Plateau.
Добыча с буйволов. Дополнительно — награды некоторых маршрутов в Seaglass Harbor.|Buffalo drops; also selected trade routes to Seaglass Harbor.|물소 전리품 및 Seaglass Harbor 일부 무역 경로 보상.|Büffelbeute; zusätzlich einige Routen nach Seaglass Harbor.
Алмазные берега (Fierce Crocodile), Руины Гилдана (обычные и голодные крокодилы), Central Wetlands.|Diamond Shores (Fierce Crocodile), Gylden Ruins (regular and hungry crocodiles), Central Wetlands.|Diamond Shores(Fierce Crocodile), Gylden Ruins(일반 및 굶주린 악어), Central Wetlands.|Diamond Shores (Fierce Crocodile), Gylden Ruins (normale und hungrige Krokodile), Central Wetlands.
Добыча с крокодилов; также награды ряда перевозок в Jubilant Village.|Crocodile drops; also some deliveries to Jubilant Village.|악어 전리품 및 Jubilant Village 일부 배송 보상.|Krokodilbeute; auch Belohnungen einiger Lieferungen nach Jubilant Village.
Равнины Астрон (34–36 ур.), Руины Гилдана (20 ур.); также Cliffs of Avarice.|Astron Plains (levels 34–36), Gylden Ruins (level 20); also Cliffs of Avarice.|Astron Plains(34~36레벨), Gylden Ruins(20레벨), Cliffs of Avarice.|Astron Plains (Stufe 34–36), Gylden Ruins (Stufe 20), auch Cliffs of Avarice.
Добыча с козлов; часть торговых грузов в Stargazer тоже даёт шерсть.|Goat drops; some trade cargoes to Stargazer also yield wool.|산양 전리품 및 Stargazer 일부 교역품 보상.|Ziegenbeute; einige Handelsfrachten nach Stargazer liefern ebenfalls Wolle.
Порог загробного мира (Hereafter Threshold). В частности, Голиус и другие боссы уровня 40; сверяй доступность.|Hereafter Threshold, including Golius and other level-40 bosses; check availability.|Hereafter Threshold: Golius 및 기타 40레벨 보스. 획득 가능성을 확인하세요.|Hereafter Threshold, unter anderem Golius und andere Bosse der Stufe 40; Verfügbarkeit prüfen.
Редкая жила Amethyst Vein; добыча также у боссов указанной области.|Rare Amethyst Vein node; also drops from bosses in the area.|희귀 Amethyst Vein 채집 지점 및 해당 지역 보스 전리품.|Seltene Amethyst Vein; auch Beute von Bossen im Gebiet.
Объекты Star Meteor (метеорит); добыча также у боссов указанной области.|Star Meteor nodes; also drops from bosses in the area.|Star Meteor 채집 지점 및 해당 지역 보스 전리품.|Star-Meteor-Knoten; auch Beute von Bossen im Gebiet.
Редкое дерево Blushpetal Tree; дополнительно награда Dream Come True и добыча с ряда боссов.|Rare Blushpetal Tree; also Dream Come True reward and certain boss drops.|희귀 Blushpetal Tree, Dream Come True 보상 및 일부 보스 전리품.|Seltener Blushpetal Tree; zusätzlich Dream-Come-True-Belohnung und bestimmte Bossbeute.
Сбор у Evening Dew Bellflower; также добыча с боссов.|Gather Evening Dew Bellflower; also boss drops.|Evening Dew Bellflower 채집 및 보스 전리품.|Evening Dew Bellflower sammeln; auch Bossbeute.
Редкое дерево; точную доступную локацию в текущей версии ещё нужно сверить.|Rare tree; exact accessible location still needs verification in the current version.|희귀 나무. 현재 버전의 정확한 접근 가능 위치는 확인이 필요합니다.|Seltener Baum; genauer zugänglicher Ort muss für die aktuelle Version noch geprüft werden.
Сбор у Goldroot Tree.|Gather from Goldroot Tree.|Goldroot Tree에서 채집.|Am Goldroot Tree sammeln.
Зоны с волками и медведями; точные лучшие точки нужно сверить.|Areas with wolves and bears; best spots still need verification.|늑대와 곰이 출현하는 지역. 최적 위치는 확인이 필요합니다.|Gebiete mit Wölfen und Bären; beste Orte müssen noch geprüft werden.
Разделка животных — охотничий нож.|Animal butchering — hunting knife.|동물 해체 — 사냥용 칼.|Tiere zerlegen — Jagdmesser.
Скопления черепах и крокодилов; не путать с одноимённым квестовым предметом.|Turtle and crocodile clusters; distinct from the identically named quest item.|거북 및 악어 밀집 지역. 같은 이름의 퀘스트 아이템과 구분하세요.|Schildkröten- und Krokodilgruppen; nicht mit gleichnamigem Questgegenstand verwechseln.
Разделка животных.|Animal butchering.|동물 해체.|Tiere zerlegen.
Эпическая шкура с существ, заряженных красной молнией; монстры появляются рядом с деревьями, поражёнными молнией.|Epic hide from red-lightning creatures spawning near thunderstruck trees.|번개 맞은 나무 주변에 출현하는 붉은 번개 생물의 영웅 가죽.|Epische Haut von roten Blitzkreaturen nahe Blitzbäumen.
Редкая ветвь с дерева, поражённого молнией. Событие проходит на конфликтных каналах с 22:00 до 24:00 по времени сервера.|Rare branch from thunderstruck trees. Event runs 22:00–24:00 server time in conflict channels.|번개 맞은 나무의 희귀 가지. 분쟁 채널에서 서버 시간 22:00~24:00 이벤트.|Seltener Ast vom Blitzbaum. Ereignis 22:00–24:00 Serverzeit im Konfliktkanal.
Снежок для праздничной зоны. Можно назначить в Utility Pouch и бросить в направлении взгляда; накладывает Snow-Covered.|Festival snowball. Assign to Utility Pouch and throw in the direction you face; applies Snow-Covered.|축제 눈덩이. Utility Pouch에 지정하여 바라보는 방향으로 던지며 Snow-Covered를 부여합니다.|Festschneeball. In Utility Pouch legen und in Blickrichtung werfen; verursacht Snow-Covered.
Декоративный предмет для размещения на стене дома; добавлен 17.12.2026.|Home wall decoration added December 17, 2026.|2026년 12월 17일 추가된 주택 벽 장식.|Wanddekoration für Wohnhäuser, hinzugefügt am 17.12.2026.
Эпический лунный камень для аксессуаров. На 18.12.2026 подтверждены свойства и разборка, но не подтверждены источник получения и рецепт.|Epic accessory Lunastone. As of Dec 18, 2026, stats and dismantling are verified, but source and recipe are not.|영웅 장신구 Lunastone. 2026년 12월 18일 기준 수치 및 분해는 확인되었으나 획득처와 제작법은 미확인입니다.|Epischer Zubehör-Lunastone. Stand 18.12.2026: Werte und Zerlegung bestätigt, Quelle und Rezept nicht bestätigt.
Предмет из мира игры, который торговцы покупают за 10 000 золота. Получается с ряда противников и при разделке некоторых животных.|World item sold to vendors for 10,000 gold. Obtained from certain enemies and animal butchering.|상점 판매가 10,000골드인 월드 아이템. 일부 적 및 동물 해체로 획득합니다.|Weltgegenstand mit Händlerverkaufspreis 10.000 Gold. Von bestimmten Gegnern und beim Zerlegen von Tieren erhältlich.
Продаётся у Хиллера в жилом районе Seaglass Harbor: 1 раз, за 1 000 000 золота при необходимом ранге. При использовании добавляет 2 маленьких питательных сада в Housing Storage.|Sold by Hiller in Seaglass Harbor housing area once for 1,000,000 gold at the required rank. Use adds 2 small nutritious gardens to Housing Storage.|Seaglass Harbor 주거 지역 Hiller가 요구 등급 충족 시 1회 1,000,000골드에 판매합니다. 사용하면 Housing Storage에 작은 영양 정원 2개를 추가합니다.|Einmalig bei Hiller im Wohngebiet Seaglass Harbor für 1.000.000 Gold bei erforderlichem Rang. Nutzung fügt Housing Storage zwei kleine nahrhafte Gärten hinzu.
Торговый товар Синдиката Ястреба Тени. Упаковка: 200 золота и по одному Blue Eye, Green Eye, Red Eyeball и Blank Trade Certificate. Базовая стоимость 36 000; срок действия 24 часа.|Shadow Hawk Syndicate trade good. Packing: 200 gold plus one Blue Eye, Green Eye, Red Eyeball and Blank Trade Certificate. Base value 36,000; expires in 24 hours.|Shadow Hawk Syndicate 교역품. 포장 비용 200골드 및 Blue Eye, Green Eye, Red Eyeball, Blank Trade Certificate 각 1개. 기본 가치 36,000, 유효기간 24시간.|Handelsgut des Shadow Hawk Syndicate. Verpackung: 200 Gold und je ein Blue Eye, Green Eye, Red Eyeball und Blank Trade Certificate. Grundwert 36.000; gültig 24 Stunden.
После обновления 01.12.2026 лимит покупки увеличен до 60 штук в месяц вместо 20 в неделю.|Since Dec 1, 2026, purchase limit is 60 per month instead of 20 per week.|2026년 12월 1일 업데이트 이후 구매 한도가 주 20개에서 월 60개로 변경되었습니다.|Seit dem Update vom 1.12.2026 beträgt das Kauflimit 60 monatlich statt 20 wöchentlich.
Добавлена минимальная запись для обратной связи со встроенным лунным камнем. Остальные характеристики экипировки не заполнены до отдельной проверки.|Minimal record for the built-in Lunastone relationship. Other gear stats await verification.|기본 장착 Lunastone 연결만 표시한 최소 정보입니다. 기타 장비 능력치는 확인이 필요합니다.|Minimaleintrag zur Verbindung mit eingebautem Lunastone. Weitere Ausrüstungswerte müssen geprüft werden.
Минимальная запись для отображения подтверждённой связи с встроенным лунным камнем. Остальные характеристики пока не заполнены.|Minimal record showing the verified built-in Lunastone connection. Other stats are not yet entered.|확인된 기본 장착 Lunastone 연결만 표시한 최소 정보입니다. 기타 능력치는 미입력입니다.|Minimaleintrag für bestätigte Verbindung mit eingebautem Lunastone. Weitere Werte noch nicht erfasst.
Тёмная жила (Dark Vein)|Dark Vein|Dark Vein|Dark Vein
Археум (Archeum)|Archeum|Archeum|Archeum
Каменная жила (Rock)|Rock|Rock|Rock
Зрелое дерево — бук (Mature Tree · Beech)|Mature Tree · Beech|Mature Tree · Beech|Mature Tree · Beech
Трава дикого волокна (Wildfiber Herb)|Wildfiber Herb|Wildfiber Herb|Wildfiber Herb
Лилия (Lily)|Lily|Lily|Lily
Куст розовой ягоды (Roseberry Bush)|Roseberry Bush|Roseberry Bush|Roseberry Bush
Морской грибной коралл (Sea Mushroom Coral)|Sea Mushroom Coral|Sea Mushroom Coral|Sea Mushroom Coral
Моллюск (Clam)|Clam|Clam|Clam
Существа, заряженные красной молнией|Red-lightning-infused creatures|붉은 번개 생물|Kreaturen mit rotem Blitz
Дерево, поражённое молнией|Lightning-Struck Tree|번개 맞은 나무|Vom Blitz getroffener Baum
Кирка|Pickaxe|곡괭이|Spitzhacke
Серп|Sickle|낫|Sichel
Топор лесоруба|Logging axe|벌목 도끼|Holzfälleraxt
Не требуется|Not required|필요 없음|Nicht erforderlich
инструмент|tool|도구|Werkzeug
1–3 руды за сбор, 100%; высококачественная руда — 1%|1–3 ores per gather, 100%; high-quality ore — 1%|채집당 광석 1~3개, 100%; 고품질 광석 1%|1–3 Erze je Abbau, 100%; hochwertiges Erz — 1%
1 штука с шансом 1%|1 item with a 1% chance|1% 확률로 1개|1 Stück mit 1% Chance
1–3 осколка за сбор, 100%; магический осколок — 1%|1–3 shards per gather, 100%; magic shard — 1%|채집당 조각 1~3개, 100%; 마법 조각 1%|1–3 Splitter je Abbau, 100%; magischer Splitter — 1%
1–3 мрамора за сбор, 100%; белый мрамор — 1%|1–3 marble per gather, 100%; white marble — 1%|채집당 대리석 1~3개, 100%; 흰 대리석 1%|1–3 Marmor je Abbau, 100%; weißer Marmor — 1%
19 608 точек во всём мире; 12 196 в доступных регионах|19,608 nodes worldwide; 12,196 in accessible regions|전 세계 19,608개 지점, 접근 가능 지역 12,196개|19.608 Knoten weltweit; 12.196 in zugänglichen Regionen
34 208 точек во всём мире|34,208 nodes worldwide|전 세계 34,208개 지점|34.208 Knoten weltweit
3 686 точек по базе узлов|3,686 catalogued nodes|등록된 채집 지점 3,686개|3.686 katalogisierte Knoten
1–3 бревна за сбор, 100%; закалённые брёвна — 1%. В доступных регионах больше всего бука в Руинах Гилдана.|1–3 logs per gather, 100%; hardened logs — 1%. The largest accessible beech concentration is in Gylden Ruins.|채집당 통나무 1~3개, 100%; 강화 통나무 1%. 접근 가능 지역 중 Gylden Ruins에 너도밤나무가 가장 많습니다.|1–3 Holzstämme je Abbau, 100%; gehärtete Stämme — 1%. Größte zugängliche Buchenkonzentration in Gylden Ruins.
Основной источник дикого волокна. В трёх стартовых регионах больше всего точек на Равнинах Астрон.|Primary Wild Fiber source. Astron Plains has the most nodes among the three starting regions.|Wild Fiber 주요 획득처. 시작 지역 세 곳 중 Astron Plains에 가장 많은 지점이 있습니다.|Hauptquelle für Wild Fiber. Astron Plains hat die meisten Knoten der drei Startregionen.
Основной источник дикого волокна для текстильных материалов; в стартовых регионах больше всего точек на Равнинах Астрон.|Main Wild Fiber source for textiles; Astron Plains has most nodes among starting regions.|직물용 Wild Fiber 주요 획득처. 시작 지역 중 Astron Plains에 지점이 가장 많습니다.|Hauptquelle für Wild Fiber für Textilien; Astron Plains hat die meisten Knoten der Startregionen.
Базовый сбор Wild Petals с Wildflowers после патча 17.12.2026 — 4–6 штук; модификаторы могут менять итог. Ароматный лепесток указан отдельно в таблице добычи узла.|After Dec 17, 2026 patch, base Wild Petals yield from Wildflowers is 4–6; modifiers may change it. Fragrant Wild Petal is listed separately in the node loot table.|2026년 12월 17일 패치 이후 Wildflowers에서 Wild Petals 기본 수량은 4~6개이며 보정 효과에 따라 달라집니다. Fragrant Wild Petal은 채집 표에 별도로 표시됩니다.|Seit Patch 17.12.2026 beträgt der Grundertrag von Wild Petals aus Wildflowers 4–6; Modifikatoren können ihn ändern. Fragrant Wild Petal steht separat in der Beutetabelle.
Событийные появления у молниевых деревьев; точное число точек не опубликовано|Event spawns near lightning-struck trees; exact node count not published|번개 맞은 나무 주변 이벤트 출현; 정확한 지점 수 미공개|Ereignis-Spawns bei Blitzbäumen; genaue Anzahl nicht veröffentlicht
Событийные появления; точное число точек не опубликовано|Event spawns; exact node count not published|이벤트 출현; 정확한 지점 수 미공개|Ereignis-Spawns; genaue Anzahl nicht veröffentlicht
Эпическая шкура выпадает с монстров, заряженных красной молнией, вокруг Lightning-Struck Trees. Событие: 22:00–24:00 по серверу, только конфликтные каналы.|Epic hide drops from red-lightning monsters around Lightning-Struck Trees. Event: 22:00–24:00 server time, conflict channels only.|Lightning-Struck Trees 주변 붉은 번개 몬스터에게서 영웅 가죽 획득. 이벤트: 서버 시간 22:00~24:00, 분쟁 채널 전용.|Epische Haut von roten Blitzmonstern um Lightning-Struck Trees. Ereignis: 22:00–24:00 Serverzeit, nur Konfliktkanäle.
Редкая ветвь добывается с Lightning-Struck Trees. Событие: 22:00–24:00 по серверу, только конфликтные каналы.|Rare branch gathered from Lightning-Struck Trees. Event: 22:00–24:00 server time, conflict channels only.|Lightning-Struck Trees에서 희귀 가지 채집. 이벤트: 서버 시간 22:00~24:00, 분쟁 채널 전용.|Seltener Ast von Lightning-Struck Trees. Ereignis: 22:00–24:00 Serverzeit, nur Konfliktkanäle.
Редкий вариант лепестка из узла Lily; проверь актуальную таблицу добычи по ссылке.|Rare petal from Lily; check the linked current loot table.|Lily의 희귀 꽃잎. 링크에서 최신 획득 표를 확인하세요.|Seltenes Blütenblatt von Lily; aktuelle Beutetabelle im Link prüfen.
Собирается без инструмента; один из самых удобных источников розовой ягоды.|Gather without a tool; one of the most convenient Roseberry sources.|도구 없이 채집 가능하며 Roseberry의 편리한 획득처입니다.|Ohne Werkzeug sammelbar; eine der bequemsten Roseberry-Quellen.
Собирается серпом; основная концентрация точек — Алмазные берега.|Gather with a sickle; most nodes concentrated in Diamond Shores.|낫으로 채집하며 Diamond Shores에 지점이 집중되어 있습니다.|Mit Sichel sammeln; höchste Knotenkonzentration in Diamond Shores.
Редкий узел; собирается без инструмента. В Руинах Гилдана находится крупнейшая известная группа.|Rare node, gathered without a tool. Gylden Ruins has the largest known cluster.|희귀 채집 지점, 도구 불필요. Gylden Ruins에 알려진 최대 밀집 지역이 있습니다.|Seltener Knoten ohne Werkzeug. Größte bekannte Gruppe in Gylden Ruins.
Берега Китовой песни|Whalesong Harbor|Whalesong Harbor|Whalesong Harbor
Сердцевинные земли|Heartlands|Heartlands|Heartlands
Бартер|Barter|재료 교환|Tauschhandel
Разделы торговли|Trade sections|무역 메뉴|Handelsbereiche
Награды|Rewards|보상|Belohnungen
Торговые посты|Trade posts|교역소|Handelsposten
Бартер материалов|Material exchange|재료 교환|Materialtausch
Обменивай обработанные материалы одинакового качества. Выбери, что у тебя есть, или начни с того, что хочешь получить.|Exchange processed materials of the same quality. Start with what you have or what you need.|같은 품질의 가공 재료를 교환하세요. 보유한 재료 또는 필요한 재료부터 선택할 수 있습니다.|Tausche verarbeitete Materialien gleicher Qualität. Beginne mit dem vorhandenen oder gewünschten Material.
Режим бартера|Barter mode|교환 방식|Tauschmodus
Что у меня есть|What I have|보유 재료|Was ich habe
Что хочу получить|What I need|필요한 재료|Was ich brauche
Отдаю материал|Give material|제공 재료|Material abgeben
Получаю материал|Receive material|획득 재료|Material erhalten
Качество материала|Material quality|재료 품질|Materialqualität
Качественное (Fine)|Fine|고급 (Fine)|Hochwertig (Fine)
Сколько материала есть|Available material quantity|보유 재료 수량|Vorhandene Materialmenge
Сколько материала нужно получить|Desired material quantity|목표 재료 수량|Gewünschte Materialmenge
Взять количество со склада|Use inventory quantity|창고 수량 사용|Lagerbestand verwenden
Грузов на повозку|Cargoes per wagon|마차당 화물 수|Frachten pro Wagen
Как выполнить обмен в игре|How to exchange in game|게임 내 교환 방법|Tausch im Spiel durchführen
Подготовь указанный материал и чистые торговые сертификаты.|Prepare the listed material and blank trade certificates.|표시된 재료와 빈 무역 인증서를 준비하세요.|Bereite das genannte Material und leere Handelszertifikate vor.
Изготовь сертификат нужного торгового товара; загрузи соответствующий груз на указанном посту отправления.|Craft the certificate for the relevant trade good; load the corresponding cargo at the stated departure post.|해당 교역품 인증서를 제작한 후 지정된 출발 교역소에서 화물을 적재하세요.|Stelle das Zertifikat für das passende Handelsgut her und lade die Fracht am angegebenen Startposten.
Доставь груз в пункт назначения и проверь количество материала перед подтверждением продажи.|Deliver the cargo to its destination and check the material quantity before confirming the sale.|목적지에 화물을 배송하고 판매 확정 전에 재료 수량을 확인하세요.|Liefere die Fracht zum Ziel und prüfe die Materialmenge vor der Verkaufsbestätigung.
Перед отправлением проверь открытие маршрута, оставшиеся разрешения и вместимость своей повозки. Базовые нормы могут измениться после патча.|Before departure, check route access, remaining permits and wagon capacity. Base rates may change after a patch.|출발 전에 경로 해금, 남은 허가증, 마차 용량을 확인하세요. 패치 후 기본 교환량이 변경될 수 있습니다.|Prüfe vor der Abfahrt Routenfreigabe, restliche Genehmigungen und Wagenkapazität. Grundmengen können sich nach Patches ändern.
Все направления для выбранного материала|All routes for the selected material|선택한 재료의 모든 경로|Alle Routen für das gewählte Material
Карточка груза и источники ↗|Cargo details and sources ↗|화물 정보 및 출처 ↗|Frachtdetails und Quellen ↗
Сверено 02.01.2027|Checked 2 Jan 2027|확인 2027.01.02|Geprüft 02.01.2027
Введи целое количество материала от 0 до 1 000 000.|Enter a whole material quantity from 0 to 1,000,000.|0~1,000,000 사이의 정수 재료 수량을 입력하세요.|Gib eine ganze Materialmenge von 0 bis 1.000.000 ein.
На складе|In storage|창고 보유량|Im Lager
Не хватает|Missing|부족 수량|Fehlmenge
Для одного груза нужно материала:|Material needed for one cargo:|화물 1개에 필요한 재료:|Material für eine Fracht:
Увеличь количество, чтобы выполнить обмен.|Increase the quantity to complete an exchange.|교환하려면 수량을 늘리세요.|Erhöhe die Menge, um zu tauschen.
Останется исходного материала|Original material left over|남는 원재료|Übriges Ausgangsmaterial
Получишь сверх цели|Extra above target|목표 초과 획득량|Mehr als Zielmenge
Пост отправления|Departure post|출발 교역소|Startposten
Пост назначения|Destination post|도착 교역소|Zielposten
Нужно вложить|Required input|필요 재료|Benötigter Einsatz
Получишь при базовом обмене|Base exchange reward|기본 교환 보상|Grundtauschertrag
Название груза в справочнике|Cargo name in reference|도감 화물 이름|Frachtname im Nachschlagewerk
За 1 груз|Per cargo|화물당|Pro Fracht
Подготовить к поездке|Prepare for delivery|배송 준비|Lieferung vorbereiten
Торговых грузов|Trade cargoes|교역 화물|Handelsfrachten
Чистые торговые сертификаты|Blank trade certificates|빈 무역 인증서|Leere Handelszertifikate
Стоимость сертификатов|Certificate cost|인증서 비용|Zertifikatkosten
Поездок по вместимости|Trips at selected capacity|선택 용량 기준 운행 횟수|Fahrten bei gewählter Kapazität
Расходы золотом|Gold costs|골드 비용|Goldkosten
Расчёт включает покупку всех сертификатов, упаковку и аренду. Цена самих материалов не включена. Вместимость указана тобой; проверь фактическую загрузку в игре.|Includes buying all certificates, packing and rental. Material prices are excluded. Capacity is user-selected; verify actual loading in game.|인증서 전체 구매, 포장 및 임대 비용을 포함합니다. 재료 자체 비용은 제외합니다. 선택한 용량은 실제 게임 적재 시 확인하세요.|Enthält Kauf aller Zertifikate, Verpackung und Miete. Materialpreise sind nicht enthalten. Die Kapazität ist wählbar; tatsächliche Beladung im Spiel prüfen.
Больше трёх поездок: проверь остаток разрешений и при необходимости раздели доставку по дням или каналам.|More than three trips: check remaining permits and split deliveries across days or channels if needed.|운행 3회 초과: 남은 허가증을 확인하고 필요하면 날짜나 채널을 나누어 배송하세요.|Mehr als drei Fahrten: Prüfe restliche Genehmigungen und verteile Lieferungen bei Bedarf auf Tage oder Kanäle.
Склад показан для сравнения; расчёт ничего не списывает. Результат справочный: перед продажей сверяй предложение в игре.|Inventory is shown for comparison; calculation does not deduct items. The result is a reference; verify the sale offer in game.|창고는 비교용으로만 표시하며 아이템을 차감하지 않습니다. 참고 계산이며 판매 전 게임 내 제안을 확인하세요.|Lager dient zum Vergleich; die Berechnung bucht nichts ab. Referenzwert: Verkaufsangebot im Spiel prüfen.
Пиломатериалы|Lumber|목재|Bauholz
Ткань|Textile|직물|Textilien
Слитки|Ingots|주괴|Barren
Стандартный пиломатериал|Standard Lumber|표준 목재|Standard-Bauholz
Качественный пиломатериал|Fine Lumber|고급 목재|Hochwertiges Bauholz
Высший пиломатериал|Superior Lumber|우수 목재|Überlegenes Bauholz
Стандартная добавка|Standard Additive|표준 첨가제|Standardzusatz
Качественная добавка|Fine Additive|고급 첨가제|Hochwertiger Zusatz
Высшая добавка|Superior Additive|우수 첨가제|Überlegener Zusatz
Стандартный слиток|Standard Ingot|표준 주괴|Standardbarren
Качественный слиток|Fine Ingot|고급 주괴|Hochwertiger Barren
Высший слиток|Superior Ingot|우수 주괴|Überlegener Barren
Стандартная кожа|Standard Leather|표준 가죽|Standardleder
Качественная кожа|Fine Leather|고급 가죽|Hochwertiges Leder
Высшая кожа|Superior Leather|우수 가죽|Überlegenes Leder
Стандартная ткань|Standard Textile|표준 직물|Standardtextil
Качественная ткань|Fine Textile|고급 직물|Hochwertiges Textil
Высшая ткань|Superior Textile|우수 직물|Überlegenes Textil
Стандартный археум|Standard Archeum|표준 Archeum|Standard-Archeum
Качественный археум|Fine Archeum|고급 Archeum|Hochwertiges Archeum
Высший археум|Superior Archeum|우수 Archeum|Überlegenes Archeum
Стандартный камень|Standard Stone|표준 돌|Standardstein
Качественный камень|Fine Stone|고급 돌|Hochwertiger Stein
Высший камень|Superior Stone|우수 돌|Überlegener Stein
Чистый торговый сертификат|Blank Trade Certificate|빈 무역 인증서|Leeres Handelszertifikat
Гавань Стеклянного моря|Seaglass Harbor|Seaglass Harbor|Seaglass Harbor
Торговый пост Наблюдателей|Watcher's Trading Post|Watcher's Trading Post|Watcher's Trading Post
Водный Предел|Waterdrift|Waterdrift|Waterdrift
Деревня Ликующая|Jubilant Village|Jubilant Village|Jubilant Village
Поселение Звездочётов|Stargazer|Stargazer|Stargazer
Храм Теневой Тропы|Shadowpath Temple|Shadowpath Temple|Shadowpath Temple
Упаковка|Packing|포장|Verpackung
Аренда повозок|Wagon rental|마차 임대|Wagenmiete
зол.|gold|골드|Gold
Грузов в одной повозке|Cargoes in one wagon|마차 한 대의 화물 수|Frachten in einem Wagen
Выбери от 1 до 7 грузов — количество материалов и награда пересчитаются автоматически.|Select 1–7 cargoes; material quantity and reward update automatically.|화물 1~7개를 선택하면 재료 수량과 보상이 자동으로 계산됩니다.|Wähle 1–7 Frachten; Materialmenge und Belohnung werden automatisch berechnet.
Максимум грузов за поездку|Maximum cargoes per trip|운행당 최대 화물 수|Maximale Frachten pro Fahrt
`;
const dictionaries={en:new Map(),ko:new Map(),de:new Map()};
for(const line of rows.trim().split('\n')){const [key,en,ko,de]=line.split('|');if(key&&en&&ko&&de){dictionaries.en.set(key,en);dictionaries.ko.set(key,ko);dictionaries.de.set(key,de)}}
const messageTemplates=`Сначала добавь {0} свободных очк. в {1}.|First add {0} unused points to {1}.|먼저 남은 포인트 {0}점을 {1}에 배분하세요.|Verteile zuerst {0} freie Punkte auf {1}.
Пробный перенос: {0} очк. из «{1}» в «{2}». Сравни реальные показатели и результат боя.|Trial reallocation: move {0} points from {1} to {2}. Compare actual stats and combat results.|시험 배분: {1}에서 {2}로 {0}점을 이동한 뒤 실제 능력치와 전투 결과를 비교하세요.|Testverteilung: Verschiebe {0} Punkte von {1} zu {2}. Vergleiche tatsächliche Werte und Kampfergebnisse.
При {0} шанса и {1} урона крита условный средний вклад крита составляет +{2}% к одинаковым ударам без крита. Это арифметический пример при независимом крите, не прогноз DPS игры.|At {0} critical chance and {1} critical damage, the theoretical average bonus is +{2}% over identical non-critical hits. This assumes independent critical hits; it is not an in-game DPS prediction.|치명타 확률 {0}, 치명타 피해 {1}일 때 같은 비치명타 공격 대비 이론상 평균 보너스는 +{2}%입니다. 독립적인 치명타를 가정한 산술 예시이며 게임 DPS 예측이 아닙니다.|Bei {0} Krit-Chance und {1} Krit-Schaden beträgt der theoretische mittlere Bonus +{2}% gegenüber gleichen normalen Treffern. Dies nimmt unabhängige Krits an und ist keine DPS-Prognose.
Разница между защитами: {0} ({1}% от большей). Это не процент снижения входящего урона.|Defense difference: {0} ({1}% of the higher value). This is not incoming damage reduction.|방어력 차이: {0} (높은 수치의 {1}%). 받는 피해 감소율이 아닙니다.|Verteidigungsunterschied: {0} ({1}% des höheren Werts). Das ist keine eingehende Schadensreduktion.
Если чаще погибаешь от {0} атак, сравни броню/аксессуары с {1} защитой и HP. Сравни число выдерживаемых одинаковых ударов, а не только общий рейтинг.|If you usually die to {0} attacks, compare armor/accessories with {1} defense and HP. Compare how many identical hits you survive, not just the rating.|{0} 공격으로 자주 사망한다면 {1} 방어력과 HP 장비를 비교하세요. 종합 점수가 아니라 같은 공격을 몇 번 견디는지 비교하세요.|Wenn du oft durch {0} Angriffe stirbst, vergleiche Rüstung/Zubehör mit {1} Verteidigung und HP. Vergleiche die Anzahl überlebter gleicher Treffer statt nur die Wertung.
Явно введён нулевой бонус: {0}. Это возможный отдельный резерв, не обязательный минимум.|Entered zero bonus: {0}. This may be an improvement opportunity, not a required minimum.|입력한 0 보너스: {0}. 개선 가능성이지만 필수 최소치는 아닙니다.|Eingegebener Nullbonus: {0}. Eine mögliche Verbesserung, kein Pflichtminimum.
Наибольший введённый показатель: {0}. Он не обязательно совпадает со стихией навыка.|Highest entered elemental stat: {0}. It may not match the skill's element.|입력한 최고 원소 수치: {0}. 스킬의 원소와 반드시 일치하지는 않습니다.|Höchster eingetragener Elementwert: {0}. Er entspricht nicht zwingend dem Element der Fähigkeit.
Нулевые защиты: {0}. Проверяй их только при соответствующих атаках врага.|Zero defenses: {0}. Check them only against matching enemy attacks.|0인 방어력: {0}. 해당 원소 공격을 하는 적에게만 확인하세요.|Nullverteidigung: {0}. Prüfe sie nur bei entsprechenden Gegnerangriffen.
{0}: {1} относительно сохранённого состояния.|{0}: {1} versus saved snapshot.|{0}: 저장한 기록 대비 {1}.|{0}: {1} gegenüber dem Vergleichsstand.
{0} {1} против {2} {3}: акцент на профильной характеристике. Это направление билда, не оценка абсолютной силы.|{0} {1} versus {2} {3}: focused on the primary stat. This indicates build direction, not absolute strength.|{0} {1}, {2} {3}: 주 능력치에 집중되어 있습니다. 절대 전투력이 아니라 빌드 방향을 나타냅니다.|{0} {1} gegenüber {2} {3}: Fokus auf dem primären Wert. Dies zeigt die Buildrichtung, nicht absolute Stärke.
{0} {1} ниже {2} {3}. Если выбранное оружие опирается на профильный тип атаки, проверь соответствие камней и экипировки его навыкам.|{0} {1} is below {2} {3}. If the weapon uses the primary attack type, check whether stones and gear match its skills.|{0} {1}은 {2} {3}보다 낮습니다. 무기가 주 공격 유형을 사용한다면 장착석과 장비가 스킬에 맞는지 확인하세요.|{0} {1} liegt unter {2} {3}. Wenn die Waffe den primären Angriffstyp nutzt, prüfe, ob Steine und Ausrüstung zu ihren Fähigkeiten passen.
Сравни эффекты камней с коэффициентами навыков {0}; не меняй экипировку только ради большего общего числа.|Compare stone effects with {0} skill scaling; do not change gear just for a higher overall rating.|장착석 효과와 {0} 스킬 계수를 비교하세요. 종합 수치만 높이려고 장비를 바꾸지 마세요.|Vergleiche Steineffekte mit der Skalierung der Fähigkeiten von {0}; wechsle Ausrüstung nicht nur wegen höherer Gesamtwerte.
Неравномерная защита: {0} {1} против {2} другого типа. Это относительный отрыв, а не игровой порог; проверь, какой вид урона опасен в твоём контенте.|Uneven defense: {0} {1} versus {2} of the other type. This is a relative gap, not an in-game threshold; check which damage type is dangerous in your content.|방어력 불균형: {0} {1}, 다른 유형 {2}. 게임 내 기준이 아닌 상대적 차이이므로 콘텐츠에서 위험한 피해 유형을 확인하세요.|Ungleiche Verteidigung: {0} {1} gegenüber {2} des anderen Typs. Das ist ein relativer Abstand, kein Spielgrenzwert; prüfe die gefährliche Schadensart.
Если погибаешь именно от {0} атак, приоритет — поднять {1} защиту.|If {0} attacks are defeating you, prioritize {1} defense.|{0} 공격으로 사망한다면 {1} 방어력을 우선 높이세요.|Wenn du durch {0} Angriffe stirbst, erhöhe vorrangig {1} Verteidigung.
Общие показатели заполнены: {0} из 4.|Overview stats entered: {0} of 4.|종합 능력치 입력: {0}/4.|Gesamtwerte eingegeben: {0} von 4.
Указано {0} очков при бюджете {1} — проверь итоговые числа, класс и бюджет. Расчёт распределения при несовпадении неточен.|{0} points entered with a budget of {1}. Check final values, class and budget; allocation is inaccurate if these disagree.|총 {1}점 중 {0}점이 입력되었습니다. 최종 수치, 직업, 총량을 확인하세요. 불일치 시 배분 계산은 정확하지 않습니다.|{0} Punkte bei Budget {1} angegeben. Prüfe Endwerte, Klasse und Budget; bei Abweichung ist die Verteilung ungenau.
Введённые итоговые характеристики и оставшиеся очки не совпадают с расчётным бюджетом: {0} + {1} вместо {2}. Проверь класс, уровень и числа из игры.|Entered final attributes and remaining points disagree with the budget: {0} + {1} instead of {2}. Check class, level and in-game values.|최종 능력치와 남은 포인트가 총량과 일치하지 않습니다: {0} + {1}, 예상 {2}. 직업, 레벨, 게임 수치를 확인하세요.|Endattribute und Restpunkte stimmen nicht mit dem Budget überein: {0} + {1} statt {2}. Prüfe Klasse, Stufe und Spielwerte.
Не распределено {0} очков по указанному бюджету.|{0} budget points remain unallocated.|미배분 포인트 {0}점.|{0} Budgetpunkte sind noch nicht verteilt.
Сначала распредели оставшиеся {0} очков; ориентир ниже. Перепроверь реальные доступные очки в игре.|Allocate the remaining {0} points first using the guide below. Verify actual available points in game.|아래 가이드를 참고해 남은 {0}점을 먼저 배분하세요. 게임에서 실제 남은 포인트를 확인하세요.|Verteile zuerst die restlichen {0} Punkte anhand des Richtwerts unten. Prüfe die tatsächlich verfügbaren Spielpunkte.
{0}: {1} вложенных очков, близко к ориентиру {2} для выбранного уровня или выше.|{0}: {1} allocated points, close to or above the level-specific reference of {2}.|{0}: {1}점 배분, 해당 레벨 참고값 {2}에 근접하거나 그 이상입니다.|{0}: {1} verteilte Punkte, nahe am oder über dem Stufenrichtwert {2}.
{0}: {1} из ориентировочных {2} (разница {3} очков относительно примера, не обязательного норматива).|{0}: {1} of the suggested {2} (difference {3} points versus the reference, not a required threshold).|{0}: 추천 {2}점 중 {1}점 (참고값과 {3}점 차이, 필수 기준 아님).|{0}: {1} von empfohlenen {2} (Abstand {3} Punkte zum Beispiel, kein Pflichtwert).
Рассмотри перенос {0} очков в {1} ({2}). Делай по 3–6 очков и сравнивай фактические показатели, не нарушая требования экипировки.|Consider moving {0} points to {1} ({2}). Test in steps of 3–6 and compare actual stats without breaking equipment requirements.|{1}에 {0}점 이동을 고려하세요 ({2}). 장비 요구 조건을 유지하며 3~6점씩 변경한 후 실제 수치를 비교하세요.|Erwäge {0} Punkte auf {1} zu verschieben ({2}). Teste in Schritten von 3–6 und vergleiche echte Werte, ohne Ausrüstungsanforderungen zu verletzen.
Приоритет урона: сравни {0} и заточку оружия. Стихийный камень выбирай под навыки активного оружия, не только по большому числу стихии.|Damage priority: compare {0} and weapon enhancement. Choose elemental stones for active weapon skills, not merely a high element value.|피해 우선: {0} 및 무기 강화를 비교하세요. 높은 원소 수치가 아니라 현재 무기 스킬에 맞는 원소 장착석을 선택하세요.|Schadenspriorität: Vergleiche {0} und Waffenaufwertung. Wähle Elementsteine für aktive Waffenfähigkeiten, nicht nur einen hohen Elementwert.
У лука указана атака молнии {0}. Сверь стихии конкретных навыков: сам показатель не доказывает прирост урона лука и не суммируется автоматически с топором.|Bow lightning attack is {0}. Check individual skill elements: this value alone does not prove a bow damage increase and is not automatically added to axe damage.|활의 번개 공격력은 {0}입니다. 개별 스킬 원소를 확인하세요. 해당 수치만으로 활 피해 증가를 증명하거나 도끼 피해에 자동 합산할 수 없습니다.|Blitzangriff des Bogens: {0}. Prüfe die Elemente einzelner Fähigkeiten; der Wert allein belegt keinen höheren Bogenschaden und wird nicht automatisch zur Axt addiert.
Часть брони ниже редкостью, чем остальные заполненные части: {0}. Редкость сама по себе не гарантирует прирост.|Some armor pieces have lower rarity than the others: {0}. Rarity alone does not guarantee improvement.|일부 방어구의 희귀도가 다른 장비보다 낮습니다: {0}. 희귀도만으로 성능 향상을 보장할 수 없습니다.|Einige Rüstungsteile sind weniger selten als andere: {0}. Seltenheit allein garantiert keine Verbesserung.
Сравни замену {0} по фактической защите/HP, весу и гнёздам.|Compare replacement options for {0} by actual defense/HP, weight and sockets.|{0} 교체 후보의 실제 방어력/HP, 무게 및 슬롯을 비교하세요.|Vergleiche Ersatz für {0} anhand tatsächlicher Verteidigung/HP, Gewicht und Sockeln.
Аксессуары отстают по редкости от оружия/брони: {0}.|Accessories are lower rarity than weapons/armor: {0}.|장신구 희귀도가 무기/방어구보다 낮습니다: {0}.|Zubehör hat geringere Seltenheit als Waffen/Rüstung: {0}.
Следующая цель — сравнить более сильные аксессуары на нужные характеристики, начиная с {0}.|Next goal: compare accessories with better relevant stats, starting with {0}.|다음 목표: {0}부터 필요한 능력치가 더 높은 장신구를 비교하세요.|Nächstes Ziel: Vergleiche Zubehör mit besseren relevanten Werten, beginnend bei {0}.
Для этапа {0} уровня оружие ниже редкого качества; это возможный резерв урона.|At level {0}, your weapons are below rare quality; this may be a damage improvement opportunity.|{0}레벨에서 무기가 희귀 등급 미만입니다. 피해 개선 가능성이 있습니다.|Auf Stufe {0} liegen deine Waffen unter seltener Qualität; hier könnte Schadenspotenzial liegen.
У {0} есть потенциальный резерв заточки. Сравни стоимость и риск в разделе «Заточка»; +5 — пример этапа, не требование.|{0} may have enhancement potential. Compare costs and risk in Enhancement; +5 is an example, not a requirement.|{0}의 강화 개선 가능성이 있습니다. 강화 메뉴에서 비용과 위험을 비교하세요. +5는 예시이며 필수 조건이 아닙니다.|{0} könnte Aufwertungspotenzial haben. Vergleiche Kosten und Risiko unter Aufwertung; +5 ist ein Beispiel, keine Pflicht.
Заполнено {0} из {1} слотов; незаполненный слот не считается отсутствующей экипировкой.|{0} of {1} equipment slots entered; empty fields are not treated as missing gear.|장비 슬롯 {0}/{1} 입력. 미입력 슬롯을 미착용 장비로 취급하지 않습니다.|{0} von {1} Ausrüstungsslots eingegeben; leere Felder gelten nicht als fehlende Ausrüstung.
Введённый уровень предмета заметно ниже других в той же группе: {0}. Проверь реальную разницу свойств.|Some entered item levels are notably below others in the group: {0}. Check actual stat differences.|같은 장비 그룹의 다른 장비보다 아이템 레벨이 낮습니다: {0}. 실제 능력치 차이를 확인하세요.|Einige Gegenstandsstufen liegen deutlich unter anderen der Gruppe: {0}. Prüfe die tatsächlichen Werteunterschiede.
В ветке {0} превышен указанный бюджет талантов.|The {0} tree exceeds the entered talent budget.|{0} 특성 트리가 입력한 특성 포인트 총량을 초과합니다.|Der Talentbaum {0} überschreitet das eingegebene Budget.
Легендарный лунный камень для оружия. Fire ATK 10–76; заранее вставлен в {0}. Извлечение у NPC уничтожает экипировку; разборка даёт 45 Mysterious Lunar Fragment.|Legendary weapon Lunastone. Fire ATK 10–76; pre-socketed in {0}. NPC extraction destroys the item; dismantling yields 45 Mysterious Lunar Fragment.|전설 무기 Lunastone. Fire ATK 10~76, {0}에 기본 장착. NPC 추출 시 장비가 파괴되며 분해 시 Mysterious Lunar Fragment 45개 획득.|Legendärer Waffen-Lunastone. Fire ATK 10–76; eingebaut in {0}. NPC-Extraktion zerstört die Ausrüstung; Zerlegung ergibt 45 Mysterious Lunar Fragment.
Лунный камень Uncommon, заранее встроенный в {0}. Совместимость: броня. Эффект: {1}.|Uncommon Lunastone built into {0}. Compatibility: armor. Effect: {1}.|고급 Lunastone, {0}에 기본 장착. 호환: 방어구. 효과: {1}.|Ungewöhnlicher Lunastone, eingebaut in {0}. Kompatibilität: Rüstung. Effekt: {1}.`.trim().split('\n').map(line=>{
 const [key,en,ko,de]=line.split('|');
 const ids=[];
 const pattern=key.split(/(\{\d+\})/g).map(part=>{
  if(/^\{\d+\}$/.test(part)){ids.push(+part.slice(1,-1));return '(.+?)'}
  return part.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 }).join('');
 return {re:new RegExp('^'+pattern+'$'),ids,text:{en,ko,de}};
});
const key='aac_language';
let locale='ru';
const titles=new Map();
const state=new WeakMap(),attrState=new WeakMap();
const languageNotes={
 ru:'Русский интерфейс. Настройка сохраняется на устройстве.',
 en:'Unofficial translation. Untranslated game names use the original English name when available; Some catalog descriptions and news are retained in their source language.',
 ko:'비공식 번역입니다. 미번역 아이템은 가능한 경우 영어 원문을 사용하며, 일부 도감 설명과 소식은 원문으로 표시됩니다.',
 de:'Inoffizielle Übersetzung. Nicht übersetzte Spielnamen erscheinen möglichst auf Englisch; einige Katalogbeschreibungen und Meldungen bleiben in der Originalsprache.'
};
try{const saved=localStorage.getItem(key);if(Object.hasOwn(languages,saved))locale=saved}catch(_){}
function tr(raw,lang=locale){
 if(lang==='ru'||typeof raw!=='string')return raw;
 const d=dictionaries[lang];if(!d)return raw;
 const trimmed=raw.trim();
 const exact=(lang==='en'?titles.get(trimmed):undefined)??d.get(trimmed)??d.get(trimmed.charAt(0).toUpperCase()+trimmed.slice(1))??titles.get(trimmed);
 if(exact!==undefined)return raw.replace(trimmed,exact);
 if(!/[А-Яа-яЁё]/.test(trimmed))return raw;
 const patterns=[
  [/^(.+?) ([\d.,]+%?) против (.+?) ([\d.,]+%?): акцент на профильной характеристике\. Это направление билда, не оценка абсолютной силы\.$/,m=>({en:tr(m[1],lang)+' '+m[2]+' versus '+tr(m[3],lang)+' '+m[4]+': focused on the primary stat. This indicates build direction, not absolute strength.',ko:tr(m[1],lang)+' '+m[2]+', '+tr(m[3],lang)+' '+m[4]+': 주 능력치 중심 빌드입니다. 절대 전투력을 의미하지 않습니다.',de:tr(m[1],lang)+' '+m[2]+' gegenüber '+tr(m[3],lang)+' '+m[4]+': Fokus auf dem primären Wert. Dies zeigt die Buildrichtung, nicht absolute Stärke.'})[lang]],
  [/^(.+?) ([\d.,]+%?) ниже (.+?) ([\d.,]+%?)\. Если выбранное оружие опирается на профильный тип атаки, проверь соответствие камней и экипировки его навыкам\.$/,m=>({en:tr(m[1],lang)+' '+m[2]+' is below '+tr(m[3],lang)+' '+m[4]+'. Check whether stones and gear match the active weapon skills.',ko:tr(m[1],lang)+' '+m[2]+'은 '+tr(m[3],lang)+' '+m[4]+'보다 낮습니다. 장착석과 장비가 현재 무기 스킬에 맞는지 확인하세요.',de:tr(m[1],lang)+' '+m[2]+' liegt unter '+tr(m[3],lang)+' '+m[4]+'. Prüfe, ob Steine und Ausrüstung zu den Waffenfähigkeiten passen.'})[lang]],
  [/^(.+?) — (обычная|необычная|редкая|эпическая|легендарная) редкость(, \+\d+)?\.$/,m=>tr(m[1],lang)+' — '+tr(m[2],lang)+(m[3]||'')+'.'],
  [/^(.+?) \(ур\. (\d+)\)$/,m=>tr(m[1],lang)+' ('+tr('уровень '+m[2],lang)+')'],
  [/^(.+?) \((Обычная|Необычная|Редкая|Эпическая|Легендарная)\)$/,m=>tr(m[1],lang)+' ('+tr(m[2],lang)+')'],
  [/^([\d\s.,]+) золота$/,m=>m[1]+({en:' gold',ko:' 골드',de:' Gold'})[lang]],
  [/^([\d\s.,]+) (?:точка|точки|точек)$/,m=>m[1]+({en:' nodes',ko:' 지점',de:' Knoten'})[lang]],
  [/^Регионы по числу точек: (.+)\.$/,m=>({en:'Regions by node count: ',ko:'지점 수 기준 지역: ',de:'Regionen nach Knotenzahl: '})[lang]+m[1].split('; ').map(x=>tr(x,lang)).join('; ')+'.'],
  [/^Оригинальное название:$/,()=>({en:'Original name:',ko:'원본 이름:',de:'Originalname:'})[lang]],
  [/^Основной профиль: (.+?)\. (.+?\.) (.+)$/,(m)=>({en:'Primary attribute: ',ko:'주 능력치: ',de:'Primärattribut: '})[lang]+tr(m[1],lang)+'. '+tr(m[2],lang)+' '+tr(m[3],lang)],
  [/^уровень (\d+)$/,(m)=>({en:'level ',ko:'레벨 ',de:'Stufe '})[lang]+m[1]],
  [/^Ориентир распределения для уровня (\d+) — в отдельном блоке выше\.$/,(m)=>({en:'See the allocation guide above for level '+m[1]+'.',ko:m[1]+'레벨 포인트 배분은 위의 별도 항목을 참고하세요.',de:'Die Verteilung für Stufe '+m[1]+' steht oben.'})[lang]],
  [/^Распределено: (\d+) из (\d+)\. (Осталось|Превышение): (\d+)$/,(m)=>tr('Распределено',lang)+': '+m[1]+'/'+m[2]+'. '+tr(m[3],lang)+': '+m[4]],
  [/^Распределено: (\d+)\. Укажи общий бюджет из игры\.$/,(m)=>({en:'Allocated: '+m[1]+'. Enter the total available in game.',ko:'배분: '+m[1]+'. 게임의 총 포인트를 입력하세요.',de:'Verteilt: '+m[1]+'. Gesamtpunkte aus dem Spiel eingeben.'})[lang]],
  [/^Распределено по расчёту: (\d+) из (\d+)\. Остаток по расчёту: (-?\d+)\.(?: В игре осталось: (\d+)\.)?( Проверь расхождение\.)?$/,(m)=>({en:'Calculated allocation: '+m[1]+'/'+m[2]+'. Remaining: '+m[3]+'.',ko:'계산된 배분: '+m[1]+'/'+m[2]+'. 남음: '+m[3]+'.',de:'Berechnete Verteilung: '+m[1]+'/'+m[2]+'. Rest: '+m[3]+'.'})[lang]+(m[4]!==undefined?({en:' Remaining in game: ',ko:' 게임 내 남은 포인트: ',de:' Rest im Spiel: '})[lang]+m[4]+'.':'')+(m[5]?({en:' Check discrepancy.',ko:' 차이를 확인하세요.',de:' Abweichung prüfen.'})[lang]:'')],
  [/^(\d+[:\d–]*) сервер$/,(m)=>m[1]+' '+tr('сервер',lang)],
  [/^(.+) МСК$/,(m)=>m[1]+' '+tr('МСК',lang)],
  [/^МСК (.+)$/,(m)=>tr('МСК',lang)+' '+m[1]],
  [/^Начало цикла: (\d\d:\d\d) сервер · (\d\d:\d\d) Время устройства\. В строках — ближайшие даты каждого рейда\.$/,(m)=>tr('Начало цикла',lang)+': '+m[1]+' '+tr('сервер',lang)+' · '+m[2]+' '+tr('Время устройства',lang)+'. '+tr('В строках — ближайшие даты каждого рейда.',lang)],
  [/^Показано (\d+) из (\d+) · источник или рецепт: (\d+) · требуют проверки: (\d+)\.$/,(m)=>({en:'Showing '+m[1]+'/'+m[2]+' · source or recipe: '+m[3]+' · needs verification: '+m[4]+'.',ko:'표시 '+m[1]+'/'+m[2]+' · 획득처/제작법 '+m[3]+' · 확인 필요 '+m[4]+'.',de:'Angezeigt '+m[1]+'/'+m[2]+' · Quelle oder Rezept: '+m[3]+' · Prüfung erforderlich: '+m[4]+'.'})[lang]],
  [/^(\d+) публикаций в архиве · последнее обновление: (.+)\. Архив хранит только сведения и ссылки на официальные публикации\.$/,(m)=>({en:m[1]+' announcements · last refreshed: '+m[2]+'. Only metadata and original links are stored.',ko:'공지 '+m[1]+'건 · 마지막 갱신: '+m[2]+'. 정보와 원문 링크만 저장합니다.',de:m[1]+' Mitteilungen · zuletzt aktualisiert: '+m[2]+'. Nur Metadaten und Originallinks werden gespeichert.'})[lang]],
  [/^выход (.+)$/,(m)=>({en:'yield ',ko:'생산량 ',de:'Ertrag '})[lang]+m[1].replace('шт.',tr('шт.',lang))],
  [/^(\d+) в запасах · (\d+) в списке$/,m=>({en:m[1]+" in stock · "+m[2]+" listed",ko:"보유 "+m[1]+" · 목록 "+m[2],de:m[1]+" im Lager · "+m[2]+" in der Liste"})[lang]],
  [/^(\d+) в запасах$/,m=>({en:m[1]+" in stock",ko:"보유 "+m[1],de:m[1]+" im Lager"})[lang]],
  [/^Всего рекомендовано: (\d+) \/ (\d+)$/,m=>({en:"Suggested total: ",ko:"추천 합계: ",de:"Empfohlene Gesamtpunkte: "})[lang]+m[1]+" / "+m[2]],
  [/^(.+) · (\d+) ур. · (\d+) очков$/,m=>(d.get(m[1])||m[1])+({en:" · level ",ko:" · 레벨 ",de:" · Stufe "})[lang]+m[2]+({en:" · "+m[3]+" points",ko:" · "+m[3]+" 포인트",de:" · "+m[3]+" Punkte"})[lang]],
  [/^Введено боевых показателей: (\d+) из (\d+). Незаданные поля не участвуют.$/,m=>({en:"Combat stats entered: "+m[1]+" of "+m[2]+". Empty fields are ignored.",ko:"전투 능력치 "+m[1]+"/"+m[2]+" 입력됨. 미입력 항목은 제외됩니다.",de:"Kampfwerte eingegeben: "+m[1]+" von "+m[2]+". Leere Felder bleiben unberücksichtigt."})[lang]]
 ];
 for(const [re,fn] of patterns){const m=trimmed.match(re);if(m)return raw.replace(trimmed,fn(m))}
 // Composed labels retain their separators, dates and numbers. No changes to data values.
 for(const {re,ids,text} of messageTemplates){
  const m=trimmed.match(re);if(!m)continue;
  const args={};ids.forEach((id,i)=>args[id]=tr(m[i+1],lang));
  return raw.replace(trimmed,text[lang].replace(/\{(\d+)\}/g,(_,id)=>args[id]));
 }
 const parts=trimmed.split(' · ');
 if(parts.length>1){
  const converted=parts.map(x=>tr(x,lang)).join(' · ');
  if(converted!==trimmed)return raw.replace(trimmed,converted);
 }
 const list=trimmed.split(', ');
 if(list.length>1){const out=list.map(x=>tr(x,lang)).join(', ');if(out!==trimmed)return raw.replace(trimmed,out)}
 for(const sep of [' — ', ' → ']){
  const pieces=trimmed.split(sep);if(pieces.length>1){const val=pieces.map(x=>tr(x,lang)).join(sep);if(val!==trimmed)return raw.replace(trimmed,val)}
 }
 // Common dynamic labels use translated values without changing stored identities.
 const prefix=trimmed.match(/^([^:]+): (.+)$/);
 if(prefix&&d.has(prefix[1]))return raw.replace(trimmed,d.get(prefix[1])+': '+tr(prefix[2],lang));
 const suffix=trimmed.match(/^(.+) \(%\)$/);
 if(suffix&&d.has(suffix[1]))return raw.replace(trimmed,d.get(suffix[1])+' (%)');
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
 for(const name of ['placeholder','aria-label','title','alt']){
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
 for(const el of root.querySelectorAll('option,[placeholder],[aria-label],[title],[alt]'))translateAttrs(el);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode())translateText(walker.currentNode);
}
function refresh(){try{window.AndroidBridge?.setLanguage?.(locale)}catch(_){}document.documentElement.lang=locale;const sel=document.getElementById('appLanguage');if(sel)sel.value=locale;const note=document.getElementById('languageStatus');if(note)note.textContent=languageNotes[locale];walk(document.body);}
function setLocale(lang){if(!Object.hasOwn(languages,lang))return false;locale=lang;try{localStorage.setItem(key,lang)}catch(_){}refresh();window.dispatchEvent(new CustomEvent('aac-language-changed',{detail:{lang}}));return true}
function searchText(...values){return values.flatMap(v=>[v,tr(v,'en'),tr(v,'ko'),tr(v,'de')]).filter(v=>typeof v==='string').join(' ')}
function setCatalog(items=[],recipes=[]){titles.clear();for(const x of [...items,...recipes])if(x.name&&x.originalName&&x.name!==x.originalName)titles.set(x.name,x.originalName);if(document.body)refresh()}
window.AAC_I18N={get locale(){return locale},tr,searchText,setLocale,setCatalog,refresh,labels:languages};
function start(){
 const select=document.getElementById('appLanguage');if(select)select.addEventListener('change',()=>setLocale(select.value));
 refresh();
 const obs=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')translateText(r.target);else if(r.type==='attributes')translateAttrs(r.target);else for(const node of r.addedNodes)walk(node)}});
 obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title','alt']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
