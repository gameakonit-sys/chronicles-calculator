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
Все классы|All classes|모든 직업|Alle Klassen
Что ищем?|What are you looking for?|무엇을 찾으시나요?|Was suchst du?
Выбери предмет для изготовления|Select an item to craft|제작할 아이템 선택|Gegenstand zum Herstellen auswählen
Желаемый уровень|Target level|목표 레벨|Zielstufe
Сохрани склад и личные данные в файл для переноса или восстановления.|Save inventory and personal data to a file for transfer or restoration.|창고 및 개인 데이터를 파일로 저장해 이전하거나 복원하세요.|Lager und persönliche Daten in einer Datei sichern und übertragen oder wiederherstellen.
Добавь рецепты во вкладке «Рецепты». Калькулятор разложит изготовление на составляющие, учтёт склад и покажет, чего не хватает.|Add recipes in the Recipes tab. The calculator breaks down crafting, includes inventory and shows missing materials.|제작법 탭에서 제작법을 추가하세요. 계산기가 재료와 창고 수량을 계산하고 부족한 재료를 표시합니다.|Rezepte im Bereich „Rezepte“ hinzufügen. Der Rechner ermittelt Materialien, berücksichtigt das Lager und zeigt Fehlmengen.
Оружие улучшается до +15, броня — до +10. При неудаче уровень сохраняется, материалы и золото расходуются. Разрушение: 0% по опубликованным данным. Аксессуары, рюкзаки, планеры и инструменты не заточиваются.|Weapons can be enhanced to +15 and armor to +10. Failure consumes materials and gold but preserves the level. Destruction: 0% according to published data. Accessories, bags, gliders and tools cannot be enhanced.|무기는 +15, 방어구는 +10까지 강화할 수 있습니다. 실패 시 강화 단계는 유지되지만 재료와 골드는 소모됩니다. 공개 자료상 파괴 확률은 0%입니다. 장신구, 가방, 활공기, 도구는 강화할 수 없습니다.|Waffen bis +15, Rüstung bis +10. Bei Fehlschlag bleibt die Stufe erhalten; Material und Gold werden verbraucht. Zerstörung: laut veröffentlichten Daten 0 %. Accessoires, Taschen, Gleiter und Werkzeuge sind nicht aufwertbar.
Время рейдов привязано к часовому поясу выбранного игрового сервера. Время телефона определяется автоматически. Пересчёт учитывает даты и переходы на летнее/зимнее время. Два ежедневных окна. Расписание сверено с изменениями 17.12.2026; часы МСК автоматически пересчитываются при смене сезона.|Raid times use the selected game server's time zone. Device time is detected automatically. Dates and daylight saving time are included. Two daily windows. Schedule checked against changes dated 17 Dec 2026; Moscow times adjust automatically by season.|레이드 시간은 선택한 게임 서버 시간대를 기준으로 합니다. 기기 시간은 자동으로 감지되며 날짜와 일광 절약 시간제가 반영됩니다. 하루 두 번 진행됩니다. 2026년 12월 17일 변경 사항 기준이며 모스크바 시간은 계절에 따라 자동 변환됩니다.|Schlachtzugzeiten richten sich nach der gewählten Serverzeitzone. Die Gerätezeit wird automatisch erkannt; Datum und Sommerzeit werden berücksichtigt. Zwei tägliche Zeitfenster. Abgleich mit Änderungen vom 17.12.2026; Moskauer Zeiten werden saisonal umgerechnet.
На EU второе окно начинается в 00:00 МСК зимой и в 23:00 МСК летом.|On EU servers the second window begins at 00:00 Moscow time in winter and 23:00 in summer.|EU 서버의 두 번째 시간대는 모스크바 기준 겨울 00:00, 여름 23:00에 시작합니다.|Auf EU-Servern beginnt das zweite Zeitfenster im Winter um 00:00 Moskauer Zeit und im Sommer um 23:00.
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
Для уровня выше 40 введи фактическое количество доступных очков: формула подтверждена только до 40 уровня.|Above level 40, enter the actual available points: the formula has only been verified up to level 40.|40레벨 초과 시 실제 사용 가능한 포인트를 입력하세요. 공식은 40레벨까지만 확인되었습니다.|Über Stufe 40 die tatsächlich verfügbaren Punkte eingeben: Die Formel ist nur bis Stufe 40 bestätigt.
3 очка за каждый уровень после первого.|3 points for each level after the first.|첫 레벨 이후 레벨당 3포인트.|3 Punkte für jede Stufe nach der ersten.
Используется введённый бюджет.|Using the entered point budget.|입력한 총 포인트를 사용합니다.|Das eingegebene Punktebudget wird verwendet.
Твоя доля умения сохранена.|Your existing Talent allocation is preserved.|기존 재능 포인트 배분을 유지합니다.|Deine bisherige Talentverteilung bleibt erhalten.
Умение взято из пропорции справочного билда; уточни по своей экипировке.|Talent follows the reference build ratio; adjust for your equipment.|재능은 참고 빌드 비율을 따릅니다. 장비에 맞게 조정하세요.|Talent folgt der Referenzverteilung; an die eigene Ausrüstung anpassen.
Сверь введённые характеристики и остаток очков с игровым бюджетом, прежде чем перераспределять.|Check entered stats and remaining points against the game budget before reallocating.|재분배 전 입력한 수치와 남은 포인트를 게임의 총 포인트와 비교하세요.|Vor der Neuverteilung eingegebene Attribute und Restpunkte mit dem Spielbudget abgleichen.
Это масштабированный справочный билд класса с поправкой на выбранную боевую проблему, а не гарантированный максимум урона/HP.|This is a scaled reference build adjusted for your selected combat issue, not a guaranteed maximum of damage or HP.|선택한 전투 문제에 맞춘 참고 빌드이며 최대 피해량이나 HP를 보장하지 않습니다.|Dies ist ein angepasster Referenzbuild, kein garantiertes Maximum für Schaden oder HP.
Пример билда ↗|Reference build ↗|참고 빌드 ↗|Referenzbuild ↗
Приоритет: здоровье и защита. Проверь телосложение, отдельно физическую и магическую защиту; ищи броню и совместимые камни с HP/защитой, прежде чем увеличивать урон.|Priority: health and defense. Check Constitution and both physical and magic defense; look for armor and compatible HP/defense stones before increasing damage.|우선순위: 생명력과 방어력. 체력과 물리·마법 방어력을 확인하고 공격력을 올리기 전에 HP/방어 장비와 호환 장착석을 찾아보세요.|Priorität: Gesundheit und Verteidigung. Konstitution sowie physische und magische Verteidigung prüfen; vor mehr Schaden Rüstung und passende HP-/Verteidigungssteine suchen.
В боях не хватает выживаемости (по твоему наблюдению).|You report insufficient survivability in combat.|전투 중 생존력이 부족하다고 표시했습니다.|Nach deiner Beobachtung fehlt es an Überlebensfähigkeit im Kampf.
Зафиксировано снижение здоровья или общей защиты.|A decrease in health or overall defense was recorded.|생명력 또는 종합 방어력 감소가 기록되었습니다.|Gesundheit oder Gesamtverteidigung sind gesunken.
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
Для сравнения сохрани исходные характеристики и введи новые.|Save your starting stats and enter new ones to compare.|기존 능력치를 저장하고 새 수치를 입력해 비교하세요.|Ausgangswerte speichern und neue Werte zum Vergleich eingeben.
Заполни все шесть итоговых характеристик. Числа ниже стартовых для класса требуют сверки.|Enter all six final attributes. Values below the starting stats for this class must be checked.|최종 능력치 6개를 입력하세요. 직업의 기본 능력치보다 낮은 값은 확인이 필요합니다.|Alle sechs Endattribute eingeben. Werte unter den Klassen-Grundwerten müssen geprüft werden.
По заполненным данным явный резерв не выявлен. Это не означает, что билд идеален.|No clear opportunity was found in the entered data. This does not mean the build is optimal.|입력된 데이터에서 뚜렷한 개선점이 발견되지 않았습니다. 최적의 빌드라는 뜻은 아닙니다.|Aus den eingegebenen Daten ergibt sich kein klares Potenzial. Das bedeutet nicht, dass der Build optimal ist.
Точных норм общего показателя атаки, защиты, HP и выносливости по уровню нет в проверенной базе. Анализ использует введённые данные, сравнение снимков, относительные резервы экипировки и справочную пропорцию очков; не вычисляет скрытые игровые формулы.|The verified data has no exact level-based attack, defense, HP or stamina targets. The analysis uses entered data, snapshots, relative gear opportunities and reference point ratios; it does not calculate hidden game formulas.|검증된 데이터에는 레벨별 공격력, 방어력, HP, 지구력 기준이 없습니다. 분석은 입력값, 기록 비교, 장비의 상대적 개선점, 참고 포인트 비율을 사용하며 숨겨진 게임 공식을 계산하지 않습니다.|Die geprüfte Datenbank enthält keine exakten stufenabhängigen Angriffs-, Verteidigungs-, HP- oder Ausdauerwerte. Die Analyse nutzt Eingaben, Vergleiche, relative Ausrüstungspotenziale und Referenzverteilungen; sie berechnet keine verborgenen Spielformeln.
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
`;
const dictionaries={en:new Map(),ko:new Map(),de:new Map()};
for(const line of rows.trim().split('\n')){const [key,en,ko,de]=line.split('|');if(key&&en&&ko&&de){dictionaries.en.set(key,en);dictionaries.ko.set(key,ko);dictionaries.de.set(key,de)}}
const key='aac_language';
let locale='ru';
const titles=new Map();
const state=new WeakMap(),attrState=new WeakMap();
const languageNotes={
 ru:'Русский интерфейс. Настройка сохраняется на устройстве.',
 en:'Unofficial translation. Untranslated game names use the original English name when available; some detailed descriptions remain in Russian.',
 ko:'비공식 번역입니다. 미번역 아이템은 가능한 경우 영어 원문을 사용하며, 일부 상세 설명은 러시아어로 남아 있습니다.',
 de:'Inoffizielle Übersetzung. Nicht übersetzte Spielnamen erscheinen möglichst auf Englisch; einige Detailbeschreibungen bleiben Russisch.'
};
try{const saved=localStorage.getItem(key);if(Object.hasOwn(languages,saved))locale=saved}catch(_){}
function tr(raw,lang=locale){
 if(lang==='ru'||typeof raw!=='string')return raw;
 const d=dictionaries[lang];if(!d)return raw;
 const trimmed=raw.trim();
 const patterns=[
  [/^Основной профиль: (.+?)\. (.+?\.) (.+)$/,(m)=>({en:'Primary attribute: ',ko:'주 능력치: ',de:'Primärattribut: '})[lang]+tr(m[1],lang)+'. '+tr(m[2],lang)+' '+tr(m[3],lang)],
  [/^уровень (\d+)$/,(m)=>({en:'level ',ko:'레벨 ',de:'Stufe '})[lang]+m[1]],
  [/^Ориентир распределения для уровня (\d+) — в отдельном блоке выше\.$/,(m)=>({en:'See the allocation guide above for level '+m[1]+'.',ko:m[1]+'레벨 포인트 배분은 위의 별도 항목을 참고하세요.',de:'Die Verteilung für Stufe '+m[1]+' steht oben.'})[lang]],
  [/^Распределено: (\d+) из (\d+)\. (Осталось|Превышение): (\d+)$/,(m)=>tr('Распределено',lang)+': '+m[1]+'/'+m[2]+'. '+tr(m[3],lang)+': '+m[4]],
  [/^Распределено: (\d+)\. Укажи общий бюджет из игры\.$/,(m)=>({en:'Allocated: '+m[1]+'. Enter the total available in game.',ko:'배분: '+m[1]+'. 게임의 총 포인트를 입력하세요.',de:'Verteilt: '+m[1]+'. Gesamtpunkte aus dem Spiel eingeben.'})[lang]],
  [/^Распределено по расчёту: (\d+) из (\d+)\. Остаток по расчёту: (-?\d+)\.(?: В игре осталось: (\d+)\.)?( Проверь расхождение\.)?$/,(m)=>({en:'Calculated allocation: '+m[1]+'/'+m[2]+'. Remaining: '+m[3]+'.',ko:'계산된 배분: '+m[1]+'/'+m[2]+'. 남음: '+m[3]+'.',de:'Berechnete Verteilung: '+m[1]+'/'+m[2]+'. Rest: '+m[3]+'.'})[lang]+(m[4]!==undefined?({en:' Remaining in game: ',ko:' 게임 내 남은 포인트: ',de:' Rest im Spiel: '})[lang]+m[4]+'.':'')+(m[5]?({en:' Check discrepancy.',ko:' 차이를 확인하세요.',de:' Abweichung prüfen.'})[lang]:'')],
  [/^(\d+[:\d–]*) сервер$/,(m)=>m[1]+' '+tr('сервер',lang)],
  [/^(.+) МСК$/,(m)=>m[1]+' '+tr('МСК',lang)],
  [/^МСК (.+)$/,(m)=>tr('МСК',lang)+' '+m[1]],
  [/^Начало цикла: (\d\d:\d\d) сервер · (\d\d:\d\d) МСК\. В строках — ближайшие даты каждого рейда\.$/,(m)=>tr('Начало цикла',lang)+': '+m[1]+' '+tr('сервер',lang)+' · '+m[2]+' '+tr('МСК',lang)+'. '+tr('В строках — ближайшие даты каждого рейда.',lang)],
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
 const exact=(lang==='en'?titles.get(trimmed):undefined)??d.get(trimmed)??titles.get(trimmed);
 if(exact!==undefined)return raw.replace(trimmed,exact);
 // Composed labels retain their separators, dates and numbers. No changes to data values.
 const parts=trimmed.split(' · ');
 if(parts.length>1){
  const converted=parts.map(x=>tr(x,lang)).join(' · ');
  if(converted!==trimmed)return raw.replace(trimmed,converted);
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
