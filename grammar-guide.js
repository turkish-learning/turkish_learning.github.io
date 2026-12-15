// Пособие «Турецкая грамматика: A2 · B1 · B2» — уроки для раздела «Грамматика».
// Подключается в index.html перед script.js; script.js добавляет эти уроки в общий список.
// Поля урока: code — номер темы, requires — id темы, которую нужно завершить раньше (null — тема открыта),
// content — текст урока (HTML), examples — пары [турецкий, перевод] для упражнений и мини-теста.
const GUIDE_SECTIONS = {
 "intro": {
  "tag": "ГРАММАТИЧЕСКОЕ ПОСОБИЕ · ВВЕДЕНИЕ",
  "title": "Турецкая грамматика: A2 · B1 · B2",
  "text": "Это пособие последовательно объясняет грамматику турецкого языка уровней A2, B1 и B2. Оно написано для всех, кто закончил уровень A1 и хочет расти дальше."
 },
 "A2": {
  "tag": "ГРАММАТИЧЕСКОЕ ПОСОБИЕ · A2",
  "title": "A2 — Базовый уровень",
  "text": "На уровне A2 вы можете общаться в повседневных ситуациях: рассказывать о планах, привычках и прошедших событиях, что-то предлагать, просить разрешения и сравнивать. В этом разделе 21 тема."
 },
 "B1": {
  "tag": "ГРАММАТИЧЕСКОЕ ПОСОБИЕ · B1",
  "title": "B1 — Средний уровень",
  "text": "На уровне B1 вы можете подробно рассказывать о своём опыте, мнении и планах и строить сложные предложения. Ядро этого раздела — сложные времена и причастия (B1.7–B1.9): самые важные конструкции турецкого языка. В разделе 18 тем."
 },
 "B2": {
  "tag": "ГРАММАТИЧЕСКОЕ ПОСОБИЕ · B2",
  "title": "B2 — Уровень выше среднего",
  "text": "На уровне B2 вы можете свободно обсуждать сложные темы — общество, работу, образование, — понимать новости и официальные тексты и отстаивать своё мнение с аргументами. Конструкции этого раздела делают ваш турецкий точнее и естественнее. В разделе 16 тем."
 }
};
const GUIDE_LESSONS = [
 {
  "id": 101,
  "guide": true,
  "section": "intro",
  "code": "0.1",
  "level": "A2–B2",
  "title": "Как пользоваться пособием",
  "desc": "Это пособие последовательно объясняет грамматику турецкого языка уровней A2, B1 и B2.",
  "duration": "3 мин",
  "requires": null,
  "content": "<p>Это пособие последовательно объясняет грамматику турецкого языка уровней A2, B1 и B2. Оно написано для всех, кто закончил уровень A1 и хочет расти дальше.</p><p>Каждое грамматическое правило подаётся по одной и той же схеме:</p><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Раздел</th><th>О чём он</th></tr></thead><tbody><tr><td><strong>Зачем это нужно?</strong></td><td>Какие возможности даёт вам это правило</td></tr><tr><td><strong>Когда используем?</strong></td><td>В каких ситуациях так говорят</td></tr><tr><td><strong>Формула</strong></td><td>Как строится слово: в каком порядке присоединяются суффиксы</td></tr><tr><td><strong>В кыргызском</strong></td><td>Похожая форма в кыргызском языке</td></tr><tr><td><strong>Примеры</strong></td><td>Жизненные предложения и их перевод</td></tr><tr><td><strong>Обратите внимание</strong></td><td>Частые ошибки и особенности</td></tr><tr><td><strong>🧠 Запомните</strong></td><td>Самый короткий итог</td></tr></tbody></table></div><p>Кыргызский и турецкий — родственные языки, поэтому многие правила работают почти одинаково. Раздел «В кыргызском» опирается на это сходство и помогает быстрее понять новое правило.</p><p>Проходите темы в заданном порядке: каждая следующая тема опирается на предыдущую. Не берите больше 1–2 тем в день: после каждой темы закрепите её, составив 5 своих предложений. Деление на уровни близко к порядку, принятому в большинстве учебников турецкого языка, но в отдельных учебниках одна-две темы могут относиться к другому уровню.</p>",
  "examples": [],
  "levels": [
   "A2",
   "B1",
   "B2"
  ]
 },
 {
  "id": 102,
  "guide": true,
  "section": "intro",
  "code": "0.2",
  "level": "A2–B2",
  "title": "Обозначения в формулах",
  "desc": "В турецком языке суффиксы меняются в зависимости от гласной слова и его последнего звука.",
  "duration": "3 мин",
  "requires": null,
  "content": "<p>В турецком языке суффиксы меняются в зависимости от гласной слова и его последнего звука. Поэтому в формулах используются заглавные буквы: каждая заглавная буква означает «здесь возможно несколько вариантов».</p><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Знак</th><th>Во что превращается</th><th>Правило</th><th>Пример</th></tr></thead><tbody><tr><td><code class=\"sfx\">A</code></td><td>a / e</td><td>Последняя гласная слова a, ı, o, u → <strong>a</strong>; e, i, ö, ü → <strong>e</strong></td><td><code class=\"sfx\">-lAr</code>: kitap<strong>lar</strong>, ev<strong>ler</strong></td></tr><tr><td><code class=\"sfx\">I</code></td><td>ı / i / u / ü</td><td>Последняя гласная a, ı → <strong>ı</strong>; e, i → <strong>i</strong>; o, u → <strong>u</strong>; ö, ü → <strong>ü</strong></td><td><code class=\"sfx\">-(I)m</code>: kitab<strong>ım</strong>, kalem<strong>im</strong>, okul<strong>um</strong>, göz<strong>üm</strong></td></tr><tr><td><code class=\"sfx\">D</code></td><td>d / t</td><td>Слово оканчивается на глухую согласную → <strong>t</strong>, в остальных случаях → <strong>d</strong></td><td><code class=\"sfx\">-DI</code>: gel<strong>di</strong>, yap<strong>tı</strong></td></tr><tr><td><code class=\"sfx\">C</code></td><td>c / ç</td><td>Слово оканчивается на глухую согласную → <strong>ç</strong>, в остальных случаях → <strong>c</strong></td><td><code class=\"sfx\">-CI</code>: yol<strong>cu</strong>, iş<strong>çi</strong></td></tr><tr><td><code class=\"sfx\">K</code></td><td>k / ğ</td><td>k на конце суффикса становится <strong>ğ</strong>, если за ним идёт гласная</td><td>gelece<strong>k</strong> → gelece<strong>ğ</strong>im</td></tr><tr><td><code class=\"sfx\">(y)</code> <code class=\"sfx\">(n)</code> <code class=\"sfx\">(s)</code></td><td>добавляется или нет</td><td>Буква в скобках добавляется, только если слово оканчивается на гласную</td><td><code class=\"sfx\">-(y)AcAK</code>: gel<strong>ecek</strong>, oku<strong>yacak</strong></td></tr></tbody></table></div><p>Глухие согласные: <strong>f, s, t, k, ç, ş, h, p</strong>. Чтобы их легко запомнить, турки заучивают слово <strong>FıSTıKÇı ŞaHaP</strong>: его согласные — как раз эти буквы.</p><p>Согласные p, ç, t, k на конце слова перед гласной обычно смягчаются в b, c, d, ğ: kitap → kitabı, ağaç → ağacı, git- → gidiyor, çocuk → çocuğu.</p><p>Слово <strong>Глагол</strong> в формулах обозначает основу глагола, то есть форму без суффикса -mAk: gelmek → <strong>gel</strong>, okumak → <strong>oku</strong>, yapmak → <strong>yap</strong>.</p>",
  "examples": [],
  "levels": [
   "A2",
   "B1",
   "B2"
  ]
 },
 {
  "id": 103,
  "guide": true,
  "section": "intro",
  "code": "0.3",
  "level": "A2–B2",
  "title": "Личные окончания: две группы",
  "desc": "В турецком языке есть две группы личных окончаний.",
  "duration": "3 мин",
  "requires": null,
  "content": "<p>В турецком языке есть две группы личных окончаний. В формулах мы пишем «личное окончание (группа 1)» или «(группа 2)».</p><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Лицо</th><th>Группа 1</th><th>Пример</th><th>Группа 2</th><th>Пример</th></tr></thead><tbody><tr><td>ben (я)</td><td><code class=\"sfx\">-(y)Im</code></td><td>geliyor<strong>um</strong></td><td><code class=\"sfx\">-m</code></td><td>geldi<strong>m</strong></td></tr><tr><td>sen (ты)</td><td><code class=\"sfx\">-sIn</code></td><td>geliyor<strong>sun</strong></td><td><code class=\"sfx\">-n</code></td><td>geldi<strong>n</strong></td></tr><tr><td>o (он, она)</td><td>—</td><td>geliyor</td><td>—</td><td>geldi</td></tr><tr><td>biz (мы)</td><td><code class=\"sfx\">-(y)Iz</code></td><td>geliyor<strong>uz</strong></td><td><code class=\"sfx\">-k</code></td><td>geldi<strong>k</strong></td></tr><tr><td>siz (вы, Вы)</td><td><code class=\"sfx\">-sInIz</code></td><td>geliyor<strong>sunuz</strong></td><td><code class=\"sfx\">-nIz</code></td><td>geldi<strong>niz</strong></td></tr><tr><td>onlar (они)</td><td><code class=\"sfx\">-lAr</code></td><td>geliyor<strong>lar</strong></td><td><code class=\"sfx\">-lAr</code></td><td>geldi<strong>ler</strong></td></tr></tbody></table></div><p><strong>Группа 1</strong> ставится после суффиксов -(I)yor, -(y)AcAK, -(A/I)r, -mIş, -mAlI и после именных слов: öğrenci<strong>yim</strong>. <strong>Группа 2</strong> ставится после суффиксов -DI, -sA и -(y)DI: öğrenci<strong>ydim</strong>.</p>",
  "examples": [],
  "levels": [
   "A2",
   "B1",
   "B2"
  ]
 },
 {
  "id": 104,
  "guide": true,
  "section": "intro",
  "code": "0.4",
  "level": "A2–B2",
  "title": "Что нужно знать с уровня A1",
  "desc": "Перед началом A2 вам должно быть знакомо всё перечисленное ниже.",
  "duration": "3 мин",
  "requires": null,
  "content": "<p>Перед началом A2 вам должно быть знакомо всё перечисленное ниже. Если какой-то пункт незнаком, сначала повторите его:</p><ul class=\"guide-list\"><li>Алфавит и правильное чтение</li><li>Гармония гласных и уподобление согласных</li><li>Суффикс множественного числа <code class=\"sfx\">-lAr</code></li><li>Притяжательные аффиксы: evim, evin, evi, evimiz, eviniz, evleri</li><li>Падежи: <code class=\"sfx\">-(n)In</code> родительный, <code class=\"sfx\">-(y)A</code> дательный, <code class=\"sfx\">-(y)I</code> винительный, <code class=\"sfx\">-DA</code> местный, <code class=\"sfx\">-DAn</code> исходный</li><li>var / yok и değil</li><li>Вопросительная частица <code class=\"sfx\">mI</code>: Geliyor musun?</li><li>Настоящее время <code class=\"sfx\">-(I)yor</code>: geliyorum</li><li>Простое прошедшее время <code class=\"sfx\">-DI</code>: geldim</li><li>Повелительное наклонение: gel, gelin, geliniz</li><li>Числа, время по часам, дни недели и месяцы</li></ul>",
  "examples": [],
  "levels": [
   "A2",
   "B1",
   "B2"
  ]
 },
 {
  "id": 105,
  "guide": true,
  "section": "intro",
  "code": "0.5",
  "level": "A2–B2",
  "title": "Примерный план на неделю (для всех уровней)",
  "desc": "Регулярность важнее объёма: 30–40 минут в день, но каждый день.",
  "duration": "3 мин",
  "requires": null,
  "content": "<p>Регулярность важнее объёма: 30–40 минут в день, но каждый день.</p><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>День</th><th>Что делаем</th><th>Время</th></tr></thead><tbody><tr><td>Понедельник</td><td>Новая грамматическая тема: читаем и пишем 5 предложений</td><td>40 минут</td></tr><tr><td>Вторник</td><td>Упражнения на эту тему и чтение текста</td><td>40 минут</td></tr><tr><td>Среда</td><td>Аудирование (видео, подкаст), выписываем полезные предложения</td><td>30 минут</td></tr><tr><td>Четверг</td><td>Вторая тема: читаем и разбираем примеры</td><td>40 минут</td></tr><tr><td>Пятница</td><td>Письмо: короткий текст или дневник</td><td>30 минут</td></tr><tr><td>Суббота</td><td>Разговорная практика: с партнёром, преподавателем или другом</td><td>30–60 минут</td></tr><tr><td>Воскресенье</td><td>Повторение: тетрадь ошибок и карточки</td><td>20 минут</td></tr></tbody></table></div><p>Başarılar! — Удачи!</p>",
  "examples": [],
  "levels": [
   "A2",
   "B1",
   "B2"
  ]
 },
 {
  "id": 106,
  "guide": true,
  "section": "A2",
  "code": "A2.1",
  "level": "A2",
  "title": "Будущее время: -(y)AcAK (Gelecek zaman)",
  "desc": "Чтобы говорить о планах, обещаниях и предположениях на будущее.",
  "duration": "5 мин",
  "requires": null,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы говорить о планах, обещаниях и предположениях на будущее. На вопрос «Что ты будешь делать завтра?» мы отвечаем именно этой формой.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Запланированное действие: Yarın Ankara'ya gideceğim.</li><li>Обещание или решение: Merak etme, sana yardım edeceğim.</li><li>Прогноз по признакам: Bulutlar kararıyor, yağmur yağacak.</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-(y)AcAK</code> + личное окончание (группа 1)</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Лицо</th><th>gel-</th><th>oku-</th><th>Отрицательная форма</th></tr></thead><tbody><tr><td>ben</td><td>gel<strong>eceğim</strong></td><td>oku<strong>yacağım</strong></td><td>gel<strong>meyeceğim</strong></td></tr><tr><td>sen</td><td>gel<strong>eceksin</strong></td><td>oku<strong>yacaksın</strong></td><td>gel<strong>meyeceksin</strong></td></tr><tr><td>o</td><td>gel<strong>ecek</strong></td><td>oku<strong>yacak</strong></td><td>gel<strong>meyecek</strong></td></tr><tr><td>biz</td><td>gel<strong>eceğiz</strong></td><td>oku<strong>yacağız</strong></td><td>gel<strong>meyeceğiz</strong></td></tr><tr><td>siz</td><td>gel<strong>eceksiniz</strong></td><td>oku<strong>yacaksınız</strong></td><td>gel<strong>meyeceksiniz</strong></td></tr><tr><td>onlar</td><td>gel<strong>ecekler</strong></td><td>oku<strong>yacaklar</strong></td><td>gel<strong>meyecekler</strong></td></tr></tbody></table></div><p>Вопрос: Gelecek misin? Okuyacak mıyız?</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> соответствует формам «барам» (пойду), «бармакмын» (собираюсь пойти).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yarın sabah erken kalkacağım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yarın sabah erken kalkacağım.</strong><span>Завтра утром я встану рано.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu yaz Türkiye&#x27;ye gideceğiz.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu yaz Türkiye'ye gideceğiz.</strong><span>Этим летом мы поедем в Турцию.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Akşam ne yapacaksın?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Akşam ne yapacaksın?</strong><span>Что ты будешь делать вечером?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Merak etme, seni unutmayacağım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Merak etme, seni unutmayacağım.</strong><span>Не волнуйся, я тебя не забуду.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Gökyüzü kararıyor, yağmur yağacak.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Gökyüzü kararıyor, yağmur yağacak.</strong><span>Небо темнеет, будет дождь.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Перед гласной k → ğ: gelece<strong>ğ</strong>im (а не gelecekim).</li><li>У некоторых глаголов меняется основа: git- → <strong>gid</strong>eceğim, et- → <strong>ed</strong>eceğim, ye- → <strong>yi</strong>yeceğim, de- → <strong>di</strong>yeceğim.</li><li>В разговорной речи geleceğim часто звучит как «gelcem», но на письме используйте полную форму.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)AcAK</code> — план, обещание и прогноз. Отрицание — <code class=\"sfx\">-mAyAcAK</code>: gelmeyeceğim.</div>",
  "examples": [
   [
    "Yarın sabah erken kalkacağım.",
    "Завтра утром я встану рано."
   ],
   [
    "Bu yaz Türkiye'ye gideceğiz.",
    "Этим летом мы поедем в Турцию."
   ],
   [
    "Akşam ne yapacaksın?",
    "Что ты будешь делать вечером?"
   ],
   [
    "Merak etme, seni unutmayacağım.",
    "Не волнуйся, я тебя не забуду."
   ],
   [
    "Gökyüzü kararıyor, yağmur yağacak.",
    "Небо темнеет, будет дождь."
   ]
  ]
 },
 {
  "id": 107,
  "guide": true,
  "section": "A2",
  "code": "A2.2",
  "level": "A2",
  "title": "Широкое время: -(A/I)r / -mAz (Geniş zaman)",
  "desc": "Чтобы говорить о привычках, характере и о том, что верно всегда.",
  "duration": "6 мин",
  "requires": 106,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы говорить о привычках, характере и о том, что верно всегда. Этим же временем выражают вежливое предложение и просьбу: «Выпьете чаю?»</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Привычка: Her sabah kahve içerim.</li><li>Общая истина: Su yüz derecede kaynar.</li><li>Вежливое предложение или просьба: Çay içer misiniz? Kapıyı açar mısın?</li><li>Обещание, готовность: Yarın seni ararım.</li><li>Неуверенное предположение: Herhalde akşama gelir.</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-r</code> / <code class=\"sfx\">-Ar</code> / <code class=\"sfx\">-Ir</code> + личное окончание (группа 1). Какой суффикс присоединяется, зависит от типа глагола:</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип глагола</th><th>Суффикс</th><th>Примеры</th></tr></thead><tbody><tr><td>Оканчивается на гласную</td><td><code class=\"sfx\">-r</code></td><td>oku<strong>r</strong>, bekle<strong>r</strong>, söyle<strong>r</strong></td></tr><tr><td>Односложный, на согласную</td><td><code class=\"sfx\">-Ar</code></td><td>yap<strong>ar</strong>, iç<strong>er</strong>, yaz<strong>ar</strong>, sev<strong>er</strong></td></tr><tr><td>Многосложный, на согласную</td><td><code class=\"sfx\">-Ir</code></td><td>çalış<strong>ır</strong>, otur<strong>ur</strong>, konuş<strong>ur</strong>, getir<strong>ir</strong></td></tr><tr><td>13 односложных глаголов-исключений</td><td><code class=\"sfx\">-Ir</code></td><td>al<strong>ır</strong>, bil<strong>ir</strong>, bul<strong>ur</strong>, dur<strong>ur</strong>, gel<strong>ir</strong>, gör<strong>ür</strong>, kal<strong>ır</strong>, ol<strong>ur</strong>, öl<strong>ür</strong>, san<strong>ır</strong>, var<strong>ır</strong>, ver<strong>ir</strong>, vur<strong>ur</strong></td></tr></tbody></table></div><p>Отрицательная форма у всех глаголов одинаковая: Глагол + <code class=\"sfx\">-mAz</code>. Но в 1-м лице <code class=\"sfx\">z</code> выпадает:</p><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Лицо</th><th>Утверждение</th><th>Отрицание</th></tr></thead><tbody><tr><td>ben</td><td>gel<strong>irim</strong></td><td>gel<strong>mem</strong></td></tr><tr><td>sen</td><td>gel<strong>irsin</strong></td><td>gel<strong>mezsin</strong></td></tr><tr><td>o</td><td>gel<strong>ir</strong></td><td>gel<strong>mez</strong></td></tr><tr><td>biz</td><td>gel<strong>iriz</strong></td><td>gel<strong>meyiz</strong></td></tr><tr><td>siz</td><td>gel<strong>irsiniz</strong></td><td>gel<strong>mezsiniz</strong></td></tr><tr><td>onlar</td><td>gel<strong>irler</strong></td><td>gel<strong>mezler</strong></td></tr></tbody></table></div><p>Вопрос: Gelir misin? Gelmez misin?</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> близко к настояще-будущему времени: «ичем, ичесиң, ичет» (пью, пьёшь, пьёт). Отрицательная форма похожа на кыргызский суффикс «-бас / -пас»: өлбөс (бессмертный), кайтпас (невозвратный).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hafta sonları geç kalkarım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hafta sonları geç kalkarım.</strong><span>По выходным я встаю поздно.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Babam sigara içmez.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Babam sigara içmez.</strong><span>Мой папа не курит.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bir çay daha içer misin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bir çay daha içer misin?</strong><span>Выпьешь ещё чаю?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Pencereyi açar mısınız?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Pencereyi açar mısınız?</strong><span>Вы не откроете окно?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kışın burada çok kar yağar.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kışın burada çok kar yağar.</strong><span>Зимой здесь выпадает много снега.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Merak etme, akşam ararım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Merak etme, akşam ararım.</strong><span>Не волнуйся, вечером позвоню.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-(I)yor</code> обозначает действие, которое происходит сейчас, а <code class=\"sfx\">-(A/I)r</code> — привычку вообще: Çay içiyorum — я сейчас пью чай; Çay içerim — я (вообще) пью чай.</li><li>Выучите 13 глаголов-исключений: ошибки вроде «geler», «alar» встречаются очень часто.</li><li>git- → <strong>gid</strong>er, et- → <strong>ed</strong>er.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(A/I)r</code> — привычка, общая истина, вежливое предложение и обещание. Отрицание — <code class=\"sfx\">-mAz</code>, но ben: gelmem, biz: gelmeyiz.</div>",
  "examples": [
   [
    "Hafta sonları geç kalkarım.",
    "По выходным я встаю поздно."
   ],
   [
    "Babam sigara içmez.",
    "Мой папа не курит."
   ],
   [
    "Bir çay daha içer misin?",
    "Выпьешь ещё чаю?"
   ],
   [
    "Pencereyi açar mısınız?",
    "Вы не откроете окно?"
   ],
   [
    "Kışın burada çok kar yağar.",
    "Зимой здесь выпадает много снега."
   ],
   [
    "Merak etme, akşam ararım.",
    "Не волнуйся, вечером позвоню."
   ]
  ]
 },
 {
  "id": 108,
  "guide": true,
  "section": "A2",
  "code": "A2.3",
  "level": "A2",
  "title": "Прошедшее неочевидное время: -mIş (Duyulan geçmiş zaman)",
  "desc": "Чтобы рассказать о событии, которого вы сами не видели: услышали от кого-то или заметили только потом.",
  "duration": "5 мин",
  "requires": 107,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы рассказать о событии, которого вы сами не видели: услышали от кого-то или заметили только потом. В турецком это различие очень важно: <code class=\"sfx\">-DI</code> значит «я сам видел, знаю точно», а <code class=\"sfx\">-mIş</code> — «я услышал, узнал потом».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Новость, услышанная от кого-то: Ali dün hastalanmış.</li><li>Замеченное потом, удивление: Aa, kar yağmış!</li><li>Сказки и легенды: Bir varmış, bir yokmuş...</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-mIş</code> + личное окончание (группа 1)</div><ul class=\"guide-list\"><li>gel<strong>miş</strong>im, gel<strong>miş</strong>sin, gel<strong>miş</strong>, gel<strong>miş</strong>iz, gel<strong>miş</strong>siniz, gel<strong>miş</strong>ler</li><li>Отрицание: gel<strong>me</strong>miş, oku<strong>ma</strong>mış. Вопрос: Gelmiş mi?</li><li>К именным словам присоединяется <code class=\"sfx\">-(y)mIş</code>: hasta<strong>ymış</strong>, evde<strong>ymiş</strong>, zengin<strong>miş</strong>, yok<strong>muş</strong></li></ul><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ыптыр», «экен», «имиш»: келиптир (оказывается, пришёл), оорулуу экен (оказывается, болен), бай имиш (говорят, богат). В кыргызском есть точно такое же различие: «келди» (пришёл — я видел) и «келиптир» (оказывается, пришёл).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ahmet evlenmiş, duydun mu?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ahmet evlenmiş, duydun mu?</strong><span>Ахмет, оказывается, женился, слышал?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dün gece kar yağmış.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dün gece kar yağmış.</strong><span>Вчера ночью, оказывается, выпал снег.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Telefonum sessizdeymiş, duymadım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Telefonum sessizdeymiş, duymadım.</strong><span>Оказывается, телефон был на беззвучном, я не услышал.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu film çok güzelmiş.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu film çok güzelmiş.</strong><span>Этот фильм, оказывается, очень хороший.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bir varmış, bir yokmuş...\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bir varmış, bir yokmuş...</strong><span>Жили-были… (букв. «был, не был»)</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Не используйте <code class=\"sfx\">-mIş</code> для того, что вы видели или сделали сами. Если сказать «Dün sinemaya gitmişim», получится «не помню, но, оказывается, я вчера ходил в кино». Правильно: Dün sinemaya gittim.</li><li><code class=\"sfx\">-mIş</code> используется и как прилагательное: pişmiş tavuk — приготовленная курица (см. раздел B2).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-DI</code> — видел сам, знаю; <code class=\"sfx\">-mIş</code> — услышал или заметил потом (в кыргызском «-ыптыр, экен»).</div>",
  "examples": [
   [
    "Ahmet evlenmiş, duydun mu?",
    "Ахмет, оказывается, женился, слышал?"
   ],
   [
    "Dün gece kar yağmış.",
    "Вчера ночью, оказывается, выпал снег."
   ],
   [
    "Telefonum sessizdeymiş, duymadım.",
    "Оказывается, телефон был на беззвучном, я не услышал."
   ],
   [
    "Bu film çok güzelmiş.",
    "Этот фильм, оказывается, очень хороший."
   ],
   [
    "Bir varmış, bir yokmuş...",
    "Жили-были… (букв. «был, не был»)"
   ]
  ]
 },
 {
  "id": 109,
  "guide": true,
  "section": "A2",
  "code": "A2.4",
  "level": "A2",
  "title": "Прошедшее время именных слов: -(y)DI, vardı / yoktu",
  "desc": "Чтобы ставить в прошедшее время предложения без глагола: «я устал(а)», «мы были дома», «у меня были деньги».",
  "duration": "5 мин",
  "requires": 108,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы ставить в прошедшее время предложения без глагола: «я устал(а)», «мы были дома», «у меня были деньги».</p><p><strong>Когда используем?</strong> Когда в прошедшее время ставятся существительное, прилагательное, слово в местном падеже (evde), а также var и yok.</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Слово + <code class=\"sfx\">-(y)DI</code> + личное окончание (группа 2)</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Лицо</th><th>yorgun</th><th>hasta</th><th>evde</th></tr></thead><tbody><tr><td>ben</td><td>yorgun<strong>dum</strong></td><td>hasta<strong>ydım</strong></td><td>evde<strong>ydim</strong></td></tr><tr><td>sen</td><td>yorgun<strong>dun</strong></td><td>hasta<strong>ydın</strong></td><td>evde<strong>ydin</strong></td></tr><tr><td>o</td><td>yorgun<strong>du</strong></td><td>hasta<strong>ydı</strong></td><td>evde<strong>ydi</strong></td></tr><tr><td>biz</td><td>yorgun<strong>duk</strong></td><td>hasta<strong>ydık</strong></td><td>evde<strong>ydik</strong></td></tr><tr><td>siz</td><td>yorgun<strong>dunuz</strong></td><td>hasta<strong>ydınız</strong></td><td>evde<strong>ydiniz</strong></td></tr><tr><td>onlar</td><td>yorgun<strong>lardı</strong></td><td>hasta<strong>lardı</strong></td><td>evde<strong>lerdi</strong></td></tr></tbody></table></div><p>Также: var → var<strong>dı</strong>, yok → yok<strong>tu</strong>, değil → değil<strong>di</strong>. В официальном письме пишется и раздельно: hasta idim = hastaydım.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «эле»: чарчаган элем (я устал), үйдө элек (мы были дома), бар эле (было), жок эле (не было), эмес эле (не был). Турецкое <code class=\"sfx\">idi</code> точно соответствует кыргызскому «эле».</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dün çok yorgundum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dün çok yorgundum.</strong><span>Вчера я очень устал(а).</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Geçen yıl öğrenciydim, şimdi çalışıyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Geçen yıl öğrenciydim, şimdi çalışıyorum.</strong><span>В прошлом году я был студентом, а сейчас работаю.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Saat beşte evdeydik.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Saat beşte evdeydik.</strong><span>В пять часов мы были дома.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Eskiden burada bir park vardı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Eskiden burada bir park vardı.</strong><span>Раньше здесь был парк.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Film güzel değildi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Film güzel değildi.</strong><span>Фильм был нехороший.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Neredeydin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Neredeydin?</strong><span>Где ты был(а)?</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Этот суффикс присоединяется к именным словам. С глаголом используется <code class=\"sfx\">-DI</code>: Okula gittim — я сходил в школу, но Okuldaydım — я был в школе.</li><li>Этот же <code class=\"sfx\">-(y)DI</code> в следующей теме присоединяется к глагольным формам: <code class=\"sfx\">-(I)yor</code> + <code class=\"sfx\">-du</code> = <code class=\"sfx\">-(I)yordu</code>.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)DI</code> = кыргызское «эле»: evdeydim — я был дома (үйдө элем), vardı — было (бар эле).</div>",
  "examples": [
   [
    "Dün çok yorgundum.",
    "Вчера я очень устал(а)."
   ],
   [
    "Geçen yıl öğrenciydim, şimdi çalışıyorum.",
    "В прошлом году я был студентом, а сейчас работаю."
   ],
   [
    "Saat beşte evdeydik.",
    "В пять часов мы были дома."
   ],
   [
    "Eskiden burada bir park vardı.",
    "Раньше здесь был парк."
   ],
   [
    "Film güzel değildi.",
    "Фильм был нехороший."
   ],
   [
    "Neredeydin?",
    "Где ты был(а)?"
   ]
  ]
 },
 {
  "id": 110,
  "guide": true,
  "section": "A2",
  "code": "A2.5",
  "level": "A2",
  "title": "Длительное действие в прошлом: -(I)yordu (Şimdiki zamanın hikâyesi)",
  "desc": "Чтобы сказать о действии, которое длилось в определённый момент в прошлом.",
  "duration": "5 мин",
  "requires": 109,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать о действии, которое длилось в определённый момент в прошлом. Когда мы рассказываем историю, этим временем описываем фон, то есть обстановку.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>В определённый момент в прошлом: Dün saat sekizde ne yapıyordun?</li><li>Одно действие длилось, и в это время произошло другое: Ders çalışıyordum, telefon çaldı.</li><li>Состояние, которое было раньше, а теперь его нет: Eskiden Bişkek'te yaşıyordum.</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-(I)yor</code> + <code class=\"sfx\">-du</code> + личное окончание (группа 2)</div><ul class=\"guide-list\"><li>gel<strong>iyordum</strong>, gel<strong>iyordun</strong>, gel<strong>iyordu</strong>, gel<strong>iyorduk</strong>, gel<strong>iyordunuz</strong>, gel<strong>iyorlardı</strong></li><li>Отрицание: gel<strong>miyordum</strong>, oku<strong>muyordum</strong>. Вопрос: Geliyor muydun?</li><li><code class=\"sfx\">-yor</code> никогда не меняется, поэтому суффикс после него всегда <code class=\"sfx\">-du</code>.</li></ul><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ып жаткан элем», в разговорной речи «-ып жаткам»: окуп жаткам (я читал), келе жаткан (шёл, направлялся).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yemek yiyorduk, kapı çaldı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yemek yiyorduk, kapı çaldı.</strong><span>Мы ели, и тут в дверь постучали.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dün akşam dokuzda film izliyordum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dün akşam dokuzda film izliyordum.</strong><span>Вчера в девять вечера я смотрел фильм.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Eskiden İngilizce bilmiyordum, şimdi biliyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Eskiden İngilizce bilmiyordum, şimdi biliyorum.</strong><span>Раньше я не знал английского, а теперь знаю.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Neden ağlıyordun?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Neden ağlıyordun?</strong><span>Почему ты плакал(а)?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hava çok güzeldi, güneş parlıyordu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hava çok güzeldi, güneş parlıyordu.</strong><span>Погода была чудесная, светило солнце.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-DI</code> показывает одно завершённое событие, а <code class=\"sfx\">-(I)yordu</code> — его фон: Kitap okuyordum (фон), annem geldi (событие).</li><li>Глаголы вроде bilmek, istemek, sevmek, когда описывают состояние в прошлом, обычно стоят в этой форме: Seni çok seviyordum.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(I)yordu</code> = кырг. «-ып жаткан элем»: действие, которое длилось в прошлом, или фон рассказа.</div>",
  "examples": [
   [
    "Yemek yiyorduk, kapı çaldı.",
    "Мы ели, и тут в дверь постучали."
   ],
   [
    "Dün akşam dokuzda film izliyordum.",
    "Вчера в девять вечера я смотрел фильм."
   ],
   [
    "Eskiden İngilizce bilmiyordum, şimdi biliyorum.",
    "Раньше я не знал английского, а теперь знаю."
   ],
   [
    "Neden ağlıyordun?",
    "Почему ты плакал(а)?"
   ],
   [
    "Hava çok güzeldi, güneş parlıyordu.",
    "Погода была чудесная, светило солнце."
   ]
  ]
 },
 {
  "id": 111,
  "guide": true,
  "section": "A2",
  "code": "A2.6",
  "level": "A2",
  "title": "Умение и возможность: -(y)Abil / -(y)AmA (Yeterlilik)",
  "desc": "Чтобы сказать «я могу / не могу», «возможно», «можно?».",
  "duration": "5 мин",
  "requires": 110,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать «я могу / не могу», «возможно», «можно?». Это одна из самых нужных форм в повседневной жизни.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Умение: Biraz Türkçe konuşabiliyorum.</li><li>Возможность: Akşam yağmur yağabilir.</li><li>Просьба о разрешении: Girebilir miyim?</li><li>Вежливая просьба: Bana yardım edebilir misiniz?</li><li>Невозможность: Bugün gelemem.</li></ul><h3>Формула</h3><ul class=\"guide-list\"><li>Утверждение: Глагол + <code class=\"sfx\">-(y)Abil</code> + суффикс времени + личное окончание</li><li>Отрицание: Глагол + <code class=\"sfx\">-(y)AmA</code> + суффикс времени + личное окончание</li></ul><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Время</th><th>Утверждение (yap-)</th><th>Отрицание (yap-)</th></tr></thead><tbody><tr><td>Широкое время</td><td>yap<strong>abilirim</strong></td><td>yap<strong>amam</strong></td></tr><tr><td>Настоящее время</td><td>yap<strong>abiliyorum</strong></td><td>yap<strong>amıyorum</strong></td></tr><tr><td>Прошедшее время</td><td>yap<strong>abildim</strong></td><td>yap<strong>amadım</strong></td></tr><tr><td>Будущее время</td><td>yap<strong>abileceğim</strong></td><td>yap<strong>amayacağım</strong></td></tr></tbody></table></div><p>У глаголов на гласную добавляется y: oku<strong>yabilirim</strong>, oku<strong>yamam</strong>. Часть <code class=\"sfx\">bil</code> никогда не меняется. Отрицание в широком времени: gelemem, gelemezsin, gelemez, gelemeyiz, gelemezsiniz, gelemezler.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-а ал / -й ал»: жасай алам (могу сделать), келе албайм (не могу прийти), окуй аласыңбы? (сможешь прочитать?). Построение почти одинаковое.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Biraz Türkçe konuşabiliyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Biraz Türkçe konuşabiliyorum.</strong><span>Я могу немного говорить по-турецки.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Pencereyi açabilir misin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Pencereyi açabilir misin?</strong><span>Можешь открыть окно?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Burada fotoğraf çekebilir miyim?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Burada fotoğraf çekebilir miyim?</strong><span>Здесь можно фотографировать?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Üzgünüm, yarın gelemem.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Üzgünüm, yarın gelemem.</strong><span>Извините, завтра я не смогу прийти.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dün çok yorgundum, ders çalışamadım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dün çok yorgundum, ders çalışamadım.</strong><span>Вчера я очень устал и не смог заниматься.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Akşam yağmur yağabilir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Akşam yağmur yağabilir.</strong><span>Вечером может пойти дождь.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>yapabilirim имеет два значения: «я умею, мне это по силам» и «я, возможно, сделаю». Значение понятно из ситуации.</li><li>Отрицание образуется через <code class=\"sfx\">-(y)AmA</code>: yapamam (а не yapabilmem).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)Abil</code> = «могу» (кырг. «-а алам»); <code class=\"sfx\">-(y)AmA</code> = «не могу» (кырг. «-а албайм»). Вежливая просьба: «...-(y)Abilir misiniz?»</div>",
  "examples": [
   [
    "Biraz Türkçe konuşabiliyorum.",
    "Я могу немного говорить по-турецки."
   ],
   [
    "Pencereyi açabilir misin?",
    "Можешь открыть окно?"
   ],
   [
    "Burada fotoğraf çekebilir miyim?",
    "Здесь можно фотографировать?"
   ],
   [
    "Üzgünüm, yarın gelemem.",
    "Извините, завтра я не смогу прийти."
   ],
   [
    "Dün çok yorgundum, ders çalışamadım.",
    "Вчера я очень устал и не смог заниматься."
   ],
   [
    "Akşam yağmur yağabilir.",
    "Вечером может пойти дождь."
   ]
  ]
 },
 {
  "id": 112,
  "guide": true,
  "section": "A2",
  "code": "A2.7",
  "level": "A2",
  "title": "Долженствование и необходимость: -mAlI, -mAk zorunda, lazım / gerek (Gereklilik)",
  "desc": "Чтобы сказать «надо», «я обязан», «необходимо» и чтобы давать советы.",
  "duration": "5 мин",
  "requires": 111,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать «надо», «я обязан», «необходимо» и чтобы давать советы.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Совет или внутренний долг: Daha çok su içmelisin.</li><li>Внешняя обязанность (правило, вынужденность): Pasaport göstermek zorundayız.</li><li>Общая необходимость: Vize almak lazım.</li><li>Обязанность конкретного человека: Senin dinlenmen lazım.</li></ul><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Конструкция</th><th>Формула</th><th>Пример</th></tr></thead><tbody><tr><td>Совет, долг</td><td>Глагол + <code class=\"sfx\">-mAlI</code> + лицо (группа 1)</td><td>git<strong>meliyim</strong>, git<strong>melisin</strong>, git<strong>meli</strong>, git<strong>meliyiz</strong>, git<strong>melisiniz</strong>, git<strong>meliler</strong></td></tr><tr><td>Вынужденность</td><td>Глагол + <code class=\"sfx\">-mAk zorunda</code> + лицо (группа 1)</td><td>gitmek zorunda<strong>yım</strong>, gitmek zorunda<strong>sın</strong></td></tr><tr><td>Общая необходимость</td><td>Глагол + <code class=\"sfx\">-mAk lazım / gerek</code></td><td>Gitmek lazım.</td></tr><tr><td>Обязанность конкретного человека</td><td>Глагол + <code class=\"sfx\">-mA</code> + притяжательный аффикс + <code class=\"sfx\">lazım / gerek</code></td><td>git<strong>mem</strong>, git<strong>men</strong>, git<strong>mesi</strong>, git<strong>memiz</strong>, git<strong>meniz</strong>, git<strong>meleri</strong> lazım</td></tr></tbody></table></div><p>Отрицание: git<strong>memeliyim</strong> — мне не следует идти. Прошедшее время: git<strong>meliydim</strong> — мне надо было пойти; gitmek zorunda kaldım — я был вынужден пойти.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ыш керек»: барышым керек (мне надо идти), барышың керек (тебе надо идти). Последняя конструкция точно совпадает с кыргызской: Benim gitmem lazım — Менин барышым керек (мне нужно идти).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yarın erken kalkmalıyım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yarın erken kalkmalıyım.</strong><span>Завтра мне нужно встать рано.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Gece geç yatmamalısın.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Gece geç yatmamalısın.</strong><span>Тебе не стоит ложиться поздно.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Okulda üniforma giymek zorundayız.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Okulda üniforma giymek zorundayız.</strong><span>В школе мы обязаны носить форму.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ekmek almak lazım, evde hiç kalmamış.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ekmek almak lazım, evde hiç kalmamış.</strong><span>Надо купить хлеба, дома его совсем не осталось.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Senin biraz dinlenmen gerek.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Senin biraz dinlenmen gerek.</strong><span>Тебе нужно немного отдохнуть.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Toplantıya gitmek zorunda kaldım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Toplantıya gitmek zorunda kaldım.</strong><span>Мне пришлось пойти на собрание.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-mAlI</code> чаще всего выражает совет или внутренний долг; <code class=\"sfx\">-mAk zorunda</code> значит «я вынужден, даже если не хочу».</li><li>Gitmem lazım — мне нужно идти. А Gitmem само по себе значит «я не пойду» (отрицание широкого времени). Не путайте.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mAlI</code> — совет, долг; <code class=\"sfx\">-mAk zorunda</code> — вынужденность; <code class=\"sfx\">-mAsI lazım</code> — «ему (ей) нужно …».</div>",
  "examples": [
   [
    "Yarın erken kalkmalıyım.",
    "Завтра мне нужно встать рано."
   ],
   [
    "Gece geç yatmamalısın.",
    "Тебе не стоит ложиться поздно."
   ],
   [
    "Okulda üniforma giymek zorundayız.",
    "В школе мы обязаны носить форму."
   ],
   [
    "Ekmek almak lazım, evde hiç kalmamış.",
    "Надо купить хлеба, дома его совсем не осталось."
   ],
   [
    "Senin biraz dinlenmen gerek.",
    "Тебе нужно немного отдохнуть."
   ],
   [
    "Toplantıya gitmek zorunda kaldım.",
    "Мне пришлось пойти на собрание."
   ]
  ]
 },
 {
  "id": 113,
  "guide": true,
  "section": "A2",
  "code": "A2.8",
  "level": "A2",
  "title": "Желание и предложение: -mAk istemek, -(y)AyIm, -(y)AlIm, -sIn (İstek kipi)",
  "desc": "Чтобы выразить своё желание, предложить сделать что-то вместе, предложить помощь и дать распоряжение третьему лицу.",
  "duration": "5 мин",
  "requires": 112,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выразить своё желание, предложить сделать что-то вместе, предложить помощь и дать распоряжение третьему лицу.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Желание: Türkiye'de okumak istiyorum.</li><li>Предложение сделать что-то вместе: Hadi sinemaya gidelim!</li><li>Предложение помощи: Çantanızı taşıyayım mı?</li><li>Просьба о совете: Ne yapalım?</li><li>Распоряжение или разрешение для третьего лица: Ali içeri girsin.</li></ul><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Значение</th><th>Формула</th><th>Пример</th></tr></thead><tbody><tr><td>Желание</td><td>Глагол + <code class=\"sfx\">-mAk</code> + istemek</td><td>gitmek istiyorum, gitmek istemiyorum, gitmek ister misin?</td></tr><tr><td>«давай я …» (ben)</td><td>Глагол + <code class=\"sfx\">-(y)AyIm</code></td><td>gid<strong>eyim</strong>, oku<strong>yayım</strong>; вопрос: gideyim mi?</td></tr><tr><td>«давайте …» (biz)</td><td>Глагол + <code class=\"sfx\">-(y)AlIm</code></td><td>gid<strong>elim</strong>, oku<strong>yalım</strong>; вопрос: gidelim mi?</td></tr><tr><td>«пусть …» (o, onlar)</td><td>Глагол + <code class=\"sfx\">-sIn</code> / <code class=\"sfx\">-sInlAr</code></td><td>gel<strong>sin</strong>, otur<strong>sun</strong>, gel<strong>sinler</strong></td></tr></tbody></table></div><p>Отрицание: git<strong>meyelim</strong> — давайте не пойдём; git<strong>mesin</strong> — пусть не идёт.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-гым келет» (баргым келет — хочу пойти), «-айын» (барайын — давай я пойду), «-алы» (баралы — пойдём), «-сын» (келсин — пусть придёт). Последние три работают точно так же, как в кыргызском.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu akşam evde kalmak istiyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu akşam evde kalmak istiyorum.</strong><span>Сегодня вечером я хочу остаться дома.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ne yemek istersin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ne yemek istersin?</strong><span>Что ты хочешь поесть?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yorulduk, biraz oturalım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yorulduk, biraz oturalım.</strong><span>Мы устали, давайте немного посидим.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kapıyı kapatayım mı?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kapıyı kapatayım mı?</strong><span>Мне закрыть дверь?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hadi, geç kalmayalım!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hadi, geç kalmayalım!</strong><span>Давай, не будем опаздывать!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Çocuklar biraz oynasın.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Çocuklar biraz oynasın.</strong><span>Пусть дети немного поиграют.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Не переводите дословно с кыргызского «баргым келет». В турецком основная конструкция — gitmek istiyorum. (Форма «gidesim geldi» тоже есть, но она относится к уровню B2.)</li><li>Как сказать о желании другого человека (Annem gelmemi istiyor — Мама хочет, чтобы я пришёл) — в разделе B1.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mAk istemek</code> = «хочу …» (кырг. «-гым келет»); <code class=\"sfx\">-(y)AyIm</code> = «давай я …» («-айын»); <code class=\"sfx\">-(y)AlIm</code> = «давайте …» («-алы»); <code class=\"sfx\">-sIn</code> = «пусть …» («-сын»).</div>",
  "examples": [
   [
    "Bu akşam evde kalmak istiyorum.",
    "Сегодня вечером я хочу остаться дома."
   ],
   [
    "Ne yemek istersin?",
    "Что ты хочешь поесть?"
   ],
   [
    "Yorulduk, biraz oturalım.",
    "Мы устали, давайте немного посидим."
   ],
   [
    "Kapıyı kapatayım mı?",
    "Мне закрыть дверь?"
   ],
   [
    "Hadi, geç kalmayalım!",
    "Давай, не будем опаздывать!"
   ],
   [
    "Çocuklar biraz oynasın.",
    "Пусть дети немного поиграют."
   ]
  ]
 },
 {
  "id": 114,
  "guide": true,
  "section": "A2",
  "code": "A2.9",
  "level": "A2",
  "title": "«Имя» глагола: -mAk, -mA и падежи (İsim-fiil)",
  "desc": "Чтобы использовать глагол как существительное: «люблю читать», «я начал работать», «боюсь выступать».",
  "duration": "5 мин",
  "requires": 113,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы использовать глагол как существительное: «люблю читать», «я начал работать», «боюсь выступать». Многие глаголы требуют, чтобы второй глагол стоял именно в этой форме.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Когда называем само действие: Yüzmek çok sağlıklı.</li><li>Вместе с другим глаголом: Okumayı seviyorum.</li><li>Когда говорим о цели: Türkçe öğrenmek için geldim.</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-mAk</code> или <code class=\"sfx\">-mA</code> + падеж. Падеж выбирает главный глагол:</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Падеж</th><th>Формула</th><th>Глаголы, требующие этот падеж</th><th>Пример</th></tr></thead><tbody><tr><td>Винительный</td><td><code class=\"sfx\">-mAyI</code></td><td>sevmek, unutmak, denemek, öğrenmek, düşünmek, tercih etmek</td><td>Yüzmeyi seviyorum.</td></tr><tr><td>Дательный</td><td><code class=\"sfx\">-mAyA</code></td><td>başlamak, çalışmak (стараться), karar vermek, devam etmek, alışmak</td><td>Okumaya başladım.</td></tr><tr><td>Исходный</td><td><code class=\"sfx\">-mAktAn</code></td><td>hoşlanmak, korkmak, vazgeçmek, bıkmak</td><td>Konuşmaktan korkuyorum.</td></tr><tr><td>Цель</td><td><code class=\"sfx\">-mAk için</code></td><td>—</td><td>Öğrenmek için geldim.</td></tr></tbody></table></div><p>Отрицательная форма: Geç kalmamaya çalış. — Постарайся не опоздать.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-уу», «-ганды», «-уу үчүн»: окуганды жакшы көрөм (люблю читать), сүйлөөдөн коркомун (боюсь говорить), үйрөнүү үчүн келдим (пришёл, чтобы учиться).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sabahları yürüyüş yapmayı seviyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sabahları yürüyüş yapmayı seviyorum.</strong><span>Я люблю гулять по утрам.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Geçen ay Türkçe öğrenmeye başladım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Geçen ay Türkçe öğrenmeye başladım.</strong><span>В прошлом месяце я начал учить турецкий.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kapıyı kilitlemeyi unuttum!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kapıyı kilitlemeyi unuttum!</strong><span>Я забыл запереть дверь!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Herkesin önünde konuşmaktan korkuyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Herkesin önünde konuşmaktan korkuyorum.</strong><span>Я боюсь выступать перед всеми.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sigarayı bırakmaya karar verdim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sigarayı bırakmaya karar verdim.</strong><span>Я решил бросить курить.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Para biriktirmek için çalışıyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Para biriktirmek için çalışıyorum.</strong><span>Я работаю, чтобы накопить денег.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Новый глагол учите вместе с падежом, которого он требует: başlamak → <code class=\"sfx\">-mAyA</code>, sevmek → <code class=\"sfx\">-mAyI</code>, korkmak → <code class=\"sfx\">-mAktAn</code>.</li><li>Хотя по-кыргызски говорят «иштей баштадым» (без падежа), в турецком нужен дательный падеж: Çalışmaya başladım.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mAk / -mA</code> — «имя» глагола. Падеж выбирает главный глагол: sevmek → <code class=\"sfx\">-mAyI</code>, başlamak → <code class=\"sfx\">-mAyA</code>, korkmak → <code class=\"sfx\">-mAktAn</code>.</div>",
  "examples": [
   [
    "Sabahları yürüyüş yapmayı seviyorum.",
    "Я люблю гулять по утрам."
   ],
   [
    "Geçen ay Türkçe öğrenmeye başladım.",
    "В прошлом месяце я начал учить турецкий."
   ],
   [
    "Kapıyı kilitlemeyi unuttum!",
    "Я забыл запереть дверь!"
   ],
   [
    "Herkesin önünde konuşmaktan korkuyorum.",
    "Я боюсь выступать перед всеми."
   ],
   [
    "Sigarayı bırakmaya karar verdim.",
    "Я решил бросить курить."
   ],
   [
    "Para biriktirmek için çalışıyorum.",
    "Я работаю, чтобы накопить денег."
   ]
  ]
 },
 {
  "id": 115,
  "guide": true,
  "section": "A2",
  "code": "A2.10",
  "level": "A2",
  "title": "Сравнение: daha, en, kadar, gibi (Karşılaştırma)",
  "desc": "Чтобы сравнивать предметы и людей: «больше, чем …», «самый лучший», «как …», «такой же, как …».",
  "duration": "5 мин",
  "requires": 114,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сравнивать предметы и людей: «больше, чем …», «самый лучший», «как …», «такой же, как …».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Сравниваем два предмета: Ankara İstanbul'dan daha sakin.</li><li>Превосходная степень: Sınıfın en çalışkan öğrencisi Aybek.</li><li>Равенство: Kardeşim benim kadar uzun.</li><li>Сходство: O da benim gibi düşünüyor.</li></ul><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Значение</th><th>Формула</th><th>Пример</th></tr></thead><tbody><tr><td>более … (чем)</td><td>X + <code class=\"sfx\">-DAn</code> + (daha) + прилагательное</td><td>Çay kahveden (daha) ucuz.</td></tr><tr><td>менее … (чем)</td><td>X + <code class=\"sfx\">-DAn</code> + daha az + прилагательное</td><td>Bu yol öbüründen daha az kalabalık.</td></tr><tr><td>самый</td><td>en + прилагательное</td><td>en güzel, en büyük</td></tr><tr><td>такой же, как (равенство)</td><td>X + kadar + прилагательное</td><td>Ali kadar hızlı</td></tr><tr><td>как, словно (сходство)</td><td>X + gibi</td><td>bir çocuk gibi</td></tr></tbody></table></div><p>Личные местоимения с kadar и gibi стоят в родительном падеже: benim gibi, senin kadar, onun gibi, bizim kadar, sizin gibi. Но: onlar gibi, onlar kadar.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-дан …ыраак», «эң», «-дай», «-чалык», «сыяктуу». Падеж тоже совпадает: Ankara İstanbul'dan daha sakin — Анкара Стамбулдан тынчыраак (Анкара спокойнее Стамбула).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu telefon öbüründen daha pahalı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu telefon öbüründen daha pahalı.</strong><span>Этот телефон дороже того.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bugün dünden daha soğuk.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bugün dünden daha soğuk.</strong><span>Сегодня холоднее, чем вчера.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkiye&#x27;nin en kalabalık şehri İstanbul.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkiye'nin en kalabalık şehri İstanbul.</strong><span>Самый многолюдный город Турции — Стамбул.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kardeşim de benim kadar uzun.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kardeşim de benim kadar uzun.</strong><span>Мой брат тоже такой же высокий, как я.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu çay bal gibi tatlı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu çay bal gibi tatlı.</strong><span>Этот чай сладкий, как мёд.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sen de benim gibi düşünüyorsun.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sen de benim gibi düşünüyorsun.</strong><span>Ты тоже думаешь, как я.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>У слова daha есть ещё два значения: «ещё (один)» (Bir çay daha — ещё один чай) и «ещё (не)» (Daha gelmedi — ещё не пришёл). Об этом — в теме B1.18.</li><li>kadar означает также «до»: akşama kadar — до вечера (A2.11).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-DAn daha</code> = «более …, чем» (кырг. «-дан …ыраак»); en = «самый» («эң»); kadar = «такой же, как» («-чалык»); gibi = «как, словно» («сыяктуу, -дай»).</div>",
  "examples": [
   [
    "Bu telefon öbüründen daha pahalı.",
    "Этот телефон дороже того."
   ],
   [
    "Bugün dünden daha soğuk.",
    "Сегодня холоднее, чем вчера."
   ],
   [
    "Türkiye'nin en kalabalık şehri İstanbul.",
    "Самый многолюдный город Турции — Стамбул."
   ],
   [
    "Kardeşim de benim kadar uzun.",
    "Мой брат тоже такой же высокий, как я."
   ],
   [
    "Bu çay bal gibi tatlı.",
    "Этот чай сладкий, как мёд."
   ],
   [
    "Sen de benim gibi düşünüyorsun.",
    "Ты тоже думаешь, как я."
   ]
  ]
 },
 {
  "id": 116,
  "guide": true,
  "section": "A2",
  "code": "A2.11",
  "level": "A2",
  "title": "Послелоги: için, ile, göre, kadar, beri, önce, sonra (Edatlar)",
  "desc": "Чтобы добавить в предложение значения причины, цели, орудия, времени и направления.",
  "duration": "6 мин",
  "requires": 115,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы добавить в предложение значения причины, цели, орудия, времени и направления. Они точно соответствуют кыргызским «үчүн, менен, боюнча, бери, чейин, мурун, кийин».</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Каждый послелог требует, чтобы слово перед ним стояло в определённом падеже:</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Послелог</th><th>Слово перед ним</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>için — для, ради</td><td>основной падеж (местоимение — родительный)</td><td>Senin için geldim.</td><td>Я пришёл ради тебя.</td></tr><tr><td>ile / <code class=\"sfx\">-(y)lA</code> — с, на (чём)</td><td>основной падеж (местоимение — родительный)</td><td>Otobüsle gittim.</td><td>Я поехал на автобусе.</td></tr><tr><td>hakkında — о, про</td><td>основной падеж (местоимение — родительный)</td><td>Türkiye hakkında bir kitap</td><td>книга о Турции</td></tr><tr><td>göre — по, по мнению</td><td>дательный <code class=\"sfx\">-(y)A</code></td><td>Bana göre bu doğru değil.</td><td>По-моему, это неправильно.</td></tr><tr><td>kadar — до</td><td>дательный <code class=\"sfx\">-(y)A</code></td><td>Akşama kadar çalıştım.</td><td>Я работал до вечера.</td></tr><tr><td>karşı — против, от</td><td>дательный <code class=\"sfx\">-(y)A</code></td><td>Soğuğa karşı çay iç.</td><td>Пей чай от холода.</td></tr><tr><td>doğru — к, в сторону</td><td>дательный <code class=\"sfx\">-(y)A</code></td><td>Eve doğru yürüdük.</td><td>Мы пошли в сторону дома.</td></tr><tr><td>beri — с (каких пор)</td><td>исходный <code class=\"sfx\">-DAn</code></td><td>Sabahtan beri bekliyorum.</td><td>Я жду с самого утра.</td></tr><tr><td>önce — до, перед</td><td>исходный <code class=\"sfx\">-DAn</code></td><td>Dersten önce kahve içtim.</td><td>Перед уроком я выпил кофе.</td></tr><tr><td>sonra — после</td><td>исходный <code class=\"sfx\">-DAn</code></td><td>Yemekten sonra yürüyelim.</td><td>После еды давай прогуляемся.</td></tr><tr><td>başka — кроме</td><td>исходный <code class=\"sfx\">-DAn</code></td><td>Senden başka kimse yok.</td><td>Кроме тебя, никого нет.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> и послелоги, и падежи, которых они требуют, почти одинаковы: «-га чейин» (до), «-дан бери» (с), «-дан мурун» (перед), «-дан кийин» (после), «-га карай» (в сторону).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bunu senin için aldım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bunu senin için aldım.</strong><span>Я купил это для тебя.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Okula metroyla gidiyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Okula metroyla gidiyorum.</strong><span>В школу я езжу на метро.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hava durumuna göre yarın yağmur var.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hava durumuna göre yarın yağmur var.</strong><span>По прогнозу погоды завтра будет дождь.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Saat beşe kadar ofisteyim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Saat beşe kadar ofisteyim.</strong><span>До пяти часов я в офисе.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dersten sonra kütüphaneye gidelim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dersten sonra kütüphaneye gidelim.</strong><span>После урока пойдём в библиотеку.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Личные местоимения с için, ile, gibi, kadar стоят в родительном падеже: benim için, senin gibi, onun kadar, bizimle. Но onlar не меняется: onlar için, onlarla.</li><li>Когда ile пишется слитно со словом, он становится <code class=\"sfx\">-(y)lA</code>: kalem<strong>le</strong>, araba<strong>yla</strong>, annem<strong>le</strong>.</li><li>Со словами времени значение «уже …, с тех пор» передаёт и <code class=\"sfx\">-DIr</code>: İki yıldır Türkçe öğreniyorum. — Я учу турецкий уже два года.</li><li>С глаголом «до» и «после» строятся иначе: <code class=\"sfx\">-mAdAn önce</code>, <code class=\"sfx\">-DIktAn sonra</code> (A2.14).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> için = для, ile = с, göre = по (мнению), <code class=\"sfx\">-A kadar</code> = до, <code class=\"sfx\">-DAn beri</code> = с (каких пор). Падежи — как в кыргызском.</div>",
  "examples": [
   [
    "Bunu senin için aldım.",
    "Я купил это для тебя."
   ],
   [
    "Okula metroyla gidiyorum.",
    "В школу я езжу на метро."
   ],
   [
    "Hava durumuna göre yarın yağmur var.",
    "По прогнозу погоды завтра будет дождь."
   ],
   [
    "Saat beşe kadar ofisteyim.",
    "До пяти часов я в офисе."
   ],
   [
    "Dersten sonra kütüphaneye gidelim.",
    "После урока пойдём в библиотеку."
   ],
   [
    "Senin için geldim.",
    "Я пришёл ради тебя."
   ],
   [
    "Otobüsle gittim.",
    "Я поехал на автобусе."
   ],
   [
    "Türkiye hakkında bir kitap",
    "книга о Турции"
   ],
   [
    "Bana göre bu doğru değil.",
    "По-моему, это неправильно."
   ],
   [
    "Akşama kadar çalıştım.",
    "Я работал до вечера."
   ],
   [
    "Soğuğa karşı çay iç.",
    "Пей чай от холода."
   ],
   [
    "Eve doğru yürüdük.",
    "Мы пошли в сторону дома."
   ],
   [
    "Sabahtan beri bekliyorum.",
    "Я жду с самого утра."
   ],
   [
    "Dersten önce kahve içtim.",
    "Перед уроком я выпил кофе."
   ],
   [
    "Yemekten sonra yürüyelim.",
    "После еды давай прогуляемся."
   ],
   [
    "Senden başka kimse yok.",
    "Кроме тебя, никого нет."
   ]
  ]
 },
 {
  "id": 117,
  "guide": true,
  "section": "A2",
  "code": "A2.12",
  "level": "A2",
  "title": "Суффикс -ki: evdeki, bugünkü, benimki",
  "desc": "Чтобы образовывать слова вроде «тот, что дома», «сегодняшний», «мой (моя, моё)».",
  "duration": "5 мин",
  "requires": 116,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы образовывать слова вроде «тот, что дома», «сегодняшний», «мой (моя, моё)». Этот суффикс делает предложение короче и используется очень часто.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Место: masadaki kitap — книга, которая на столе</li><li>Время: yarınki toplantı — завтрашнее собрание</li><li>Принадлежность: Benim telefonum eski, seninki yeni. — Мой телефон старый, а твой новый.</li></ul><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип</th><th>Формула</th><th>Пример</th></tr></thead><tbody><tr><td>Место</td><td>местный падеж <code class=\"sfx\">-DA</code> + <code class=\"sfx\">-ki</code></td><td>ev<strong>deki</strong>, okul<strong>daki</strong>, İstanbul'<strong>daki</strong></td></tr><tr><td>Время</td><td>слово времени + <code class=\"sfx\">-ki</code></td><td>yarın<strong>ki</strong>, akşam<strong>ki</strong>, bugün<strong>kü</strong>, dün<strong>kü</strong></td></tr><tr><td>Принадлежность</td><td>родительный <code class=\"sfx\">-(n)In</code> + <code class=\"sfx\">-ki</code></td><td>benim<strong>ki</strong>, senin<strong>ki</strong>, onun<strong>ki</strong>, Ali'nin<strong>ki</strong></td></tr></tbody></table></div><p><code class=\"sfx\">-ki</code> не подчиняется гармонии гласных: почти всегда остаётся <code class=\"sfx\">-ki</code>. Исключения: bugünkü, dünkü, öbürkü.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-дагы», «-кы», «-ныкы»: үйдөгү (тот, что дома), эртеңки (завтрашний), меники (мой), Алиники (Алин). Значение полностью совпадает.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Buzdolabındaki sütü içtin mi?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Buzdolabındaki sütü içtin mi?</strong><span>Ты выпил молоко, которое было в холодильнике?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dünkü maçı izledin mi?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dünkü maçı izledin mi?</strong><span>Ты смотрел вчерашний матч?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu kalem senin mi? — Hayır, benimki mavi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu kalem senin mi? — Hayır, benimki mavi.</strong><span>Это твоя ручка? — Нет, моя синяя.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bizim sınıftaki öğrenciler çok çalışkan.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bizim sınıftaki öğrenciler çok çalışkan.</strong><span>Ученики в нашем классе очень старательные.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Akşamki yemek çok lezzetliydi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Akşamki yemek çok lezzetliydi.</strong><span>Ужин был очень вкусным.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>К слову с <code class=\"sfx\">-ki</code> можно добавлять и другие суффиксы: evdeki<strong>ler</strong> — те, кто дома; senin<strong>kini</strong> — твой (в винительном падеже).</li><li>Суффикс <code class=\"sfx\">-ki</code> пишется слитно (evdeki). А союз ki пишется раздельно (B2.12).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-ki</code> = кыргызские «-дагы, -кы, -ныкы»: evdeki — тот, что дома; yarınki — завтрашний; benimki — мой.</div>",
  "examples": [
   [
    "Buzdolabındaki sütü içtin mi?",
    "Ты выпил молоко, которое было в холодильнике?"
   ],
   [
    "Dünkü maçı izledin mi?",
    "Ты смотрел вчерашний матч?"
   ],
   [
    "Bu kalem senin mi? — Hayır, benimki mavi.",
    "Это твоя ручка? — Нет, моя синяя."
   ],
   [
    "Bizim sınıftaki öğrenciler çok çalışkan.",
    "Ученики в нашем классе очень старательные."
   ],
   [
    "Akşamki yemek çok lezzetliydi.",
    "Ужин был очень вкусным."
   ]
  ]
 },
 {
  "id": 118,
  "guide": true,
  "section": "A2",
  "code": "A2.13",
  "level": "A2",
  "title": "-(y)ken: «когда был …», «пока …»",
  "desc": "Чтобы назвать момент, когда длится какое-то действие или состояние: «когда я был ребёнком», «по дороге домой».",
  "duration": "5 мин",
  "requires": 117,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы назвать момент, когда длится какое-то действие или состояние: «когда я был ребёнком», «по дороге домой».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Состояние (с именным словом): Çocukken köyde yaşıyorduk.</li><li>Длящееся действие (с глаголом): Eve dönerken ekmek aldım.</li><li>Противопоставление: Herkes çalışırken sen uyuyorsun!</li></ul><h3>Формула</h3><ul class=\"guide-list\"><li>Именное слово + <code class=\"sfx\">-(y)ken</code>: çocuk<strong>ken</strong>, öğrenci<strong>yken</strong>, evde<strong>yken</strong>, hasta<strong>yken</strong></li><li>Глагол + <code class=\"sfx\">-(A/I)r</code> + <code class=\"sfx\">-ken</code>: gel<strong>irken</strong>, oku<strong>rken</strong>, yap<strong>arken</strong></li><li>Отрицание: Глагол + <code class=\"sfx\">-mAz</code> + <code class=\"sfx\">-ken</code>: gel<strong>mezken</strong></li><li><code class=\"sfx\">-ken</code> не меняется и не принимает личных окончаний. Кто действует, понятно из предложения: Ben evdeyken... — Когда я был дома...</li></ul><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ган кезде», «-ып жатканда», «-а жатып»: бала кезимде (когда я был ребёнком), үйгө кайтып баратып (возвращаясь домой), тамак жеп жатып (во время еды).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Öğrenciyken bir kafede çalışıyordum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Öğrenciyken bir kafede çalışıyordum.</strong><span>Когда я был студентом, я работал в кафе.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yemek yerken konuşma!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yemek yerken konuşma!</strong><span>Не разговаривай во время еды!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Otobüsü beklerken müzik dinledim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Otobüsü beklerken müzik dinledim.</strong><span>Пока ждал автобус, я слушал музыку.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ben yokken kim geldi?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ben yokken kim geldi?</strong><span>Кто приходил, пока меня не было?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkiye&#x27;deyken mutlaka Kapadokya&#x27;yı gör.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkiye'deyken mutlaka Kapadokya'yı gör.</strong><span>Когда будешь в Турции, обязательно посмотри Каппадокию.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-ken</code> не присоединяется прямо к основе глагола: не gelken, а gelirken.</li><li>Подлежащее в двух частях может быть одним и тем же или разным: Ben uyurken annem geldi. — Пока я спал, пришла мама.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)ken</code> = «когда …, пока …» (кырг. «...кезде, ...ып жатканда»). С глаголом: <code class=\"sfx\">-(A/I)r</code> + <code class=\"sfx\">ken</code> (gelirken).</div>",
  "examples": [
   [
    "Öğrenciyken bir kafede çalışıyordum.",
    "Когда я был студентом, я работал в кафе."
   ],
   [
    "Yemek yerken konuşma!",
    "Не разговаривай во время еды!"
   ],
   [
    "Otobüsü beklerken müzik dinledim.",
    "Пока ждал автобус, я слушал музыку."
   ],
   [
    "Ben yokken kim geldi?",
    "Кто приходил, пока меня не было?"
   ],
   [
    "Türkiye'deyken mutlaka Kapadokya'yı gör.",
    "Когда будешь в Турции, обязательно посмотри Каппадокию."
   ]
  ]
 },
 {
  "id": 119,
  "guide": true,
  "section": "A2",
  "code": "A2.14",
  "level": "A2",
  "title": "Последовательность во времени: -DIktAn sonra, -mAdAn önce, -(y)IncA",
  "desc": "Чтобы сказать, какое из двух действий произошло раньше, а какое позже: «после того как поел», «перед сном», «когда пришёл».",
  "duration": "5 мин",
  "requires": 118,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать, какое из двух действий произошло раньше, а какое позже: «после того как поел», «перед сном», «когда пришёл».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Значение</th><th>Формула</th><th>Пример</th><th>В кыргызском</th></tr></thead><tbody><tr><td>после того как …</td><td>Глагол + <code class=\"sfx\">-DIktAn sonra</code></td><td>ye<strong>dikten sonra</strong>, yap<strong>tıktan sonra</strong>, oku<strong>duktan sonra</strong></td><td>жегенден кийин</td></tr><tr><td>перед тем как …</td><td>Глагол + <code class=\"sfx\">-mAdAn önce</code></td><td>ye<strong>meden önce</strong>, yat<strong>madan önce</strong></td><td>жээрден мурун</td></tr><tr><td>когда …, как только …</td><td>Глагол + <code class=\"sfx\">-(y)IncA</code></td><td>gel<strong>ince</strong>, oku<strong>yunca</strong>, gör<strong>ünce</strong>, duy<strong>unca</strong></td><td>келгенде, көргөндө</td></tr></tbody></table></div><p>Эти формы не принимают личных окончаний: кто действует, понятно из предложения.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-гандан кийин», «-ардан мурун», «-ганда». Значения совпадают.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dersten çıktıktan sonra seni ararım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dersten çıktıktan sonra seni ararım.</strong><span>Когда выйду с урока, позвоню тебе.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Üniversiteyi bitirdikten sonra ne yapacaksın?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Üniversiteyi bitirdikten sonra ne yapacaksın?</strong><span>Что ты будешь делать после окончания университета?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yatmadan önce dişlerini fırçala.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yatmadan önce dişlerini fırçala.</strong><span>Перед сном почисти зубы.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yemek yemeden önce ellerini yıka.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yemek yemeden önce ellerini yıka.</strong><span>Перед едой вымой руки.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Eve gelince bana mesaj at.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Eve gelince bana mesaj at.</strong><span>Когда придёшь домой, напиши мне.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Haberi duyunca çok sevindim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Haberi duyunca çok sevindim.</strong><span>Когда я услышал новость, я очень обрадовался.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>В <code class=\"sfx\">-mAdAn önce</code> есть <code class=\"sfx\">-mA</code>, но значение не отрицательное: yemeden önce — «перед едой». А yemeden без önce значит «не поев» (B1.13).</li><li><code class=\"sfx\">-(y)IncA</code> обычно значит «как только произошло одно, сразу произошло другое».</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-DIktAn sonra</code> = «после того как»; <code class=\"sfx\">-mAdAn önce</code> = «перед тем как»; <code class=\"sfx\">-(y)IncA</code> = «когда, как только».</div>",
  "examples": [
   [
    "Dersten çıktıktan sonra seni ararım.",
    "Когда выйду с урока, позвоню тебе."
   ],
   [
    "Üniversiteyi bitirdikten sonra ne yapacaksın?",
    "Что ты будешь делать после окончания университета?"
   ],
   [
    "Yatmadan önce dişlerini fırçala.",
    "Перед сном почисти зубы."
   ],
   [
    "Yemek yemeden önce ellerini yıka.",
    "Перед едой вымой руки."
   ],
   [
    "Eve gelince bana mesaj at.",
    "Когда придёшь домой, напиши мне."
   ],
   [
    "Haberi duyunca çok sevindim.",
    "Когда я услышал новость, я очень обрадовался."
   ]
  ]
 },
 {
  "id": 120,
  "guide": true,
  "section": "A2",
  "code": "A2.15",
  "level": "A2",
  "title": "Связь действий: -(y)Ip и -(y)ArAk",
  "desc": "Чтобы назвать несколько действий подряд в одном предложении («встал, умылся и вышел») и сказать, каким образом выполняется действие («прибежал»,…",
  "duration": "5 мин",
  "requires": 119,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы назвать несколько действий подряд в одном предложении («встал, умылся и вышел») и сказать, каким образом выполняется действие («прибежал», «говорил, смеясь»).</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li><code class=\"sfx\">-(y)Ip</code> — действия одно за другим, «сделав …, потом»: Eve gidip dinleneceğim.</li><li><code class=\"sfx\">-(y)ArAk</code> — способ действия, ответ на вопрос «как?»: Koşarak geldi.</li></ul><h3>Формула</h3><ul class=\"guide-list\"><li>Глагол + <code class=\"sfx\">-(y)Ip</code>: kalk<strong>ıp</strong>, gel<strong>ip</strong>, oku<strong>yup</strong>, gör<strong>üp</strong></li><li>Глагол + <code class=\"sfx\">-(y)ArAk</code>: gül<strong>erek</strong>, koş<strong>arak</strong>, oku<strong>yarak</strong></li><li>Обе формы не принимают суффиксов времени и лица: время и лицо берутся от последнего глагола предложения. Kalkıp gittim — я встал и ушёл (оба действия — прошедшее время, 1-е лицо).</li></ul><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ып»: туруп (встав), барып (сходив), күлүп (смеясь). И <code class=\"sfx\">-(y)Ip</code>, и <code class=\"sfx\">-(y)ArAk</code> на кыргызский обычно переводятся формой «-ып».</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sabah kalkıp duş aldım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sabah kalkıp duş aldım.</strong><span>Утром я встал и принял душ.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Markete gidip süt alır mısın?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Markete gidip süt alır mısın?</strong><span>Сходишь в магазин за молоком?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Oturup biraz konuşalım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Oturup biraz konuşalım.</strong><span>Давай сядем и немного поговорим.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Çocuk ağlayarak annesine koştu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Çocuk ağlayarak annesine koştu.</strong><span>Ребёнок с плачем побежал к маме.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkçeyi dizi izleyerek öğrendim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkçeyi dizi izleyerek öğrendim.</strong><span>Я выучил турецкий, смотря сериалы.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hızlı yürüyerek otobüse yetiştim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hızlı yürüyerek otobüse yetiştim.</strong><span>Быстрым шагом я успел на автобус.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-(y)Ip</code> значит «и потом» (действия по порядку), а <code class=\"sfx\">-(y)ArAk</code> отвечает на вопрос «как?».</li><li>Действия, связанные через <code class=\"sfx\">-(y)Ip</code>, обычно выполняет один и тот же человек.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)Ip</code> = «сделав …, потом» (кырг. «-ып, анан»); <code class=\"sfx\">-(y)ArAk</code> = «каким образом?» («смеясь», «бегом»). Время и лицо задаёт последний глагол.</div>",
  "examples": [
   [
    "Sabah kalkıp duş aldım.",
    "Утром я встал и принял душ."
   ],
   [
    "Markete gidip süt alır mısın?",
    "Сходишь в магазин за молоком?"
   ],
   [
    "Oturup biraz konuşalım.",
    "Давай сядем и немного поговорим."
   ],
   [
    "Çocuk ağlayarak annesine koştu.",
    "Ребёнок с плачем побежал к маме."
   ],
   [
    "Türkçeyi dizi izleyerek öğrendim.",
    "Я выучил турецкий, смотря сериалы."
   ],
   [
    "Hızlı yürüyerek otobüse yetiştim.",
    "Быстрым шагом я успел на автобус."
   ]
  ]
 },
 {
  "id": 121,
  "guide": true,
  "section": "A2",
  "code": "A2.16",
  "level": "A2",
  "title": "Неопределённые местоимения и отрицание: herkes, kimse, hiçbir şey, bazı, kendi",
  "desc": "Чтобы сказать «все», «никто», «ничего», «некоторые», «сам».",
  "duration": "6 мин",
  "requires": 120,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать «все», «никто», «ничего», «некоторые», «сам». Это особенно важно для правильного построения отрицательных предложений.</p><h3>Формула (слова и употребление)</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>По-турецки</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>herkes</td><td>все, каждый</td><td>Herkes geldi.</td><td>Все пришли.</td></tr><tr><td>her şey</td><td>всё</td><td>Her şey hazır.</td><td>Всё готово.</td></tr><tr><td>her + сущ.</td><td>каждый</td><td>her gün</td><td>каждый день</td></tr><tr><td>hepsi / hepimiz</td><td>все (они) / мы все</td><td>Hepimiz yorgunuz.</td><td>Мы все устали.</td></tr><tr><td>kimse / hiç kimse</td><td>никто</td><td>Kimse gelmedi.</td><td>Никто не пришёл.</td></tr><tr><td>hiçbir şey</td><td>ничего</td><td>Hiçbir şey anlamadım.</td><td>Я ничего не понял.</td></tr><tr><td>hiçbir + сущ.</td><td>ни один</td><td>hiçbir zaman</td><td>никогда</td></tr><tr><td>hiç</td><td>совсем, ни разу; в вопросе — «хоть раз»</td><td>Hiç gitmedim. / Hiç gittin mi?</td><td>Я там ни разу не был. / Ты когда-нибудь там был?</td></tr><tr><td>biri / birisi</td><td>кто-то</td><td>Biri seni arıyor.</td><td>Тебя кто-то ищет.</td></tr><tr><td>bir şey</td><td>что-то</td><td>Bir şey sorabilir miyim?</td><td>Можно кое-что спросить?</td></tr><tr><td>bazı / bazıları</td><td>некоторые / некоторые из них</td><td>bazı insanlar</td><td>некоторые люди</td></tr><tr><td>birkaç</td><td>несколько</td><td>birkaç gün</td><td>несколько дней</td></tr><tr><td>kendi</td><td>сам</td><td>Kendim yaptım.</td><td>Я сделал это сам.</td></tr></tbody></table></div><p>kendi + притяжательный аффикс: kendim, kendin, kendisi, kendimiz, kendiniz, kendileri. «Самостоятельно» — kendi kendine: Türkçeyi kendi kendime öğrendim. — Я выучил турецкий самостоятельно.</p><div class=\"rule-box guide-formula\"><strong>Правило:</strong> с kimse, hiç kimse, hiçbir şey и hiç глагол всегда стоит в отрицательной форме.</div><div class=\"guide-kg\"><strong>В кыргызском:</strong> правило то же самое: говорим «эч ким келген жок» (никто не пришёл), а не «эч ким келди».</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Herkes seni bekliyor.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Herkes seni bekliyor.</strong><span>Все тебя ждут.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bugün hiçbir şey yemedim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bugün hiçbir şey yemedim.</strong><span>Сегодня я ничего не ел.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sınıfta kimse yoktu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sınıfta kimse yoktu.</strong><span>В классе никого не было.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bazı insanlar çay sevmez.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bazı insanlar çay sevmez.</strong><span>Некоторые люди не любят чай.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hiç Kapadokya&#x27;ya gittin mi?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hiç Kapadokya'ya gittin mi?</strong><span>Ты когда-нибудь был в Каппадокии?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu yemeği kendim yaptım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu yemeği kendim yaptım.</strong><span>Это блюдо я приготовил сам.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>herkes употребляется с единственным числом: Herkes geldi (а не geldiler).</li><li>После her и birkaç существительное остаётся в единственном числе: her gün, birkaç gün (а не birkaç günler).</li><li>После bazı существительное ставится во множественном числе: bazı insanlar, bazı günler.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> kimse, hiçbir şey, hiç → глагол в отрицании (как в кыргызском). herkes, her, birkaç → единственное число.</div>",
  "examples": [
   [
    "Herkes seni bekliyor.",
    "Все тебя ждут."
   ],
   [
    "Bugün hiçbir şey yemedim.",
    "Сегодня я ничего не ел."
   ],
   [
    "Sınıfta kimse yoktu.",
    "В классе никого не было."
   ],
   [
    "Bazı insanlar çay sevmez.",
    "Некоторые люди не любят чай."
   ],
   [
    "Hiç Kapadokya'ya gittin mi?",
    "Ты когда-нибудь был в Каппадокии?"
   ],
   [
    "Bu yemeği kendim yaptım.",
    "Это блюдо я приготовил сам."
   ],
   [
    "Herkes geldi.",
    "Все пришли."
   ],
   [
    "Her şey hazır.",
    "Всё готово."
   ],
   [
    "her gün",
    "каждый день"
   ],
   [
    "Hepimiz yorgunuz.",
    "Мы все устали."
   ],
   [
    "Kimse gelmedi.",
    "Никто не пришёл."
   ],
   [
    "Hiçbir şey anlamadım.",
    "Я ничего не понял."
   ],
   [
    "hiçbir zaman",
    "никогда"
   ],
   [
    "Hiç gitmedim. / Hiç gittin mi?",
    "Я там ни разу не был. / Ты когда-нибудь там был?"
   ],
   [
    "Biri seni arıyor.",
    "Тебя кто-то ищет."
   ],
   [
    "Bir şey sorabilir miyim?",
    "Можно кое-что спросить?"
   ],
   [
    "bazı insanlar",
    "некоторые люди"
   ],
   [
    "birkaç gün",
    "несколько дней"
   ],
   [
    "Kendim yaptım.",
    "Я сделал это сам."
   ]
  ]
 },
 {
  "id": 122,
  "guide": true,
  "section": "A2",
  "code": "A2.17",
  "level": "A2",
  "title": "Глаголы и падежи: случаи, отличающиеся от кыргызского",
  "desc": "Каждый глагол требует, чтобы дополнение стояло в определённом падеже.",
  "duration": "6 мин",
  "requires": 121,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Каждый глагол требует, чтобы дополнение стояло в определённом падеже. В турецком и кыргызском это обычно совпадает (Seni seviyorum — Сени сүйөм, «я тебя люблю»), но у некоторых глаголов различается. Больше всего ошибок допускают именно здесь.</p><p><strong>Совпадающие случаи:</strong> -I beklemek (кырг. -ны күтүү — ждать кого-то), -I özlemek (-ны сагынуу — скучать по кому-то), -A inanmak (-га ишенүү — верить кому-то), -DAn korkmak (-дан коркуу — бояться чего-то), -A benzemek (-га окшоо — быть похожим на кого-то), -A yardım etmek (-га жардам берүү — помогать кому-то), -A binmek (-га түшүү — садиться в транспорт: otobüse binmek — сесть в автобус), -DAn inmek (-дан түшүү — выходить из транспорта).</p><h3>Различающиеся случаи (выучите наизусть)</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>По-турецки</th><th>Пример</th><th>Перевод</th><th>В кыргызском</th><th>Разница</th></tr></thead><tbody><tr><td>-I aramak (звонить по телефону)</td><td>Seni aradım.</td><td>Я тебе позвонил.</td><td>Сага чалдым.</td><td>винительный ↔ дательный</td></tr><tr><td>-A sormak (спрашивать у кого-то)</td><td>Öğretmene sordum.</td><td>Я спросил у учителя.</td><td>Мугалимден сурадым.</td><td>дательный ↔ исходный</td></tr><tr><td>-A başlamak (начинать что-то)</td><td>Derse başladık.</td><td>Мы начали урок.</td><td>Сабакты баштадык.</td><td>дательный ↔ винительный</td></tr><tr><td>-DAn hoşlanmak (нравиться)</td><td>Bu şarkıdan hoşlanıyorum.</td><td>Мне нравится эта песня.</td><td>Бул ырды жактырам.</td><td>исходный ↔ винительный</td></tr><tr><td>-DAn nefret etmek (ненавидеть)</td><td>Yalandan nefret ederim.</td><td>Я ненавижу ложь.</td><td>Калпты жек көрөм.</td><td>исходный ↔ винительный</td></tr><tr><td>-DAn bahsetmek (рассказывать о)</td><td>Bana senden bahsetti.</td><td>Он рассказал мне о тебе.</td><td>Мага сен жөнүндө айтты.</td><td>исходный ↔ «жөнүндө»</td></tr><tr><td>-lA evlenmek (жениться, выйти замуж)</td><td>Ali, Ayşe ile evlendi.</td><td>Али женился на Айше.</td><td>Али Айшеге үйлөндү.</td><td>«с» ↔ дательный</td></tr><tr><td>-I kutlamak (поздравлять с)</td><td>Doğum gününü kutlarım.</td><td>Поздравляю с днём рождения.</td><td>Туулган күнүң менен куттуктайм.</td><td>винительный ↔ «менен»</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> большинство глаголов требуют тот же падеж, что и в кыргызском. Поэтому особое внимание уделите только глаголам из таблицы выше.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dün akşam annemi aradım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dün akşam annemi aradım.</strong><span>Вчера вечером я позвонил маме.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu konuyu kime sorabilirim?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu konuyu kime sorabilirim?</strong><span>У кого можно спросить об этом?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yeni işime pazartesi başlıyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yeni işime pazartesi başlıyorum.</strong><span>В понедельник я выхожу на новую работу.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> учите новый глагол вместе с падежом: не просто aramak, а «-I aramak»; не sormak, а «-A sormak». В словарях это тоже обозначается так: (-ı) aramak, (-e) sormak.</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> Seni aradım — я тебе позвонил; öğretmene sordum — я спросил у учителя; derse başladım — я начал урок; onunla evlendi — он женился на ней.</div>",
  "examples": [
   [
    "Dün akşam annemi aradım.",
    "Вчера вечером я позвонил маме."
   ],
   [
    "Bu konuyu kime sorabilirim?",
    "У кого можно спросить об этом?"
   ],
   [
    "Yeni işime pazartesi başlıyorum.",
    "В понедельник я выхожу на новую работу."
   ],
   [
    "Seni aradım.",
    "Я тебе позвонил."
   ],
   [
    "Öğretmene sordum.",
    "Я спросил у учителя."
   ],
   [
    "Derse başladık.",
    "Мы начали урок."
   ],
   [
    "Bu şarkıdan hoşlanıyorum.",
    "Мне нравится эта песня."
   ],
   [
    "Yalandan nefret ederim.",
    "Я ненавижу ложь."
   ],
   [
    "Bana senden bahsetti.",
    "Он рассказал мне о тебе."
   ],
   [
    "Ali, Ayşe ile evlendi.",
    "Али женился на Айше."
   ],
   [
    "Doğum gününü kutlarım.",
    "Поздравляю с днём рождения."
   ]
  ]
 },
 {
  "id": 123,
  "guide": true,
  "section": "A2",
  "code": "A2.18",
  "level": "A2",
  "title": "Союзы: ama, çünkü, bu yüzden, ya da, hem... hem, ne... ne, de / da",
  "desc": "Чтобы связывать предложения и излагать мысль последовательно.",
  "duration": "6 мин",
  "requires": 122,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы связывать предложения и излагать мысль последовательно. Речь без союзов звучит отрывисто и по-детски.</p><h3>Формула (слова и употребление)</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>По-турецки</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>ve</td><td>и</td><td>Ekmek ve süt aldım.</td><td>Я купил хлеб и молоко.</td></tr><tr><td>ama / fakat / ancak</td><td>но</td><td>Yorgunum ama mutluyum.</td><td>Я устал, но я счастлив.</td></tr><tr><td>çünkü</td><td>потому что</td><td>Gelmedim, çünkü hastaydım.</td><td>Я не пришёл, потому что болел.</td></tr><tr><td>bu yüzden / bu nedenle</td><td>поэтому</td><td>Geç kaldım, bu yüzden taksiye bindim.</td><td>Я опаздывал, поэтому взял такси.</td></tr><tr><td>ya da / veya</td><td>или</td><td>Çay ya da kahve?</td><td>Чай или кофе?</td></tr><tr><td>hem ... hem (de)</td><td>и …, и … (оба)</td><td>Hem çalışıyor hem okuyor.</td><td>Он и работает, и учится.</td></tr><tr><td>ne ... ne (de)</td><td>ни …, ни …</td><td>Ne çay ne kahve içerim.</td><td>Я не пью ни чай, ни кофе.</td></tr><tr><td>ya ... ya (da)</td><td>либо …, либо …</td><td>Ya bugün ya yarın gelir.</td><td>Он придёт либо сегодня, либо завтра.</td></tr><tr><td>de / da</td><td>тоже, и</td><td>Ben de geliyorum.</td><td>Я тоже иду.</td></tr><tr><td>önce ... sonra</td><td>сначала …, потом …</td><td>Önce yemek yedik, sonra çıktık.</td><td>Сначала мы поели, потом вышли.</td></tr><tr><td>yani</td><td>то есть</td><td>Yarın, yani cumartesi</td><td>Завтра, то есть в субботу</td></tr></tbody></table></div><div class=\"rule-box guide-rules\"><strong class=\"guide-box-title\">Правила</strong><ul><li>С ne ... ne глагол стоит в <strong>утвердительной</strong> форме: Ne çay ne kahve içerim. По-кыргызски (и по-русски) говорим с отрицанием (ичпейм — не пью), а по-турецки — içerim.</li><li>Союз de / da всегда пишется раздельно и никогда не превращается в «te / ta»: kitap da, ben de.</li><li>Разница между <code class=\"sfx\">-DA</code> (местный падеж) и de / da (союз): evde — дома (слитно); ev de — и дом тоже (раздельно).</li></ul></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> большинство союзов работают одинаково: бирок (но), анткени (потому что), ошондуктан (поэтому), же (или), да (тоже). Главное отличие — в конструкции ne ... ne.</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> ne ... ne → глагол в утвердительной форме! Союз de / da всегда раздельно: Ben de (я тоже), но evde (дома).</div>",
  "examples": [
   [
    "Ekmek ve süt aldım.",
    "Я купил хлеб и молоко."
   ],
   [
    "Yorgunum ama mutluyum.",
    "Я устал, но я счастлив."
   ],
   [
    "Gelmedim, çünkü hastaydım.",
    "Я не пришёл, потому что болел."
   ],
   [
    "Geç kaldım, bu yüzden taksiye bindim.",
    "Я опаздывал, поэтому взял такси."
   ],
   [
    "Çay ya da kahve?",
    "Чай или кофе?"
   ],
   [
    "Hem çalışıyor hem okuyor.",
    "Он и работает, и учится."
   ],
   [
    "Ne çay ne kahve içerim.",
    "Я не пью ни чай, ни кофе."
   ],
   [
    "Ya bugün ya yarın gelir.",
    "Он придёт либо сегодня, либо завтра."
   ],
   [
    "Ben de geliyorum.",
    "Я тоже иду."
   ],
   [
    "Önce yemek yedik, sonra çıktık.",
    "Сначала мы поели, потом вышли."
   ],
   [
    "Yarın, yani cumartesi",
    "Завтра, то есть в субботу"
   ]
  ]
 },
 {
  "id": 124,
  "guide": true,
  "section": "A2",
  "code": "A2.19",
  "level": "A2",
  "title": "Словообразовательные суффиксы 1: -lI, -sIz, -lIk, -CI, -CA",
  "desc": "Из одного слова вы сможете сами образовывать новые слова, поэтому ваш словарный запас будет быстро расти.",
  "duration": "5 мин",
  "requires": 123,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Из одного слова вы сможете сами образовывать новые слова, поэтому ваш словарный запас будет быстро расти.</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Слово + суффикс (по гармонии гласных)</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Суффикс</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td><code class=\"sfx\">-lI</code></td><td>с чем-то, обладающий; откуда родом</td><td>şekerli çay, tuzlu, Bişkekli, Ankaralı</td><td>чай с сахаром, солёный, житель Бишкека, житель Анкары</td></tr><tr><td><code class=\"sfx\">-sIz</code></td><td>без чего-то</td><td>şekersiz, parasız, işsiz</td><td>без сахара, без денег, безработный</td></tr><tr><td><code class=\"sfx\">-lIk</code></td><td>предмет, состояние, место</td><td>gözlük, kitaplık, çocukluk, arkadaşlık</td><td>очки, книжная полка, детство, дружба</td></tr><tr><td><code class=\"sfx\">-CI</code></td><td>профессия, склонность</td><td>kitapçı, yolcu, işçi, gazeteci</td><td>продавец книг, пассажир, рабочий, журналист</td></tr><tr><td><code class=\"sfx\">-CA</code></td><td>язык; «по-…», «по мнению»</td><td>Türkçe, Kırgızca, Rusça, bence, yavaşça</td><td>турецкий, кыргызский, русский, по-моему, потихоньку</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> эти суффиксы почти совпадают с кыргызскими: <code class=\"sfx\">-lI</code> = -луу, <code class=\"sfx\">-sIz</code> = -сыз, <code class=\"sfx\">-lIk</code> = -лык, <code class=\"sfx\">-CI</code> = -чы, <code class=\"sfx\">-CA</code> = -ча.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Şekerli mi, şekersiz mi?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Şekerli mi, şekersiz mi?</strong><span>С сахаром или без?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ben Bişkekliyim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ben Bişkekliyim.</strong><span>Я из Бишкека.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ağabeyim futbolcu, ablam gazeteci.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ağabeyim futbolcu, ablam gazeteci.</strong><span>Мой старший брат — футболист, а старшая сестра — журналистка.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bence bu film çok güzel.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bence bu film çok güzel.</strong><span>По-моему, этот фильм очень хороший.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Güneş gözlüğümü unuttum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Güneş gözlüğümü unuttum.</strong><span>Я забыл свои солнцезащитные очки.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-lI</code> и <code class=\"sfx\">-sIz</code> противоположны: tuzlu (солёный) ↔ tuzsuz (несолёный), sütlü (с молоком) ↔ sütsüz (без молока).</li><li><code class=\"sfx\">-CA</code>, кроме названий языков, означает «по мнению» и «по-…»: bence — по-моему, sence — по-твоему, yavaşça — потихоньку.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-lI</code> = «с …», <code class=\"sfx\">-sIz</code> = «без …», <code class=\"sfx\">-lIk</code> = предмет или состояние, <code class=\"sfx\">-CI</code> = профессия, <code class=\"sfx\">-CA</code> = язык, «по-…». Тем, кто знает кыргызский, эти суффиксы хорошо знакомы (-луу, -сыз, -лык, -чы, -ча).</div>",
  "examples": [
   [
    "Şekerli mi, şekersiz mi?",
    "С сахаром или без?"
   ],
   [
    "Ben Bişkekliyim.",
    "Я из Бишкека."
   ],
   [
    "Ağabeyim futbolcu, ablam gazeteci.",
    "Мой старший брат — футболист, а старшая сестра — журналистка."
   ],
   [
    "Bence bu film çok güzel.",
    "По-моему, этот фильм очень хороший."
   ],
   [
    "Güneş gözlüğümü unuttum.",
    "Я забыл свои солнцезащитные очки."
   ],
   [
    "şekerli çay, tuzlu, Bişkekli, Ankaralı",
    "чай с сахаром, солёный, житель Бишкека, житель Анкары"
   ],
   [
    "şekersiz, parasız, işsiz",
    "без сахара, без денег, безработный"
   ],
   [
    "gözlük, kitaplık, çocukluk, arkadaşlık",
    "очки, книжная полка, детство, дружба"
   ],
   [
    "kitapçı, yolcu, işçi, gazeteci",
    "продавец книг, пассажир, рабочий, журналист"
   ],
   [
    "Türkçe, Kırgızca, Rusça, bence, yavaşça",
    "турецкий, кыргызский, русский, по-моему, потихоньку"
   ]
  ]
 },
 {
  "id": 125,
  "guide": true,
  "section": "A2",
  "code": "A2.20",
  "level": "A2",
  "title": "Работа с числами: -(I)ncI, -(ş)Ar, buçuk / yarım, yüzde",
  "desc": "Чтобы называть порядок («первый»), распределение («по два»), половину и проценты: это нужно в магазине, когда говорите о времени и когда читаете…",
  "duration": "5 мин",
  "requires": 124,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы называть порядок («первый»), распределение («по два»), половину и проценты: это нужно в магазине, когда говорите о времени и когда читаете новости.</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип</th><th>Формула</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Порядковое числительное</td><td>число + <code class=\"sfx\">-(I)ncI</code></td><td>birinci, ikinci, üçüncü, dördüncü, altıncı</td><td>первый, второй, третий, четвёртый, шестой</td></tr><tr><td>Разделительное</td><td>число + <code class=\"sfx\">-(ş)Ar</code></td><td>birer, ikişer, üçer, dörder, altışar</td><td>по одному, по два, по три, по четыре, по шесть</td></tr><tr><td>Половина</td><td>число + buçuk; отдельно — yarım</td><td>iki buçuk saat, yarım ekmek</td><td>два с половиной часа, полбуханки хлеба</td></tr><tr><td>Четверть</td><td>çeyrek</td><td>çeyrek saat</td><td>четверть часа (15 минут)</td></tr><tr><td>Проценты</td><td>yüzde + число</td><td>yüzde elli (%50)</td><td>пятьдесят процентов</td></tr><tr><td>Дробь</td><td>X'te Y</td><td>üçte bir, dörtte üç</td><td>одна треть, три четверти</td></tr></tbody></table></div><p><code class=\"sfx\">-(ş)Ar</code>: после согласной <code class=\"sfx\">-Ar</code> (birer, üçer), после гласной <code class=\"sfx\">-şAr</code> (ikişer, altışar). dört → dörder (t → d).</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ынчы» и «-дан»: үчүнчү (третий), үчтөн (по три). Построение одинаковое.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sınavda birinci oldum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sınavda birinci oldum.</strong><span>На экзамене я занял первое место.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Herkese ikişer elma verdim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Herkese ikişer elma verdim.</strong><span>Я дал всем по два яблока.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Toplantı bir buçuk saat sürdü.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Toplantı bir buçuk saat sürdü.</strong><span>Собрание длилось полтора часа.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yarım kilo peynir lütfen.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yarım kilo peynir lütfen.</strong><span>Полкило сыра, пожалуйста.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Fiyatlar yüzde on arttı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Fiyatlar yüzde on arttı.</strong><span>Цены выросли на десять процентов.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Üçüncü katta oturuyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Üçüncü katta oturuyorum.</strong><span>Я живу на третьем этаже.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>buçuk ставится после числа (iki buçuk), а yarım — отдельно или перед существительным (yarım saat).</li><li>Знак процента пишется перед числом: %20 — yüzde yirmi.</li><li>Порядковое числительное цифрами пишется с точкой: 3. kat — üçüncü kat.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(I)ncI</code> = порядковое числительное (кырг. «-ынчы»), <code class=\"sfx\">-(ş)Ar</code> = «по …» (кырг. «-дан»): üçüncü — третий, üçer — по три.</div>",
  "examples": [
   [
    "Sınavda birinci oldum.",
    "На экзамене я занял первое место."
   ],
   [
    "Herkese ikişer elma verdim.",
    "Я дал всем по два яблока."
   ],
   [
    "Toplantı bir buçuk saat sürdü.",
    "Собрание длилось полтора часа."
   ],
   [
    "Yarım kilo peynir lütfen.",
    "Полкило сыра, пожалуйста."
   ],
   [
    "Fiyatlar yüzde on arttı.",
    "Цены выросли на десять процентов."
   ],
   [
    "Üçüncü katta oturuyorum.",
    "Я живу на третьем этаже."
   ],
   [
    "birinci, ikinci, üçüncü, dördüncü, altıncı",
    "первый, второй, третий, четвёртый, шестой"
   ],
   [
    "birer, ikişer, üçer, dörder, altışar",
    "по одному, по два, по три, по четыре, по шесть"
   ],
   [
    "iki buçuk saat, yarım ekmek",
    "два с половиной часа, полбуханки хлеба"
   ],
   [
    "çeyrek saat",
    "четверть часа (15 минут)"
   ],
   [
    "yüzde elli (%50)",
    "пятьдесят процентов"
   ],
   [
    "üçte bir, dörtte üç",
    "одна треть, три четверти"
   ]
  ]
 },
 {
  "id": 126,
  "guide": true,
  "section": "A2",
  "code": "A2.21",
  "level": "A2",
  "title": "Реальное условие: -(A/I)rsA, -(y)sA (Şart kipi)",
  "desc": "Чтобы выразить условие, которое действительно может осуществиться: «если …, то …».",
  "duration": "6 мин",
  "requires": 125,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выразить условие, которое действительно может осуществиться: «если …, то …».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Возможное условие в будущем: Yağmur yağarsa evde kalırız.</li><li>Условие, связанное с нынешним состоянием: Zamanın varsa gel. Yorgunsan dinlen.</li><li>Условие, связанное с текущим или уже совершённым действием: Gidiyorsan beni de al. Bitirdiysen çıkabilirsin.</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> суффикс условия <code class=\"sfx\">-sA</code> присоединяется после суффикса времени, а за ним идёт личное окончание группы 2:</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Вид условия</th><th>Формула</th><th>Пример</th></tr></thead><tbody><tr><td>Будущее (используется чаще всего)</td><td>Глагол + <code class=\"sfx\">-(A/I)r</code> + <code class=\"sfx\">-sA</code> + лицо</td><td>gel<strong>irsem</strong>, gel<strong>irsen</strong>, gel<strong>irse</strong>, gel<strong>irsek</strong>, gel<strong>irseniz</strong>, gel<strong>irlerse</strong></td></tr><tr><td>Отрицание</td><td>Глагол + <code class=\"sfx\">-mAz</code> + <code class=\"sfx\">-sA</code> + лицо</td><td>gel<strong>mezsem</strong>, gel<strong>mezsen</strong></td></tr><tr><td>Именное слово</td><td>Слово + <code class=\"sfx\">-(y)sA</code> + лицо</td><td>var<strong>sa</strong>, yok<strong>sa</strong>, yorgun<strong>san</strong>, evde<strong>yse</strong>, hasta<strong>ysan</strong></td></tr><tr><td>Настоящее время</td><td>Глагол + <code class=\"sfx\">-(I)yor</code> + <code class=\"sfx\">-sA</code> + лицо</td><td>gid<strong>iyorsan</strong></td></tr><tr><td>Прошедшее время</td><td>Глагол + <code class=\"sfx\">-DI</code> + <code class=\"sfx\">-ysA</code> + лицо</td><td>bitir<strong>diysen</strong></td></tr></tbody></table></div><p>Слово eğer может стоять в начале предложения, но это не обязательно: Eğer gelirsen... — Если придёшь...</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-са»: келсең (если придёшь), болсо (если будет), жааса (если пойдёт дождь). eğer — то же самое, что кыргызское «эгер» (если).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yarın hava güzel olursa pikniğe gidelim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yarın hava güzel olursa pikniğe gidelim.</strong><span>Если завтра будет хорошая погода, поедем на пикник.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Acıkırsan buzdolabında yemek var.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Acıkırsan buzdolabında yemek var.</strong><span>Если проголодаешься, в холодильнике есть еда.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Vaktin varsa bir kahve içelim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Vaktin varsa bir kahve içelim.</strong><span>Если у тебя есть время, давай выпьем кофе.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hastaysan bugün işe gitme.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hastaysan bugün işe gitme.</strong><span>Если ты болеешь, не ходи сегодня на работу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu kitabı okumadıysan sana vereyim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu kitabı okumadıysan sana vereyim.</strong><span>Если ты ещё не читал эту книгу, давай я тебе её дам.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Erken gelmezsen yer bulamazsın.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Erken gelmezsen yer bulamazsın.</strong><span>Если не придёшь пораньше, не найдёшь места.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Часть с условием стоит перед главной частью: Gelirsen gideriz. — Если придёшь, пойдём.</li><li>В главной части обычно используется широкое время, будущее время или повелительное наклонение: Gelirsen sevinirim / gideceğiz / bana haber ver.</li><li>Нереальное условие («если бы я был богат…», «если бы я знал…») — в теме B1.5.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(A/I)rsA</code> = «если …» (возможное условие, кырг. «-са»): gelirsen — если придёшь. С именным словом — <code class=\"sfx\">-(y)sA</code>: varsa — если есть.</div>",
  "examples": [
   [
    "Yarın hava güzel olursa pikniğe gidelim.",
    "Если завтра будет хорошая погода, поедем на пикник."
   ],
   [
    "Acıkırsan buzdolabında yemek var.",
    "Если проголодаешься, в холодильнике есть еда."
   ],
   [
    "Vaktin varsa bir kahve içelim.",
    "Если у тебя есть время, давай выпьем кофе."
   ],
   [
    "Hastaysan bugün işe gitme.",
    "Если ты болеешь, не ходи сегодня на работу."
   ],
   [
    "Bu kitabı okumadıysan sana vereyim.",
    "Если ты ещё не читал эту книгу, давай я тебе её дам."
   ],
   [
    "Erken gelmezsen yer bulamazsın.",
    "Если не придёшь пораньше, не найдёшь места."
   ]
  ]
 },
 {
  "id": 127,
  "guide": true,
  "section": "A2",
  "code": "A2 ✓",
  "level": "A2",
  "title": "A2 пройден: советы и практика",
  "desc": "Прочитать и понять грамматику — лишь половина дела.",
  "duration": "3 мин",
  "requires": 126,
  "content": "<p>Прочитать и понять грамматику — лишь половина дела. Правило нужно применять и много практиковаться, пока оно не начнёт само «выходить» в речи.</p><ol class=\"guide-steps\"><li>1. <strong>После каждой темы пишите 5 предложений.</strong> Пишите о своей жизни: о планах — с <code class=\"sfx\">-(y)AcAK</code>, о привычках — с <code class=\"sfx\">-(A/I)r</code>. Предложения о себе запоминаются лучше.</li><li>2. <strong>Ведите дневник.</strong> Каждый день 5–7 предложений: что вы сделали сегодня (<code class=\"sfx\">-DI</code>), что будете делать завтра (<code class=\"sfx\">-(y)AcAK</code>), что не смогли сделать (<code class=\"sfx\">-(y)AmA</code>).</li><li>3. <strong>Читайте вслух.</strong> Читайте адаптированные книги уровня A2 (kademeli okuma kitapları) по 10–15 минут в день. По ходу чтения отмечайте знакомые грамматические формы.</li><li>4. <strong>Слушайте.</strong> Смотрите детские мультфильмы и простые видео с турецкими субтитрами. Из каждого видео выписывайте 3–5 полезных предложений.</li><li>5. <strong>Говорите.</strong> Говорите по-турецки хотя бы 10–15 минут в день: с другом, преподавателем или партнёром по разговорной практике. Не бойтесь ошибаться: ошибки — часть обучения.</li><li>6. <strong>Используйте карточки.</strong> Запишите на карточки 13 глаголов-исключений (A2.2) и глаголы с отличающимся падежом (A2.17) и регулярно их повторяйте. Например, для этого удобно приложение Anki.</li><li>7. <strong>Ведите тетрадь ошибок.</strong> Записывайте ошибки, которые исправили преподаватель или друг, в отдельную тетрадь и раз в неделю просматривайте их. Повторяющаяся ошибка — первая тема для работы.</li><li>8. <strong>Делайте упражнения из учебников.</strong> Упражнения уровня A2 из таких учебников, как «Yedi İklim Türkçe» (Yunus Emre Enstitüsü) или «İstanbul Yabancılar İçin Türkçe», закрепляют темы этого раздела.</li><li>9. <strong>С умом опирайтесь на кыргызский.</strong> Если думать по-кыргызски и переводить на турецкий, часто получается правильно. Но будьте осторожны там, где языки расходятся (A2.8, A2.17, A2.18).</li></ol><p><strong>Проверьте себя.</strong> Если можете отметить все пункты ниже, можно переходить к B1. Если один-два пункта не отмечены, вернитесь к этим темам и попрактикуйтесь ещё неделю.</p><ul class=\"guide-checklist\"><li><label><input type=\"checkbox\" data-guide-check=\"g127-1\"><span>Могу рассказать о планах на завтра и на следующую неделю (<code class=\"sfx\">-(y)AcAK</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g127-2\"><span>Могу рассказать о своих привычках и вежливо что-то предложить (<code class=\"sfx\">-(A/I)r</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g127-3\"><span>Могу пересказать услышанную новость с помощью <code class=\"sfx\">-mIş</code>.</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g127-4\"><span>Могу сказать «могу / не могу» и «нужно» (<code class=\"sfx\">-(y)Abil</code>, <code class=\"sfx\">-mAlI</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g127-5\"><span>Могу сравнить два предмета (daha, en, kadar).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g127-6\"><span>Могу связать два действия во времени (<code class=\"sfx\">-DIktAn sonra</code>, <code class=\"sfx\">-(y)IncA</code>, <code class=\"sfx\">-(y)ken</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g127-7\"><span>Могу выразить реальное условие «если …» (<code class=\"sfx\">-(A/I)rsA</code>).</span></label></li></ul>",
  "examples": []
 },
 {
  "id": 128,
  "guide": true,
  "section": "B1",
  "code": "B1.1",
  "level": "B1",
  "title": "Прошлая привычка: -(A/I)rdI («раньше, бывало, …»)",
  "desc": "Чтобы рассказать о привычках, которые раньше постоянно повторялись, а теперь их нет: «в детстве я много играл».",
  "duration": "5 мин",
  "requires": null,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы рассказать о привычках, которые раньше постоянно повторялись, а теперь их нет: «в детстве я много играл».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Прошлая привычка: Eskiden her yaz köye giderdik.</li><li>Результат нереального условия: Param olsa yardım ederdim. (B1.5)</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-(A/I)r</code> + <code class=\"sfx\">-DI</code> + личное окончание (группа 2). Образуется так же, как широкое время (A2.2).</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Лицо</th><th>Утверждение</th><th>Отрицание</th></tr></thead><tbody><tr><td>ben</td><td>gid<strong>erdim</strong></td><td>git<strong>mezdim</strong></td></tr><tr><td>sen</td><td>gid<strong>erdin</strong></td><td>git<strong>mezdin</strong></td></tr><tr><td>o</td><td>gid<strong>erdi</strong></td><td>git<strong>mezdi</strong></td></tr><tr><td>biz</td><td>gid<strong>erdik</strong></td><td>git<strong>mezdik</strong></td></tr><tr><td>siz</td><td>gid<strong>erdiniz</strong></td><td>git<strong>mezdiniz</strong></td></tr><tr><td>onlar</td><td>gid<strong>erlerdi</strong></td><td>git<strong>mezlerdi</strong></td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-чу»: барчумун (я, бывало, ходил), барчусуң, барчу; отрицание — «барчу эмесмин» (я обычно не ходил).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Çocukken çok çizgi film izlerdim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Çocukken çok çizgi film izlerdim.</strong><span>В детстве я часто смотрел мультфильмы.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dedem bize her akşam masal anlatırdı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dedem bize her akşam masal anlatırdı.</strong><span>Дедушка каждый вечер рассказывал нам сказки.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Eskiden kahvaltı yapmazdım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Eskiden kahvaltı yapmazdım.</strong><span>Раньше я не завтракал.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Okulda en çok matematiği severdim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Okulda en çok matematiği severdim.</strong><span>В школе я больше всего любил математику.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Eskiden burada güzel bir park vardı, her gün oraya giderdik.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Eskiden burada güzel bir park vardı, her gün oraya giderdik.</strong><span>Раньше здесь был красивый парк, мы ходили туда каждый день.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-(I)yordu</code> (A2.5) — действие, которое длилось в определённый момент в прошлом; <code class=\"sfx\">-(A/I)rdI</code> — повторяющаяся привычка в прошлом: Her yaz denize giderdik — каждое лето мы ездили на море.</li><li>Эта же форма в B1.5 означает «я бы …»: Bilseydim söylerdim — если бы я знал, я бы сказал.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(A/I)rdI</code> = «бывало, …» (кырг. «-чу»): giderdim — я, бывало, ходил; gitmezdim — я обычно не ходил.</div>",
  "examples": [
   [
    "Çocukken çok çizgi film izlerdim.",
    "В детстве я часто смотрел мультфильмы."
   ],
   [
    "Dedem bize her akşam masal anlatırdı.",
    "Дедушка каждый вечер рассказывал нам сказки."
   ],
   [
    "Eskiden kahvaltı yapmazdım.",
    "Раньше я не завтракал."
   ],
   [
    "Okulda en çok matematiği severdim.",
    "В школе я больше всего любил математику."
   ],
   [
    "Eskiden burada güzel bir park vardı, her gün oraya giderdik.",
    "Раньше здесь был красивый парк, мы ходили туда каждый день."
   ]
  ]
 },
 {
  "id": 129,
  "guide": true,
  "section": "B1",
  "code": "B1.2",
  "level": "B1",
  "title": "Давнопрошедшее время: -mIştI («к тому времени уже …»)",
  "desc": "Чтобы сказать о действии, которое завершилось ещё до другого события в прошлом: «Когда я добрался, поезд уже ушёл».",
  "duration": "5 мин",
  "requires": 128,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать о действии, которое завершилось <strong>ещё до</strong> другого события в прошлом: «Когда я добрался, поезд уже ушёл».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Более раннее из двух прошлых событий: İstasyona varınca tren çoktan gitmişti.</li><li>Прошлый опыт: Daha önce hiç Türk kahvesi içmemiştim.</li><li>Напоминание о сказанном раньше: Sana söylemiştim!</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-mIş</code> + <code class=\"sfx\">-tI</code> + личное окончание (группа 2)</div><ul class=\"guide-list\"><li>gel<strong>miştim</strong>, gel<strong>miştin</strong>, gel<strong>mişti</strong>, gel<strong>miştik</strong>, gel<strong>miştiniz</strong>, gel<strong>mişlerdi</strong></li><li>Отрицание: gel<strong>memiştim</strong>. Вопрос: Gelmiş miydin?</li><li>Так как <code class=\"sfx\">ş</code> — глухая согласная, после неё всегда идёт <code class=\"sfx\">-tI</code>.</li></ul><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ган элем», в разговорной речи «-гам»: келген элем (я уже приходил), айткам (я же говорил).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"İstasyona varınca tren çoktan gitmişti.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">İstasyona varınca tren çoktan gitmişti.</strong><span>Когда я добрался до вокзала, поезд давно ушёл.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu filmi daha önce izlemiştim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu filmi daha önce izlemiştim.</strong><span>Я уже смотрел этот фильм раньше.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sana bunu dün söylemiştim, unuttun mu?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sana bunu dün söylemiştim, unuttun mu?</strong><span>Я же говорил тебе это вчера, забыл?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"O gün kahvaltı yapmamıştım, çok acıkmıştım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">O gün kahvaltı yapmamıştım, çok acıkmıştım.</strong><span>В тот день я не позавтракал и сильно проголодался.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkiye&#x27;ye gelmeden önce biraz Türkçe öğrenmiştim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkiye'ye gelmeden önce biraz Türkçe öğrenmiştim.</strong><span>До приезда в Турцию я немного выучил турецкий.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-DI</code> просто сообщает о событии: Film başladı — фильм начался. <code class=\"sfx\">-mIştI</code> показывает, что событие произошло раньше другого: Film başlamıştı — (когда я пришёл) фильм уже начался.</li><li>В разговорной речи Söylemiştim! обычно звучит как упрёк: «Я же тебе говорил!»</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mIştI</code> = «уже (к тому времени)» (кырг. «-ган элем»): действие, завершённое раньше другого события в прошлом.</div>",
  "examples": [
   [
    "İstasyona varınca tren çoktan gitmişti.",
    "Когда я добрался до вокзала, поезд давно ушёл."
   ],
   [
    "Bu filmi daha önce izlemiştim.",
    "Я уже смотрел этот фильм раньше."
   ],
   [
    "Sana bunu dün söylemiştim, unuttun mu?",
    "Я же говорил тебе это вчера, забыл?"
   ],
   [
    "O gün kahvaltı yapmamıştım, çok acıkmıştım.",
    "В тот день я не позавтракал и сильно проголодался."
   ],
   [
    "Türkiye'ye gelmeden önce biraz Türkçe öğrenmiştim.",
    "До приезда в Турцию я немного выучил турецкий."
   ]
  ]
 },
 {
  "id": 130,
  "guide": true,
  "section": "B1",
  "code": "B1.3",
  "level": "B1",
  "title": "Несостоявшийся план: -(y)AcAktI («я собирался …»)",
  "desc": "Чтобы рассказать о том, что было запланировано в прошлом, но не случилось: «я собирался позвонить, но забыл».",
  "duration": "5 мин",
  "requires": 129,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы рассказать о том, что было запланировано в прошлом, но не случилось: «я собирался позвонить, но забыл».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Несостоявшийся план: Seni arayacaktım ama unuttum.</li><li>План в прошлом: O gün erken çıkacaktık.</li><li>Результат нереального условия: Bilseydim söyleyecektim. (B1.5)</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-(y)AcAk</code> + <code class=\"sfx\">-tI</code> + личное окончание (группа 2)</div><ul class=\"guide-list\"><li>gid<strong>ecektim</strong>, gid<strong>ecektin</strong>, gid<strong>ecekti</strong>, gid<strong>ecektik</strong>, gid<strong>ecektiniz</strong>, gid<strong>eceklerdi</strong></li><li>Отрицание: git<strong>meyecektim</strong>.</li><li>Так как <code class=\"sfx\">k</code> — глухая согласная, после неё идёт <code class=\"sfx\">-tI</code>.</li></ul><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-мак элем», «-айын деп жаткам»: бармак элем (я собирался пойти), айтайын деп жаткам (я как раз хотел сказать).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu hafta sonu denize gidecektik ama hava bozdu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu hafta sonu denize gidecektik ama hava bozdu.</strong><span>В эти выходные мы собирались на море, но погода испортилась.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Tam sana yazacaktım, mesajın geldi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Tam sana yazacaktım, mesajın geldi.</strong><span>Я как раз собирался тебе написать, и тут пришло твоё сообщение.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ne diyecektin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ne diyecektin?</strong><span>Что ты хотел сказать?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Toplantı saat üçte başlayacaktı ama ertelendi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Toplantı saat üçte başlayacaktı ama ertelendi.</strong><span>Собрание должно было начаться в три, но его перенесли.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> <code class=\"sfx\">-(y)AcAktI</code> часто употребляется с ama (но), потому что план не осуществился.</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)AcAktI</code> = «собирался …» (кырг. «-мак элем»): запланированное, но несостоявшееся действие.</div>",
  "examples": [
   [
    "Bu hafta sonu denize gidecektik ama hava bozdu.",
    "В эти выходные мы собирались на море, но погода испортилась."
   ],
   [
    "Tam sana yazacaktım, mesajın geldi.",
    "Я как раз собирался тебе написать, и тут пришло твоё сообщение."
   ],
   [
    "Ne diyecektin?",
    "Что ты хотел сказать?"
   ],
   [
    "Toplantı saat üçte başlayacaktı ama ertelendi.",
    "Собрание должно было начаться в три, но его перенесли."
   ]
  ]
 },
 {
  "id": 131,
  "guide": true,
  "section": "B1",
  "code": "B1.4",
  "level": "B1",
  "title": "Пересказ услышанного: -(I)yormuş, -(y)AcAkmış, -(A/I)rmış",
  "desc": "Чтобы передать услышанную от кого-то информацию — о настоящем, будущем или о привычке.",
  "duration": "5 мин",
  "requires": 130,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы передать услышанную от кого-то информацию — о настоящем, будущем или о привычке. В A2 <code class=\"sfx\">-mIş</code> относился только к прошедшему событию, теперь добавляем его к другим временам.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Услышанное о настоящем: Ali şimdi İstanbul'da çalışıyormuş.</li><li>О будущем: Yarın kar yağacakmış.</li><li>О привычке: O hiç et yemezmiş.</li><li>Удивление тому, что вы только что узнали: Sen Türkçe biliyormuşsun!</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Суффикс времени + <code class=\"sfx\">-mIş</code> + личное окончание (группа 1)</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Обычная форма</th><th>Пересказ</th><th>Значение</th><th>В кыргызском</th></tr></thead><tbody><tr><td>geliyor</td><td>geliyor<strong>muş</strong></td><td>говорят / оказывается, идёт</td><td>келе жатыптыр, келе жатат экен</td></tr><tr><td>gelecek</td><td>gelecek<strong>miş</strong></td><td>говорят, придёт</td><td>келет экен</td></tr><tr><td>gelir / gelmez</td><td>gelir<strong>miş</strong> / gelmez<strong>miş</strong></td><td>говорят, (обычно) приходит / не приходит</td><td>келет экен / келбейт экен (адат)</td></tr><tr><td>geldi</td><td>gel<strong>miş</strong> (A2.3)</td><td>оказывается, пришёл</td><td>келиптир</td></tr><tr><td>evde</td><td>evde<strong>ymiş</strong> (A2.3)</td><td>оказывается, дома</td><td>үйдө экен</td></tr></tbody></table></div><p>С личными окончаниями: geliyor<strong>muşum</strong>, geliyor<strong>muşsun</strong>, gelecek<strong>mişiz</strong>.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «экен», «имиш», «-ыптыр»: иштеп жатыптыр (оказывается, работает), келет экен (оказывается, придёт), келет имиш (говорят, придёт).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Duydun mu? Murat evleniyormuş!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Duydun mu? Murat evleniyormuş!</strong><span>Слышал? Мурат, говорят, женится!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hava durumuna göre yarın çok sıcak olacakmış.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hava durumuna göre yarın çok sıcak olacakmış.</strong><span>По прогнозу погоды завтра будет очень жарко.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Komşumuz her gün sabah beşte kalkarmış.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Komşumuz her gün sabah beşte kalkarmış.</strong><span>Наш сосед, оказывается, каждый день встаёт в пять утра.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Aa, sen de bu okulda okuyormuşsun!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Aa, sen de bu okulda okuyormuşsun!</strong><span>О, так ты тоже учишься в этой школе!</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Один <code class=\"sfx\">-mIş</code> — прошедшее событие; <code class=\"sfx\">-(I)yormuş</code> — услышанное о текущем действии; <code class=\"sfx\">-(y)AcAkmış</code> — услышанное о будущем действии.</li><li>Если вы сами видели и точно знаете, <code class=\"sfx\">-mIş</code> не используйте.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> любое время + <code class=\"sfx\">-mIş</code> = «говорят, оказывается» (кырг. «экен, имиш»): услышанная или только что узнанная информация.</div>",
  "examples": [
   [
    "Duydun mu? Murat evleniyormuş!",
    "Слышал? Мурат, говорят, женится!"
   ],
   [
    "Hava durumuna göre yarın çok sıcak olacakmış.",
    "По прогнозу погоды завтра будет очень жарко."
   ],
   [
    "Komşumuz her gün sabah beşte kalkarmış.",
    "Наш сосед, оказывается, каждый день встаёт в пять утра."
   ],
   [
    "Aa, sen de bu okulda okuyormuşsun!",
    "О, так ты тоже учишься в этой школе!"
   ]
  ]
 },
 {
  "id": 132,
  "guide": true,
  "section": "B1",
  "code": "B1.5",
  "level": "B1",
  "title": "Нереальное условие и пожелание: -sA, -sAydI, keşke (Dilek-şart kipi)",
  "desc": "Чтобы представить то, чего нет в действительности («если бы я был богат…»), пожалеть о прошлом («если бы я знал…») и выразить пожелание («вот бы…»).",
  "duration": "6 мин",
  "requires": 131,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы представить то, чего нет в действительности («если бы я был богат…»), пожалеть о прошлом («если бы я знал…») и выразить пожелание («вот бы…»).</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Воображаемое, противоречащее нынешней реальности: Param olsa araba alırdım. (Денег нет.)</li><li>Сожаление о прошлом: Erken kalksaydım otobüsü kaçırmazdım. (Я не встал рано.)</li><li>Пожелание: Keşke burada olsan. Keşke gelseydin.</li><li>Мягкое предложение: Biraz dinlensen? — Может, немного отдохнёшь?</li></ul><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип</th><th>Часть с условием</th><th>Главная часть</th><th>Пример</th></tr></thead><tbody><tr><td>Настоящее, будущее (воображаемое)</td><td>Глагол + <code class=\"sfx\">-sA</code> + лицо</td><td><code class=\"sfx\">-(A/I)rdI</code></td><td>Zamanım olsa gelirdim.</td></tr><tr><td>Прошлое (сожаление)</td><td>Глагол + <code class=\"sfx\">-sAydI</code> + лицо</td><td><code class=\"sfx\">-(A/I)rdI</code> или <code class=\"sfx\">-(y)AcAktI</code></td><td>Bilseydim söylerdim / söyleyecektim.</td></tr><tr><td>Пожелание</td><td>keşke + Глагол + <code class=\"sfx\">-sA</code> / <code class=\"sfx\">-sAydI</code> + лицо</td><td>—</td><td>Keşke gelsen. Keşke gelseydin.</td></tr></tbody></table></div><p>Личные окончания: gel<strong>sem</strong>, gel<strong>sen</strong>, gel<strong>se</strong>, gel<strong>sek</strong>, gel<strong>seniz</strong>, gel<strong>seler</strong>; gel<strong>seydim</strong>, gel<strong>seydin</strong>, gel<strong>seydi</strong>, gel<strong>seydik</strong>, gel<strong>seydiniz</strong>, gel<strong>selerdi</strong>. Отрицание: gel<strong>mesem</strong>, gel<strong>meseydim</strong>. С именным словом: zengin olsam, senin yerinde olsam.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-са ..., -мак элем», «-ганда ..., -т элем», «кана эми ...-са»: Акчам болсо, машина алмакмын (если бы были деньги, я бы купил машину). Эрте турганымда, кечикпейт элем (если бы я встал рано, я бы не опоздал).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkçem daha iyi olsa bu işe başvururdum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkçem daha iyi olsa bu işe başvururdum.</strong><span>Если бы мой турецкий был лучше, я бы подал заявку на эту работу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ben senin yerinde olsam bu fırsatı kaçırmazdım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ben senin yerinde olsam bu fırsatı kaçırmazdım.</strong><span>На твоём месте я бы не упустил эту возможность.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Keşke kardeşim de burada olsa.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Keşke kardeşim de burada olsa.</strong><span>Вот бы мой брат тоже был здесь.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Daha erken çıksaydık trafiğe takılmazdık.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Daha erken çıksaydık trafiğe takılmazdık.</strong><span>Если бы мы выехали пораньше, не попали бы в пробку.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bana önceden söyleseydin yardım ederdim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bana önceden söyleseydin yardım ederdim.</strong><span>Если бы ты сказал мне заранее, я бы помог.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Keşke o gün o sözü söylemeseydim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Keşke o gün o sözü söylemeseydim.</strong><span>Лучше бы я не говорил тогда этих слов.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-(A/I)rsA</code> (A2.21) — реальное, возможное условие: Yağmur yağarsa evde kalırız — если пойдёт дождь, останемся дома. <code class=\"sfx\">-sA</code> + <code class=\"sfx\">-(A/I)rdI</code> — воображаемое или маловероятное условие: Yağmur yağsa evde kalırdık — если бы шёл дождь, мы бы остались дома (но дождя нет).</li><li>Для сожаления о прошлом используется <code class=\"sfx\">-sAydI</code>: Keşke gelseydin — жаль, что ты не пришёл (букв. «вот бы ты пришёл»).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-sA</code> + <code class=\"sfx\">-(A/I)rdI</code> = «если бы …, то бы …» (воображаемое); <code class=\"sfx\">-sAydI</code> = сожаление о прошлом; keşke = «вот бы, жаль что».</div>",
  "examples": [
   [
    "Türkçem daha iyi olsa bu işe başvururdum.",
    "Если бы мой турецкий был лучше, я бы подал заявку на эту работу."
   ],
   [
    "Ben senin yerinde olsam bu fırsatı kaçırmazdım.",
    "На твоём месте я бы не упустил эту возможность."
   ],
   [
    "Keşke kardeşim de burada olsa.",
    "Вот бы мой брат тоже был здесь."
   ],
   [
    "Daha erken çıksaydık trafiğe takılmazdık.",
    "Если бы мы выехали пораньше, не попали бы в пробку."
   ],
   [
    "Bana önceden söyleseydin yardım ederdim.",
    "Если бы ты сказал мне заранее, я бы помог."
   ],
   [
    "Keşke o gün o sözü söylemeseydim.",
    "Лучше бы я не говорил тогда этих слов."
   ]
  ]
 },
 {
  "id": 133,
  "guide": true,
  "section": "B1",
  "code": "B1.6",
  "level": "B1",
  "title": "Несмотря на: -mAsInA rağmen, -sA da / -sA bile",
  "desc": "Чтобы выразить результат, противоречащий ожиданиям: «несмотря на то что …», «даже если …».",
  "duration": "5 мин",
  "requires": 132,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выразить результат, противоречащий ожиданиям: «несмотря на то что …», «даже если …».</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>Факт есть, но результат неожиданный: Yağmur yağmasına rağmen maç oynandı.</li><li>Даже при этом условии результат не меняется: Pahalı olsa da alacağım.</li><li>Усиление: Bana inanmasan bile bu doğru.</li></ul><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Конструкция</th><th>Формула</th><th>Пример</th></tr></thead><tbody><tr><td>С существительным</td><td>Существительное + <code class=\"sfx\">-(y)A rağmen</code></td><td>yorgunluğa rağmen, her şeye rağmen</td></tr><tr><td>С глаголом (факт)</td><td>Глагол + <code class=\"sfx\">-mA</code> + притяжательный аффикс + <code class=\"sfx\">-(n)A rağmen</code></td><td>gel<strong>meme</strong>, gel<strong>mene</strong>, gel<strong>mesine</strong>, gel<strong>memize</strong>, gel<strong>menize</strong>, gel<strong>melerine</strong> rağmen</td></tr><tr><td>С условием</td><td>Глагол + <code class=\"sfx\">-sA</code> + лицо + da / bile</td><td>gel<strong>sen de</strong>, gel<strong>se bile</strong></td></tr><tr><td>«Как бы ни …»</td><td>ne kadar + Глагол + <code class=\"sfx\">-sA</code> + лицо + da</td><td>Ne kadar çalışsam da... (B2.5)</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ганына карабастан», «-са да», «-са дагы»: келгенине карабастан (несмотря на то что пришёл), кымбат болсо да (хоть и дорого).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Çok çalışmasına rağmen sınavı geçemedi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Çok çalışmasına rağmen sınavı geçemedi.</strong><span>Несмотря на то что он много занимался, он не сдал экзамен.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hasta olmama rağmen işe gittim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hasta olmama rağmen işe gittim.</strong><span>Хотя я болел, я пошёл на работу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Pahalı olsa da bu telefonu alacağım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Pahalı olsa da bu telefonu alacağım.</strong><span>Хоть он и дорогой, я куплю этот телефон.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bana inanmasan bile bu doğru.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bana inanmasan bile bu doğru.</strong><span>Даже если ты мне не веришь, это правда.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Her şeye rağmen umudumu kaybetmedim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Her şeye rağmen umudumu kaybetmedim.</strong><span>Несмотря ни на что, я не потерял надежду.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Слово перед rağmen всегда стоит в дательном падеже: yağmura rağmen, gelmesine rağmen.</li><li><code class=\"sfx\">-mAsInA rağmen</code> — факт, который произошёл или происходит; <code class=\"sfx\">-sA da</code> — условие (возможное или воображаемое).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mAsInA rağmen</code> = «несмотря на то что»; <code class=\"sfx\">-sA da</code> / <code class=\"sfx\">-sA bile</code> = «даже если, хоть и».</div>",
  "examples": [
   [
    "Çok çalışmasına rağmen sınavı geçemedi.",
    "Несмотря на то что он много занимался, он не сдал экзамен."
   ],
   [
    "Hasta olmama rağmen işe gittim.",
    "Хотя я болел, я пошёл на работу."
   ],
   [
    "Pahalı olsa da bu telefonu alacağım.",
    "Хоть он и дорогой, я куплю этот телефон."
   ],
   [
    "Bana inanmasan bile bu doğru.",
    "Даже если ты мне не веришь, это правда."
   ],
   [
    "Her şeye rağmen umudumu kaybetmedim.",
    "Несмотря ни на что, я не потерял надежду."
   ]
  ]
 },
 {
  "id": 134,
  "guide": true,
  "section": "B1",
  "code": "B1.7",
  "level": "B1",
  "title": "Причастие 1: -(y)An («человек, который …», «то, что …»)",
  "desc": "Чтобы строить сочетания вроде «ребёнок, читающий книгу», «пришедший человек», «человек, который сейчас работает».",
  "duration": "5 мин",
  "requires": 133,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы строить сочетания вроде «ребёнок, читающий книгу», «пришедший человек», «человек, который сейчас работает». В турецком нет отдельного слова «который» (who / which): вместо него используется причастие.</p><p><strong>Когда используем?</strong> Когда определяемое слово <strong>само выполняет</strong> действие: Kapıyı açan çocuk — ребёнок, который открыл дверь (дверь открыл ребёнок).</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-(y)An</code> + существительное</div><ul class=\"guide-list\"><li>gel<strong>en</strong> adam — пришедший (приходящий) человек</li><li>oku<strong>yan</strong> öğrenci — ученик, который читает (читал)</li><li>Отрицание: gel<strong>meyen</strong>, oku<strong>mayan</strong></li><li>Существительное может опускаться: gel<strong>enler</strong> — пришедшие, bil<strong>en</strong> — тот, кто знает</li><li><code class=\"sfx\">-(y)An</code> само по себе не указывает время: оно понятно из предложения. Поэтому это может быть и «который сделал», и «который делает».</li></ul><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ган», «-ып жаткан», «-уучу»: келген адам (пришедший человек), окуп жаткан студент (студент, который сейчас учится), билген киши (знающий человек).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkçe bilen birini arıyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkçe bilen birini arıyorum.</strong><span>Я ищу кого-нибудь, кто знает турецкий.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Pencerenin yanında oturan kadın benim öğretmenim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Pencerenin yanında oturan kadın benim öğretmenim.</strong><span>Женщина, которая сидит у окна, — моя учительница.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Derse gelmeyen öğrenciler kimler?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Derse gelmeyen öğrenciler kimler?</strong><span>Кто те ученики, которые не пришли на урок?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sigara içenler dışarıda bekleyebilir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sigara içenler dışarıda bekleyebilir.</strong><span>Курящие могут подождать на улице.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu kitabı okuyan herkes çok beğeniyor.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu kitabı okuyan herkes çok beğeniyor.</strong><span>Всем, кто читает эту книгу, она очень нравится.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-(y)An</code> используется, только когда определяемое слово само выполняет действие. Если действие выполняет кто-то другой («книга, которую я читал»), нужна следующая тема (B1.8).</li><li><code class=\"sfx\">-(y)An</code> не принимает личных окончаний: «Ben okuyan kitap» — неправильно.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)An</code> = «который (сам) делает / сделал»: определяемое слово само выполняет действие. Kapıyı açan çocuk — ребёнок, который открыл дверь.</div>",
  "examples": [
   [
    "Türkçe bilen birini arıyorum.",
    "Я ищу кого-нибудь, кто знает турецкий."
   ],
   [
    "Pencerenin yanında oturan kadın benim öğretmenim.",
    "Женщина, которая сидит у окна, — моя учительница."
   ],
   [
    "Derse gelmeyen öğrenciler kimler?",
    "Кто те ученики, которые не пришли на урок?"
   ],
   [
    "Sigara içenler dışarıda bekleyebilir.",
    "Курящие могут подождать на улице."
   ],
   [
    "Bu kitabı okuyan herkes çok beğeniyor.",
    "Всем, кто читает эту книгу, она очень нравится."
   ]
  ]
 },
 {
  "id": 135,
  "guide": true,
  "section": "B1",
  "code": "B1.8",
  "level": "B1",
  "title": "Причастие 2: -DIK и -(y)AcAK + притяжательный аффикс («книга, которую я читал»)",
  "desc": "Чтобы сказать «книга, которую я читал», «дом, в котором мы живём», «место, куда ты поедешь».",
  "duration": "7 мин",
  "requires": 134,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать «книга, которую я читал», «дом, в котором мы живём», «место, куда ты поедешь». Это одно из самых важных правил турецкого языка и при этом правило, в котором кыргызоязычные путаются чаще всего.</p><p><strong>Когда используем?</strong> Когда определяемое слово само не выполняет действие, то есть является дополнением, местом или временем. Кто выполняет действие, показывает притяжательный аффикс.</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> (Исполнитель в родительном падеже) + Глагол + <code class=\"sfx\">-DIK</code> / <code class=\"sfx\">-(y)AcAK</code> + притяжательный аффикс + существительное</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Лицо</th><th>Прошедшее / настоящее (<code class=\"sfx\">-DIK</code>)</th><th>Будущее (<code class=\"sfx\">-(y)AcAK</code>)</th></tr></thead><tbody><tr><td>(benim)</td><td>oku<strong>duğum</strong> kitap — книга, которую я читал</td><td>oku<strong>yacağım</strong> kitap — книга, которую я буду читать</td></tr><tr><td>(senin)</td><td>oku<strong>duğun</strong> kitap — книга, которую ты читал</td><td>oku<strong>yacağın</strong> kitap</td></tr><tr><td>(onun)</td><td>oku<strong>duğu</strong> kitap — книга, которую он читал</td><td>oku<strong>yacağı</strong> kitap</td></tr><tr><td>(bizim)</td><td>oku<strong>duğumuz</strong> kitap — книга, которую мы читали</td><td>oku<strong>yacağımız</strong> kitap</td></tr><tr><td>(sizin)</td><td>oku<strong>duğunuz</strong> kitap — книга, которую вы читали</td><td>oku<strong>yacağınız</strong> kitap</td></tr><tr><td>(onların)</td><td>oku<strong>dukları</strong> kitap — книга, которую они читали</td><td>oku<strong>yacakları</strong> kitap</td></tr></tbody></table></div><p>Отрицание: oku<strong>madığım</strong> kitap — книга, которую я не читал. Местоимение (benim, senin) обычно опускается, потому что исполнителя уже показывает притяжательный аффикс. С существительным: Ali'nin okuduğu kitap — книга, которую читал Али. Перед гласной k → ğ: -DIK + -Im → -DIğIm.</p><h3>Разница между <code class=\"sfx\">-(y)An</code> и <code class=\"sfx\">-DIK</code> — самое важное правило</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th></th><th><code class=\"sfx\">-(y)An</code> (B1.7)</th><th><code class=\"sfx\">-DIK</code> (эта тема)</th></tr></thead><tbody><tr><td>Кем является определяемое слово?</td><td>исполнителем действия</td><td>дополнением, местом, временем и т. д.</td></tr><tr><td>Пример 1</td><td>Kitabı okuyan öğrenci — ученик, который читает книгу</td><td>Öğrencinin okuduğu kitap — книга, которую читает ученик</td></tr><tr><td>Пример 2</td><td>Burada çalışan adam — человек, который здесь работает</td><td>Adamın çalıştığı yer — место, где работает этот человек</td></tr></tbody></table></div><p>Проверочный вопрос: определяемое слово само выполняет действие? Да → <code class=\"sfx\">-(y)An</code>. Нет, его выполняет кто-то другой → <code class=\"sfx\">-DIK</code> + притяжательный аффикс.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> в обоих случаях используется «-ган»: «китепти окуган окуучу» (ученик, читающий книгу) и «окуучу окуган китеп» (книга, которую читает ученик). Поэтому в турецком каждый раз задавайте себе проверочный вопрос и выбирайте форму.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dün izlediğim film çok güzeldi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dün izlediğim film çok güzeldi.</strong><span>Фильм, который я посмотрел вчера, был очень хорошим.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yaşadığımız şehir çok kalabalık.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yaşadığımız şehir çok kalabalık.</strong><span>Город, в котором мы живём, очень многолюдный.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Annemin yaptığı yemekleri özledim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Annemin yaptığı yemekleri özledim.</strong><span>Я соскучился по блюдам, которые готовит мама.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Tanımadığım biri beni aradı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Tanımadığım biri beni aradı.</strong><span>Мне позвонил незнакомый человек.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Gideceğimiz yer uzak mı?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Gideceğimiz yer uzak mı?</strong><span>Место, куда мы поедем, далеко?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Doğduğum köyü çok seviyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Doğduğum köyü çok seviyorum.</strong><span>Я очень люблю село, в котором родился.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>«Benim okuyan kitap» — неправильно → Benim okuduğum kitap.</li><li><code class=\"sfx\">-DIK</code> выражает и настоящее время: Şu an okuduğum kitap — книга, которую я сейчас читаю.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> определяемое слово само выполняет действие → <code class=\"sfx\">-(y)An</code> (okuyan öğrenci). Не выполняет → <code class=\"sfx\">-DIK</code> / <code class=\"sfx\">-(y)AcAK</code> + притяжательный аффикс (okuduğum kitap, okuyacağım kitap).</div>",
  "examples": [
   [
    "Dün izlediğim film çok güzeldi.",
    "Фильм, который я посмотрел вчера, был очень хорошим."
   ],
   [
    "Yaşadığımız şehir çok kalabalık.",
    "Город, в котором мы живём, очень многолюдный."
   ],
   [
    "Annemin yaptığı yemekleri özledim.",
    "Я соскучился по блюдам, которые готовит мама."
   ],
   [
    "Tanımadığım biri beni aradı.",
    "Мне позвонил незнакомый человек."
   ],
   [
    "Gideceğimiz yer uzak mı?",
    "Место, куда мы поедем, далеко?"
   ],
   [
    "Doğduğum köyü çok seviyorum.",
    "Я очень люблю село, в котором родился."
   ]
  ]
 },
 {
  "id": 136,
  "guide": true,
  "section": "B1",
  "code": "B1.9",
  "level": "B1",
  "title": "Превращение предложения в существительное: -DIğI, -(y)AcAğI, -mAsI",
  "desc": "Чтобы сказать «я знаю, что он пришёл», «я слышал, что ты заболел», «я хочу, чтобы ты пришёл».",
  "duration": "6 мин",
  "requires": 135,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать «я знаю, что он пришёл», «я слышал, что ты заболел», «я хочу, чтобы ты пришёл». В турецком значение «что / чтобы» (англ. that) передают именно эти формы.</p><h3>Когда используем?</h3><ul class=\"guide-list\"><li>О факте (знать, слышать, видеть, забыть, сказать): <code class=\"sfx\">-DIğI</code> / <code class=\"sfx\">-(y)AcAğI</code> — Geldiğini biliyorum.</li><li>Желание, требование, просьба, чувство: <code class=\"sfx\">-mAsI</code> — Gelmeni istiyorum.</li></ul><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-DIK</code> / <code class=\"sfx\">-(y)AcAK</code> / <code class=\"sfx\">-mA</code> + притяжательный аффикс + падеж, которого требует главный глагол</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип</th><th>Формула</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Факт (прошедшее, настоящее)</td><td><code class=\"sfx\">-DIğI</code> + притяж. аффикс + падеж</td><td>Ali'nin geldiğini duydum.</td><td>Я слышал, что Али пришёл.</td></tr><tr><td>Факт (будущее)</td><td><code class=\"sfx\">-(y)AcAğI</code> + притяж. аффикс + падеж</td><td>Yarın geleceğini söyledi.</td><td>Он сказал, что придёт завтра.</td></tr><tr><td>Желание, требование</td><td><code class=\"sfx\">-mA</code> + притяж. аффикс + падеж</td><td>Erken gelmeni istiyorum.</td><td>Я хочу, чтобы ты пришёл пораньше.</td></tr><tr><td>Чувство</td><td><code class=\"sfx\">-mA</code> + притяж. аффикс + дательный</td><td>Gelmenize çok sevindim.</td><td>Я очень рад, что вы пришли.</td></tr></tbody></table></div><p><code class=\"sfx\">-mA</code> + притяжательный аффикс: gel<strong>mem</strong>, gel<strong>men</strong>, gel<strong>mesi</strong>, gel<strong>memiz</strong>, gel<strong>meniz</strong>, gel<strong>meleri</strong>.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ганын», «-арын», «-ышын»: келгениңди билем (знаю, что ты пришёл), келерин айтты (сказал, что придёт), келишиңди каалайм (хочу, чтобы ты пришёл). Построение почти одинаковое.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Senin Türkçe öğrendiğini bilmiyordum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Senin Türkçe öğrendiğini bilmiyordum.</strong><span>Я не знал, что ты учишь турецкий.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Otobüsün ne zaman geleceğini biliyor musun?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Otobüsün ne zaman geleceğini biliyor musun?</strong><span>Ты знаешь, когда придёт автобус?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sınavı kazandığımı duyunca annem ağladı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sınavı kazandığımı duyunca annem ağladı.</strong><span>Когда мама услышала, что я сдал экзамен, она заплакала.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Öğretmen ödevi yarına kadar bitirmemizi istedi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Öğretmen ödevi yarına kadar bitirmemizi istedi.</strong><span>Учитель потребовал, чтобы мы закончили задание к завтрашнему дню.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu konuyu kimseye söylemeni istemiyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu konuyu kimseye söylemeni istemiyorum.</strong><span>Я не хочу, чтобы ты кому-нибудь об этом рассказывал.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>С istemek есть две конструкции: Gitmek istiyorum — я (сам) хочу пойти; Gitmeni istiyorum — я хочу, чтобы ты пошёл.</li><li>sevinmek (радоваться) и üzülmek (огорчаться) требуют дательного падежа: gelmene sevindim (я рад, что ты пришёл), gitmesine üzüldüm (мне жаль, что он ушёл).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> факт → <code class=\"sfx\">-DIğI</code> / <code class=\"sfx\">-(y)AcAğI</code> (geldiğini biliyorum — знаю, что ты пришёл). Желание, требование → <code class=\"sfx\">-mAsI</code> (gelmeni istiyorum — хочу, чтобы ты пришёл).</div>",
  "examples": [
   [
    "Senin Türkçe öğrendiğini bilmiyordum.",
    "Я не знал, что ты учишь турецкий."
   ],
   [
    "Otobüsün ne zaman geleceğini biliyor musun?",
    "Ты знаешь, когда придёт автобус?"
   ],
   [
    "Sınavı kazandığımı duyunca annem ağladı.",
    "Когда мама услышала, что я сдал экзамен, она заплакала."
   ],
   [
    "Öğretmen ödevi yarına kadar bitirmemizi istedi.",
    "Учитель потребовал, чтобы мы закончили задание к завтрашнему дню."
   ],
   [
    "Bu konuyu kimseye söylemeni istemiyorum.",
    "Я не хочу, чтобы ты кому-нибудь об этом рассказывал."
   ],
   [
    "Ali'nin geldiğini duydum.",
    "Я слышал, что Али пришёл."
   ],
   [
    "Yarın geleceğini söyledi.",
    "Он сказал, что придёт завтра."
   ],
   [
    "Erken gelmeni istiyorum.",
    "Я хочу, чтобы ты пришёл пораньше."
   ],
   [
    "Gelmenize çok sevindim.",
    "Я очень рад, что вы пришли."
   ]
  ]
 },
 {
  "id": 137,
  "guide": true,
  "section": "B1",
  "code": "B1.10",
  "level": "B1",
  "title": "Косвенная речь: как передать чужие слова (Dolaylı anlatım)",
  "desc": "Чтобы своими словами передать чужие слова, вопрос или распоряжение: «он сказал, что …», «спросил, … ли», «велел нам …».",
  "duration": "6 мин",
  "requires": 136,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы своими словами передать чужие слова, вопрос или распоряжение: «он сказал, что …», «спросил, … ли», «велел нам …».</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> когда прямая речь превращается в косвенную, используются формы из B1.9:</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип</th><th>Прямая речь</th><th>Косвенная речь</th><th>Перевод</th></tr></thead><tbody><tr><td>Сообщение</td><td>Ali: «Yorgunum.»</td><td>Ali yorgun olduğunu söyledi.</td><td>Али сказал, что устал.</td></tr><tr><td>Будущее</td><td>Ali: «Yarın geleceğim.»</td><td>Ali yarın geleceğini söyledi.</td><td>Али сказал, что придёт завтра.</td></tr><tr><td>Вопрос «да / нет»</td><td>Ayşe: «Türkçe biliyor musun?»</td><td>Ayşe Türkçe bilip bilmediğimi sordu.</td><td>Айше спросила, знаю ли я турецкий.</td></tr><tr><td>С вопросительным словом</td><td>Ayşe: «Nereye gidiyorsun?»</td><td>Ayşe nereye gittiğimi sordu.</td><td>Айше спросила, куда я иду.</td></tr><tr><td>Приказ, просьба</td><td>Öğretmen: «Kitaplarınızı açın!»</td><td>Öğretmen kitaplarımızı açmamızı söyledi.</td><td>Учитель велел нам открыть книги.</td></tr></tbody></table></div><p>Формула вопроса «да / нет»: Глагол + <code class=\"sfx\">-(y)Ip</code> + тот же Глагол + <code class=\"sfx\">-mAdIğInI</code> (прошедшее, настоящее) или <code class=\"sfx\">-mAyAcAğInI</code> (будущее): bilip bilmediğini, gelip gelmeyeceğini.</p><p><strong>diye</strong> = кыргызское «деп» (по-русски — «мол», «сказав»). Можно сохранить и прямую речь: «Yarın gelirim» diye söz verdi. — Он пообещал: «Завтра приду». В разговорной речи используется и <code class=\"sfx\">-mIş</code>: Ali yarın gelecekmiş. — Али, говорят, завтра придёт.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «...деп айтты», «...ганын айтты», «...ар-...бесин сурады». Турецкое diye работает точно так же, как кыргызское «деп».</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Doktor bana daha çok uyumam gerektiğini söyledi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Doktor bana daha çok uyumam gerektiğini söyledi.</strong><span>Врач сказал мне, что мне нужно больше спать.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Annem saat kaçta döneceğimi sordu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Annem saat kaçta döneceğimi sordu.</strong><span>Мама спросила, во сколько я вернусь.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Arkadaşım ona yardım edip edemeyeceğimi sordu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Arkadaşım ona yardım edip edemeyeceğimi sordu.</strong><span>Друг спросил, смогу ли я ему помочь.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Müdür bize toplantıya geç kalmamamızı söyledi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Müdür bize toplantıya geç kalmamamızı söyledi.</strong><span>Директор сказал нам не опаздывать на собрание.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"«Yorgunum» diye erkenden yattı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">«Yorgunum» diye erkenden yattı.</strong><span>Сказав «Я устал», он рано лёг спать.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Лицо меняется: «Yorgunum» (я) → yorgun olduğunu (он). С именными словами добавляется ol-: yorgun olduğunu, evde olduğunu, öğrenci olduğunu.</li><li>В косвенной речи <code class=\"sfx\">-DIK</code> выражает и прошедшее, и настоящее время: и «Gidiyorum», и «Gittim» → gittiğini söyledi. Если нужно точнее, добавьте слово времени.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> сообщение → <code class=\"sfx\">-DIğInI söyledi</code>; вопрос → <code class=\"sfx\">-(y)Ip -mAdIğInI sordu</code>; распоряжение → <code class=\"sfx\">-mAsInI söyledi</code>; diye = «деп» (мол).</div>",
  "examples": [
   [
    "Doktor bana daha çok uyumam gerektiğini söyledi.",
    "Врач сказал мне, что мне нужно больше спать."
   ],
   [
    "Annem saat kaçta döneceğimi sordu.",
    "Мама спросила, во сколько я вернусь."
   ],
   [
    "Arkadaşım ona yardım edip edemeyeceğimi sordu.",
    "Друг спросил, смогу ли я ему помочь."
   ],
   [
    "Müdür bize toplantıya geç kalmamamızı söyledi.",
    "Директор сказал нам не опаздывать на собрание."
   ],
   [
    "«Yorgunum» diye erkenden yattı.",
    "Сказав «Я устал», он рано лёг спать."
   ],
   [
    "Ali yorgun olduğunu söyledi.",
    "Али сказал, что устал."
   ],
   [
    "Ali yarın geleceğini söyledi.",
    "Али сказал, что придёт завтра."
   ],
   [
    "Ayşe Türkçe bilip bilmediğimi sordu.",
    "Айше спросила, знаю ли я турецкий."
   ],
   [
    "Ayşe nereye gittiğimi sordu.",
    "Айше спросила, куда я иду."
   ],
   [
    "Öğretmen kitaplarımızı açmamızı söyledi.",
    "Учитель велел нам открыть книги."
   ]
  ]
 },
 {
  "id": 138,
  "guide": true,
  "section": "B1",
  "code": "B1.11",
  "level": "B1",
  "title": "Причина и цель: -DIğI için, -mAk için, -mAsI için, diye",
  "desc": "Чтобы сказать «так как …» (причина) и «чтобы …» (цель).",
  "duration": "6 мин",
  "requires": 137,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать «так как …» (причина) и «чтобы …» (цель). Такое предложение звучит короче и естественнее, чем предложение с çünkü.</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Значение</th><th>Формула</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Причина</td><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + için</td><td>Hasta olduğum için gelmedim.</td><td>Я не пришёл, потому что заболел.</td></tr><tr><td>Причина (официально)</td><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + <code class=\"sfx\">-DAn</code></td><td>Hava soğuk olduğundan dışarı çıkmadık.</td><td>Так как было холодно, мы не выходили на улицу.</td></tr><tr><td>Плохая причина</td><td>Существительное + yüzünden</td><td>Trafik yüzünden geç kaldım.</td><td>Я опоздал из-за пробки.</td></tr><tr><td>Хорошая причина</td><td>Существительное + sayesinde</td><td>Senin sayende başardım.</td><td>Благодаря тебе у меня всё получилось.</td></tr><tr><td>Цель (исполнитель тот же)</td><td>Глагол + <code class=\"sfx\">-mAk için</code></td><td>Türkçe öğrenmek için geldim.</td><td>Я приехал, чтобы учить турецкий.</td></tr><tr><td>Цель (исполнители разные)</td><td>Глагол + <code class=\"sfx\">-mA</code> + притяж. аффикс + için</td><td>Çocukların uyuması için sessiz olun.</td><td>Не шумите, чтобы дети уснули.</td></tr><tr><td>Цель (разговорное)</td><td>Глагол + <code class=\"sfx\">-sIn</code> / <code class=\"sfx\">-(y)AyIm</code> + diye</td><td>Geç kalmayayım diye taksiye bindim.</td><td>Чтобы не опоздать, я взял такси.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-гандыктан» (так как), «айынан» (из-за), «аркасында» (благодаря), «-уу үчүн» (чтобы), «-сын деп» (чтобы он…), «-айын деп» (чтобы мне…). Почти всё совпадает напрямую.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Çok yorgun olduğum için erken yattım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Çok yorgun olduğum için erken yattım.</strong><span>Я рано лёг, потому что очень устал.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yağmur yağdığı için maç ertelendi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yağmur yağdığı için maç ertelendi.</strong><span>Матч перенесли, потому что шёл дождь.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sağlıklı olmak için spor yapıyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sağlıklı olmak için spor yapıyorum.</strong><span>Я занимаюсь спортом, чтобы быть здоровым.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Herkes duysun diye yüksek sesle konuştu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Herkes duysun diye yüksek sesle konuştu.</strong><span>Он говорил громко, чтобы все услышали.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kar yüzünden okullar tatil edildi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kar yüzünden okullar tatil edildi.</strong><span>Из-за снега занятия в школах отменили.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-mAk için</code> — оба действия выполняет один человек; <code class=\"sfx\">-mAsI için</code> — исполнители разные: Öğrenmek için okuyorum — я читаю, чтобы (самому) научиться; Çocuğun öğrenmesi için okuyorum — я читаю, чтобы научился ребёнок.</li><li>yüzünden обычно используется для плохой причины, sayesinde — для хорошей.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> причина: <code class=\"sfx\">-DIğI için</code> = «так как, потому что». Цель: <code class=\"sfx\">-mAk için</code> = «чтобы», diye = «чтобы …» (кырг. «...деп»).</div>",
  "examples": [
   [
    "Çok yorgun olduğum için erken yattım.",
    "Я рано лёг, потому что очень устал."
   ],
   [
    "Yağmur yağdığı için maç ertelendi.",
    "Матч перенесли, потому что шёл дождь."
   ],
   [
    "Sağlıklı olmak için spor yapıyorum.",
    "Я занимаюсь спортом, чтобы быть здоровым."
   ],
   [
    "Herkes duysun diye yüksek sesle konuştu.",
    "Он говорил громко, чтобы все услышали."
   ],
   [
    "Kar yüzünden okullar tatil edildi.",
    "Из-за снега занятия в школах отменили."
   ],
   [
    "Hasta olduğum için gelmedim.",
    "Я не пришёл, потому что заболел."
   ],
   [
    "Hava soğuk olduğundan dışarı çıkmadık.",
    "Так как было холодно, мы не выходили на улицу."
   ],
   [
    "Trafik yüzünden geç kaldım.",
    "Я опоздал из-за пробки."
   ],
   [
    "Senin sayende başardım.",
    "Благодаря тебе у меня всё получилось."
   ],
   [
    "Türkçe öğrenmek için geldim.",
    "Я приехал, чтобы учить турецкий."
   ],
   [
    "Çocukların uyuması için sessiz olun.",
    "Не шумите, чтобы дети уснули."
   ],
   [
    "Geç kalmayayım diye taksiye bindim.",
    "Чтобы не опоздать, я взял такси."
   ]
  ]
 },
 {
  "id": 139,
  "guide": true,
  "section": "B1",
  "code": "B1.12",
  "level": "B1",
  "title": "Время 2: -DIğIndA, -(y)AnA kadar, -DIğIndAn beri, -(y)AlI, -DIkçA",
  "desc": "Чтобы точно выражать связь во времени: «когда …», «пока не …», «с тех пор как …», «каждый раз, когда …».",
  "duration": "6 мин",
  "requires": 138,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы точно выражать связь во времени: «когда …», «пока не …», «с тех пор как …», «каждый раз, когда …».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Значение</th><th>Формула</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>когда …</td><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + <code class=\"sfx\">-DA</code> (или zaman)</td><td>Eve geldiğimde herkes uyuyordu.</td><td>Когда я пришёл домой, все спали.</td></tr><tr><td>когда (соберёшься) …</td><td>Глагол + <code class=\"sfx\">-(y)AcAğI</code> + притяж. аффикс + zaman</td><td>Gideceğin zaman haber ver.</td><td>Когда соберёшься уходить, дай знать.</td></tr><tr><td>пока не …</td><td>Глагол + <code class=\"sfx\">-(y)An</code> + <code class=\"sfx\">-A kadar</code> (или <code class=\"sfx\">-(y)IncAyA kadar</code>)</td><td>Ben gelene kadar bekle.</td><td>Жди, пока я не приду.</td></tr><tr><td>с тех пор как …</td><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + <code class=\"sfx\">-DAn beri</code></td><td>Buraya taşındığımızdan beri mutluyuz.</td><td>С тех пор как мы сюда переехали, мы счастливы.</td></tr><tr><td>прошло … с тех пор как</td><td>Глагол + <code class=\"sfx\">-(y)AlI</code> + время + oldu</td><td>Türkiye'ye geleli iki yıl oldu.</td><td>Прошло два года с тех пор, как я приехал в Турцию.</td></tr><tr><td>чем больше …, по мере того как</td><td>Глагол + <code class=\"sfx\">-DIkçA</code></td><td>Okudukça öğreniyorsun.</td><td>Чем больше читаешь, тем больше узнаёшь.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ганда», «-гыча», «-гандан бери», «-ганыма ... болду», «-ган сайын». Всё совпадает напрямую.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Seni gördüğümde çok sevindim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Seni gördüğümde çok sevindim.</strong><span>Я очень обрадовался, когда увидел тебя.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yağmur dinene kadar burada bekleyelim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yağmur dinene kadar burada bekleyelim.</strong><span>Давай подождём здесь, пока не кончится дождь.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkçe öğrenmeye başladığımdan beri her gün dizi izliyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkçe öğrenmeye başladığımdan beri her gün dizi izliyorum.</strong><span>С тех пор как начал учить турецкий, я каждый день смотрю сериалы.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Onu görmeyeli çok oldu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Onu görmeyeli çok oldu.</strong><span>Я давно его не видел.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkçe konuştukça daha rahat oluyorsun.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkçe konuştukça daha rahat oluyorsun.</strong><span>Чем больше говоришь по-турецки, тем свободнее себя чувствуешь.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu şarkıyı dinledikçe ağlıyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu şarkıyı dinledikçe ağlıyorum.</strong><span>Каждый раз, когда слушаю эту песню, я плачу.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-DIğIndA</code> принимает притяжательный аффикс (geldiğimde — когда я пришёл), а <code class=\"sfx\">-(y)IncA</code> (A2.14) — нет (gelince).</li><li><code class=\"sfx\">-(y)AlI</code> не принимает личных окончаний и обычно употребляется с oldu: Geleli üç ay oldu. — Прошло три месяца, как я приехал.</li><li>Отрицательная форма <code class=\"sfx\">-DIkçA</code> значит «пока не …» (B2.7): Çalışmadıkça başaramazsın. — Пока не будешь трудиться, не добьёшься успеха.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-DIğIndA</code> = «когда», <code class=\"sfx\">-(y)AnA kadar</code> = «пока не», <code class=\"sfx\">-DIğIndAn beri</code> = «с тех пор как», <code class=\"sfx\">-DIkçA</code> = «чем больше …, каждый раз, когда».</div>",
  "examples": [
   [
    "Seni gördüğümde çok sevindim.",
    "Я очень обрадовался, когда увидел тебя."
   ],
   [
    "Yağmur dinene kadar burada bekleyelim.",
    "Давай подождём здесь, пока не кончится дождь."
   ],
   [
    "Türkçe öğrenmeye başladığımdan beri her gün dizi izliyorum.",
    "С тех пор как начал учить турецкий, я каждый день смотрю сериалы."
   ],
   [
    "Onu görmeyeli çok oldu.",
    "Я давно его не видел."
   ],
   [
    "Türkçe konuştukça daha rahat oluyorsun.",
    "Чем больше говоришь по-турецки, тем свободнее себя чувствуешь."
   ],
   [
    "Bu şarkıyı dinledikçe ağlıyorum.",
    "Каждый раз, когда слушаю эту песню, я плачу."
   ],
   [
    "Eve geldiğimde herkes uyuyordu.",
    "Когда я пришёл домой, все спали."
   ],
   [
    "Gideceğin zaman haber ver.",
    "Когда соберёшься уходить, дай знать."
   ],
   [
    "Ben gelene kadar bekle.",
    "Жди, пока я не приду."
   ],
   [
    "Buraya taşındığımızdan beri mutluyuz.",
    "С тех пор как мы сюда переехали, мы счастливы."
   ],
   [
    "Türkiye'ye geleli iki yıl oldu.",
    "Прошло два года с тех пор, как я приехал в Турцию."
   ],
   [
    "Okudukça öğreniyorsun.",
    "Чем больше читаешь, тем больше узнаёшь."
   ]
  ]
 },
 {
  "id": 140,
  "guide": true,
  "section": "B1",
  "code": "B1.13",
  "level": "B1",
  "title": "-mAdAn: «не делая», «без того чтобы»",
  "desc": "Чтобы сказать, что одно действие выполнено без другого: «он ушёл, не позавтракав».",
  "duration": "4 мин",
  "requires": 139,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать, что одно действие выполнено без другого: «он ушёл, не позавтракав».</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-mAdAn</code>: ye<strong>meden</strong>, bak<strong>madan</strong>, düşün<strong>meden</strong>, söyle<strong>meden</strong>. Личных окончаний не принимает.</div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-бай», «-бастан»: жебей (не поев), карабай (не глядя), ойлонбостон (не подумав). Совпадает напрямую.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kahvaltı yapmadan evden çıktım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kahvaltı yapmadan evden çıktım.</strong><span>Я вышел из дома, не позавтракав.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hiçbir şey söylemeden gitti.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hiçbir şey söylemeden gitti.</strong><span>Он ушёл, ничего не сказав.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Düşünmeden konuşma!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Düşünmeden konuşma!</strong><span>Не говори не подумав!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sözlüğe bakmadan bu metni anlayabiliyor musun?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sözlüğe bakmadan bu metni anlayabiliyor musun?</strong><span>Ты можешь понять этот текст, не заглядывая в словарь?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Durmadan çalışıyor.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Durmadan çalışıyor.</strong><span>Он работает без остановки.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>yemeden — «не поев», yemeden önce — «перед едой» (A2.14). Значения совсем разные!</li><li>В официальном языке вместо <code class=\"sfx\">-mAdAn</code> используется и <code class=\"sfx\">-mAksIzIn</code>: Durmaksızın çalıştı. — Он работал без остановки.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mAdAn</code> = «не …я, не …в» (кырг. «-бай, -бастан»): bakmadan — не глядя.</div>",
  "examples": [
   [
    "Kahvaltı yapmadan evden çıktım.",
    "Я вышел из дома, не позавтракав."
   ],
   [
    "Hiçbir şey söylemeden gitti.",
    "Он ушёл, ничего не сказав."
   ],
   [
    "Düşünmeden konuşma!",
    "Не говори не подумав!"
   ],
   [
    "Sözlüğe bakmadan bu metni anlayabiliyor musun?",
    "Ты можешь понять этот текст, не заглядывая в словарь?"
   ],
   [
    "Durmadan çalışıyor.",
    "Он работает без остановки."
   ]
  ]
 },
 {
  "id": 141,
  "guide": true,
  "section": "B1",
  "code": "B1.14",
  "level": "B1",
  "title": "Страдательный залог: -Il, -In, -n (Edilgen çatı)",
  "desc": "Используется, когда неважно или неизвестно, кто выполнил действие: «этот дом построен в 1990 году», «здесь не курят».",
  "duration": "5 мин",
  "requires": 140,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Используется, когда неважно или неизвестно, кто выполнил действие: «этот дом построен в 1990 году», «здесь не курят». Очень часто встречается в новостях, объявлениях и правилах.</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + суффикс залога + суффикс времени + личное окончание</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Конец глагола</th><th>Суффикс</th><th>Пример</th></tr></thead><tbody><tr><td>Согласная (кроме l)</td><td><code class=\"sfx\">-Il</code></td><td>yap → yap<strong>ıl</strong>dı, aç → aç<strong>ıl</strong>ır, sev → sev<strong>il</strong>ir, gör → gör<strong>ül</strong>dü</td></tr><tr><td>Буква l</td><td><code class=\"sfx\">-In</code></td><td>al → al<strong>ın</strong>dı, bil → bil<strong>in</strong>ir, bul → bul<strong>un</strong>ur, çal → çal<strong>ın</strong>dı</td></tr><tr><td>Гласная</td><td><code class=\"sfx\">-n</code></td><td>oku → oku<strong>n</strong>ur, bekle → bekle<strong>n</strong>iyor, söyle → söyle<strong>n</strong>di</td></tr></tbody></table></div><p>Если нужно указать исполнителя, используется tarafından: Bu kitap ünlü bir yazar tarafından yazıldı. — Эта книга написана известным писателем.</p><p>Бывают и безличные страдательные предложения: Burada sigara içilmez. — Здесь не курят. Türkiye'de çok çay içilir. — В Турции пьют много чая.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> страдательный залог «-ыл / -ын»: курулду (построен), ачылат (открывается), окулат (читается), айтылды (сказано). Правило то же: после л идёт «-ын» (алынды — взят, билинди — стало известно).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu köprü 1973&#x27;te yapıldı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu köprü 1973'te yapıldı.</strong><span>Этот мост построен в 1973 году.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Market saat dokuzda açılır.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Market saat dokuzda açılır.</strong><span>Магазин открывается в девять.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Toplantı yarına ertelendi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Toplantı yarına ertelendi.</strong><span>Собрание перенесли на завтра.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Telefonum çalındı!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Telefonum çalındı!</strong><span>У меня украли телефон!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu kelime nasıl yazılır?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu kelime nasıl yazılır?</strong><span>Как пишется это слово?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Burada fotoğraf çekilmez.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Burada fotoğraf çekilmez.</strong><span>Здесь нельзя фотографировать.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Если важно, кто выполнил действие, страдательный залог не используйте: Ali kapıyı açtı. — Али открыл дверь.</li><li>Короткие глаголы на гласную: demek → denmek (говориться, называться), yemek → yenmek (быть съеденным). Buna ne denir? — Как это называется?</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> страдательный залог = кыргызские «-ыл / -ын»: yapıldı — построен, okunur — читается, alındı — взят.</div>",
  "examples": [
   [
    "Bu köprü 1973'te yapıldı.",
    "Этот мост построен в 1973 году."
   ],
   [
    "Market saat dokuzda açılır.",
    "Магазин открывается в девять."
   ],
   [
    "Toplantı yarına ertelendi.",
    "Собрание перенесли на завтра."
   ],
   [
    "Telefonum çalındı!",
    "У меня украли телефон!"
   ],
   [
    "Bu kelime nasıl yazılır?",
    "Как пишется это слово?"
   ],
   [
    "Burada fotoğraf çekilmez.",
    "Здесь нельзя фотографировать."
   ]
  ]
 },
 {
  "id": 142,
  "guide": true,
  "section": "B1",
  "code": "B1.15",
  "level": "B1",
  "title": "Понудительный залог: -DIr, -t, -Ir, -Ar (Ettirgen çatı)",
  "desc": "Чтобы сказать, что вы поручили кому-то сделать действие или заставили его: «я подстригся (у парикмахера)», «я уложил ребёнка спать», «я отдал машину…",
  "duration": "5 мин",
  "requires": 141,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать, что вы поручили кому-то сделать действие или заставили его: «я подстригся (у парикмахера)», «я уложил ребёнка спать», «я отдал машину в ремонт».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип глагола</th><th>Суффикс</th><th>Пример</th></tr></thead><tbody><tr><td>Большинство глаголов, в том числе односложные</td><td><code class=\"sfx\">-DIr</code></td><td>yap → yap<strong>tır</strong> (заставить сделать), kes → kes<strong>tir</strong> (дать отрезать, подстричь), ye → ye<strong>dir</strong> (накормить), öl → öl<strong>dür</strong> (убить), gül → gül<strong>dür</strong> (рассмешить)</td></tr><tr><td>Многосложные, оканчивающиеся на гласную, r или l</td><td><code class=\"sfx\">-t</code></td><td>oku → oku<strong>t</strong> (обучать), bekle → bekle<strong>t</strong> (заставить ждать), otur → otur<strong>t</strong> (усадить), anla → anla<strong>t</strong> (рассказать, объяснить)</td></tr><tr><td>Некоторые односложные</td><td><code class=\"sfx\">-Ir</code>, <code class=\"sfx\">-Ar</code></td><td>piş → piş<strong>ir</strong> (приготовить), düş → düş<strong>ür</strong> (уронить), iç → iç<strong>ir</strong> (напоить), çık → çık<strong>ar</strong> (вынуть, вывести)</td></tr></tbody></table></div><p>Тот, кто фактически выполняет действие, обычно стоит в дательном падеже: Annem bana bulaşık yıkattı. — Мама заставила меня помыть посуду. Saçımı berbere kestirdim. — Я подстригся у парикмахера.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> понудительный залог «-дыр / -т / -ыр / -ар / -гуз»: жасат (заставь сделать), кырктыр (подстригись у кого-то), окут (обучи), бышыр (приготовь), чыгар (выведи), отургуз (усади). Построение почти одинаковое.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Arabamı tamir ettirdim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Arabamı tamir ettirdim.</strong><span>Я отдал машину в ремонт.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu fıkra herkesi güldürdü.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu fıkra herkesi güldürdü.</strong><span>Этот анекдот всех рассмешил.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Öğretmen bize çok ödev yaptırıyor.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Öğretmen bize çok ödev yaptırıyor.</strong><span>Учитель заставляет нас делать много заданий.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Annem çocuğu uyuttu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Annem çocuğu uyuttu.</strong><span>Мама уложила ребёнка спать.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Beni bekletme lütfen!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Beni bekletme lütfen!</strong><span>Не заставляй меня ждать, пожалуйста!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bana bunu anlatır mısın?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bana bunu anlatır mısın?</strong><span>Объяснишь мне это?</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>В глаголах с etmek изменяется сам etmek: tamir etmek → tamir ettirmek (отдать в ремонт).</li><li>Иногда понудительный залог даёт новое значение: anlamak (понимать) → anlatmak (рассказывать, объяснять).</li><li>Учите суффикс вместе с каждым глаголом: правило срабатывает не всегда.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> понудительный залог = кыргызские «-дыр / -т»: kestirdim — я подстригся (у кого-то), okuttu — обучил.</div>",
  "examples": [
   [
    "Arabamı tamir ettirdim.",
    "Я отдал машину в ремонт."
   ],
   [
    "Bu fıkra herkesi güldürdü.",
    "Этот анекдот всех рассмешил."
   ],
   [
    "Öğretmen bize çok ödev yaptırıyor.",
    "Учитель заставляет нас делать много заданий."
   ],
   [
    "Annem çocuğu uyuttu.",
    "Мама уложила ребёнка спать."
   ],
   [
    "Beni bekletme lütfen!",
    "Не заставляй меня ждать, пожалуйста!"
   ],
   [
    "Bana bunu anlatır mısın?",
    "Объяснишь мне это?"
   ]
  ]
 },
 {
  "id": 143,
  "guide": true,
  "section": "B1",
  "code": "B1.16",
  "level": "B1",
  "title": "Предположение и вероятность: -DIr, -mAlI, -(y)Abilir, galiba",
  "desc": "Чтобы высказать предположение о том, чего вы точно не знаете: «наверное, он дома», «ты, должно быть, устал», «может, придёт».",
  "duration": "5 мин",
  "requires": 142,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы высказать предположение о том, чего вы точно не знаете: «наверное, он дома», «ты, должно быть, устал», «может, придёт». Каждая форма выражает свою степень уверенности.</p><h3>Формула (от меньшей уверенности к большей)</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Уверенность</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td><code class=\"sfx\">-(y)Abilir</code></td><td>низкая: возможно</td><td>Ali evde olabilir.</td><td>Али, возможно, дома.</td></tr><tr><td>galiba / herhalde / sanırım + предложение</td><td>средняя: похоже</td><td>Galiba yağmur yağacak.</td><td>Похоже, пойдёт дождь.</td></tr><tr><td>Слово или время + <code class=\"sfx\">-DIr</code></td><td>высокая: наверное</td><td>Ali evdedir. Yorulmuşsundur.</td><td>Али, наверное, дома. Ты, наверное, устал.</td></tr><tr><td>Слово + <code class=\"sfx\">-mAlI</code></td><td>очень высокая: логический вывод</td><td>Işıklar yanıyor, evde olmalılar.</td><td>Свет горит — должно быть, они дома.</td></tr><tr><td>kesin / mutlaka</td><td>полная: точно</td><td>Kesin evdedir.</td><td>Он точно дома.</td></tr></tbody></table></div><p><code class=\"sfx\">-DIr</code> с личными окончаниями: yorgun<strong>sundur</strong> (ты, наверное, устал), biliyor<strong>sundur</strong> (ты, наверное, знаешь), geliyor<strong>dur</strong> (наверное, идёт), gelmiş<strong>tir</strong> (наверное, пришёл).</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-дыр»: үйдөдүр (наверное, дома), чарчагандырсың (ты, наверное, устал). В кыргызском точно так же! А также «-са керек» (должно быть), «окшойт» (похоже), «мүмкүн» (возможно).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Telefonu açmıyor, uyuyordur.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Telefonu açmıyor, uyuyordur.</strong><span>Он не берёт трубку — наверное, спит.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu saatte market kapalıdır.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu saatte market kapalıdır.</strong><span>В это время магазин, наверное, закрыт.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kapı çalıyor, kargocu olmalı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kapı çalıyor, kargocu olmalı.</strong><span>Звонят в дверь — должно быть, курьер.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yarın kar yağabilir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yarın kar yağabilir.</strong><span>Завтра может пойти снег.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Galiba yanlış otobüse bindik.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Galiba yanlış otobüse bindik.</strong><span>Похоже, мы сели не на тот автобус.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu filmi sen de izlemişsindir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu filmi sen de izlemişsindir.</strong><span>Ты, наверное, тоже смотрел этот фильм.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>У <code class=\"sfx\">-mAlI</code> два значения: Gitmelisin — тебе нужно идти (долженствование, A2.7); Evde olmalı — он, должно быть, дома (предположение). Значение понятно из ситуации.</li><li>У суффикса <code class=\"sfx\">-DIr</code> несколько функций: предположение (эта тема), официальное утверждение (B2.13) и «уже …, с тех пор» (üç yıldır, A2.11). Суффикс понудительного залога <code class=\"sfx\">-DIr</code> (yaptır-, B1.15) — другой суффикс: он присоединяется к основе глагола.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)Abilir</code> (возможно) → galiba (похоже) → <code class=\"sfx\">-DIr</code> (наверное) → <code class=\"sfx\">-mAlI</code> (должно быть) → kesin (точно).</div>",
  "examples": [
   [
    "Telefonu açmıyor, uyuyordur.",
    "Он не берёт трубку — наверное, спит."
   ],
   [
    "Bu saatte market kapalıdır.",
    "В это время магазин, наверное, закрыт."
   ],
   [
    "Kapı çalıyor, kargocu olmalı.",
    "Звонят в дверь — должно быть, курьер."
   ],
   [
    "Yarın kar yağabilir.",
    "Завтра может пойти снег."
   ],
   [
    "Galiba yanlış otobüse bindik.",
    "Похоже, мы сели не на тот автобус."
   ],
   [
    "Bu filmi sen de izlemişsindir.",
    "Ты, наверное, тоже смотрел этот фильм."
   ],
   [
    "Ali evde olabilir.",
    "Али, возможно, дома."
   ],
   [
    "Galiba yağmur yağacak.",
    "Похоже, пойдёт дождь."
   ],
   [
    "Ali evdedir. Yorulmuşsundur.",
    "Али, наверное, дома. Ты, наверное, устал."
   ],
   [
    "Işıklar yanıyor, evde olmalılar.",
    "Свет горит — должно быть, они дома."
   ],
   [
    "Kesin evdedir.",
    "Он точно дома."
   ]
  ]
 },
 {
  "id": 144,
  "guide": true,
  "section": "B1",
  "code": "B1.17",
  "level": "B1",
  "title": "«Как будто», «как»: -mIş gibi, -(y)AcAk gibi, -DIğI gibi",
  "desc": "Чтобы выражать сравнение и видимость: «как будто ничего не случилось», «похоже, будет дождь», «как ты сказал».",
  "duration": "5 мин",
  "requires": 143,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выражать сравнение и видимость: «как будто ничего не случилось», «похоже, будет дождь», «как ты сказал».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td><code class=\"sfx\">-mIş gibi</code> (+ лицо)</td><td>как будто (на самом деле нет)</td><td>Hiçbir şey olmamış gibi davrandı.</td><td>Он вёл себя так, будто ничего не случилось.</td></tr><tr><td><code class=\"sfx\">-(I)yormuş gibi</code></td><td>как будто делает (сейчас)</td><td>Uyuyormuş gibi yaptı.</td><td>Он притворился, что спит.</td></tr><tr><td><code class=\"sfx\">-(y)AcAk gibi</code></td><td>похоже, вот-вот …</td><td>Yağmur yağacak gibi.</td><td>Похоже, будет дождь.</td></tr><tr><td><code class=\"sfx\">-DIğI</code> + притяж. аффикс + gibi</td><td>так, как … (в точности)</td><td>Dediğin gibi yaptım.</td><td>Я сделал так, как ты сказал.</td></tr><tr><td>sanki + предложение</td><td>словно, будто</td><td>Sanki rüyadayım.</td><td>Я словно во сне.</td></tr><tr><td>gibi gelmek</td><td>казаться</td><td>Bana öyle geldi.</td><td>Мне так показалось.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-гандай», «-чудай», «-ган сыяктуу», «-гансып»: болбогондой (как будто не было), жаачудай (похоже, пойдёт), айткандай (как сказал). Совпадает напрямую.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hava kararıyor, kar yağacak gibi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hava kararıyor, kar yağacak gibi.</strong><span>Темнеет, похоже, пойдёт снег.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Beni hiç tanımıyormuş gibi davrandı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Beni hiç tanımıyormuş gibi davrandı.</strong><span>Он вёл себя так, будто совсем меня не знает.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bildiğiniz gibi sınav yarın.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bildiğiniz gibi sınav yarın.</strong><span>Как вы знаете, экзамен завтра.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Anlamış gibi yaptım ama hiçbir şey anlamadım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Anlamış gibi yaptım ama hiçbir şey anlamadım.</strong><span>Я сделал вид, что понял, но ничего не понял.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sanki yıllardır tanışıyoruz.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sanki yıllardır tanışıyoruz.</strong><span>Будто мы знакомы много лет.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-mIş gibi</code> обычно значит «на самом деле это не так». А <code class=\"sfx\">-DIğI gibi</code> значит «в точности так».</li><li>gibi yapmak — «делать вид», gibi gelmek — «казаться».</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mIş gibi</code> = «как будто» (на самом деле нет); <code class=\"sfx\">-(y)AcAk gibi</code> = «похоже, вот-вот»; <code class=\"sfx\">-DIğI gibi</code> = «так, как» (в точности).</div>",
  "examples": [
   [
    "Hava kararıyor, kar yağacak gibi.",
    "Темнеет, похоже, пойдёт снег."
   ],
   [
    "Beni hiç tanımıyormuş gibi davrandı.",
    "Он вёл себя так, будто совсем меня не знает."
   ],
   [
    "Bildiğiniz gibi sınav yarın.",
    "Как вы знаете, экзамен завтра."
   ],
   [
    "Anlamış gibi yaptım ama hiçbir şey anlamadım.",
    "Я сделал вид, что понял, но ничего не понял."
   ],
   [
    "Sanki yıllardır tanışıyoruz.",
    "Будто мы знакомы много лет."
   ],
   [
    "Hiçbir şey olmamış gibi davrandı.",
    "Он вёл себя так, будто ничего не случилось."
   ],
   [
    "Uyuyormuş gibi yaptı.",
    "Он притворился, что спит."
   ],
   [
    "Yağmur yağacak gibi.",
    "Похоже, будет дождь."
   ],
   [
    "Dediğin gibi yaptım.",
    "Я сделал так, как ты сказал."
   ],
   [
    "Sanki rüyadayım.",
    "Я словно во сне."
   ],
   [
    "Bana öyle geldi.",
    "Мне так показалось."
   ]
  ]
 },
 {
  "id": 145,
  "guide": true,
  "section": "B1",
  "code": "B1.18",
  "level": "B1",
  "title": "Важные наречия: hâlâ, artık, henüz, daha, zaten, bile",
  "desc": "Эти маленькие слова сильно меняют смысл предложения, но при переводе их часто путают.",
  "duration": "5 мин",
  "requires": 144,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Эти маленькие слова сильно меняют смысл предложения, но при переводе их часто путают.</p><h3>Формула (слова и употребление)</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Слово</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>hâlâ</td><td>всё ещё, до сих пор (ничего не изменилось)</td><td>Hâlâ uyuyor musun?</td><td>Ты всё ещё спишь?</td></tr><tr><td>artık</td><td>уже, больше (произошла перемена), отныне</td><td>Artık sigara içmiyorum.</td><td>Я больше не курю.</td></tr><tr><td>henüz</td><td>ещё (в отрицании); только что</td><td>Henüz bitirmedim. / Henüz geldim.</td><td>Я ещё не закончил. / Я только что пришёл.</td></tr><tr><td>daha</td><td>ещё (в отрицании); ещё (один); более</td><td>Daha gelmedi. / Bir çay daha.</td><td>Он ещё не пришёл. / Ещё один чай.</td></tr><tr><td>zaten</td><td>и так, всё равно</td><td>Zaten biliyordum.</td><td>Я и так знал.</td></tr><tr><td>bile</td><td>даже</td><td>Çocuklar bile biliyor.</td><td>Даже дети знают.</td></tr><tr><td>hemen</td><td>сразу, сейчас же</td><td>Hemen geliyorum.</td><td>Сейчас приду.</td></tr><tr><td>sadece / yalnızca</td><td>только</td><td>Sadece bir saat kaldı.</td><td>Остался всего час.</td></tr><tr><td>yine / gene</td><td>опять, снова</td><td>Yine mi geç kaldın?</td><td>Ты опять опоздал?</td></tr><tr><td>hep</td><td>всегда</td><td>Hep böyle yapıyorsun.</td><td>Ты всегда так делаешь.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> bile — «атүгүл ... да», zaten — «ансыз да». У этих слов нет одного точного перевода, поэтому запоминайте их на примерах.</div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>hâlâ и artık противоположны: Hâlâ çalışıyor — он всё ещё работает (ничего не изменилось); Artık çalışmıyor — он больше не работает (что-то изменилось).</li><li>henüz / daha + отрицательный глагол = «ещё не …»: Henüz yemek yemedim. — Я ещё не ел.</li><li>Не путайте на письме hâlâ (всё ещё) и hala (тётя по отцу).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> hâlâ = всё ещё (без перемен); artık = уже, больше (перемена); henüz / daha + отрицание = ещё не …</div>",
  "examples": [
   [
    "Hâlâ uyuyor musun?",
    "Ты всё ещё спишь?"
   ],
   [
    "Artık sigara içmiyorum.",
    "Я больше не курю."
   ],
   [
    "Henüz bitirmedim. / Henüz geldim.",
    "Я ещё не закончил. / Я только что пришёл."
   ],
   [
    "Daha gelmedi. / Bir çay daha.",
    "Он ещё не пришёл. / Ещё один чай."
   ],
   [
    "Zaten biliyordum.",
    "Я и так знал."
   ],
   [
    "Çocuklar bile biliyor.",
    "Даже дети знают."
   ],
   [
    "Hemen geliyorum.",
    "Сейчас приду."
   ],
   [
    "Sadece bir saat kaldı.",
    "Остался всего час."
   ],
   [
    "Yine mi geç kaldın?",
    "Ты опять опоздал?"
   ],
   [
    "Hep böyle yapıyorsun.",
    "Ты всегда так делаешь."
   ]
  ]
 },
 {
  "id": 146,
  "guide": true,
  "section": "B1",
  "code": "B1 ✓",
  "level": "B1",
  "title": "B1 пройден: советы и практика",
  "desc": "B1 — уровень, на котором многие застревают: грамматика знакома, но речь ещё не свободная.",
  "duration": "3 мин",
  "requires": 145,
  "content": "<p>B1 — уровень, на котором многие застревают: грамматика знакома, но речь ещё не свободная. Чтобы выйти из этого застоя, нужно увеличить объём практики и разнообразить её.</p><ol class=\"guide-steps\"><li>1. <strong>Каждый день тренируйте причастия.</strong> Напишите 10 предложений с кыргызским «-ган» (или с русским «который») и переведите каждое на турецкий. Каждый раз выбирайте <code class=\"sfx\">-(y)An</code> или <code class=\"sfx\">-DIK</code> и объясняйте себе, почему (проверочный вопрос из B1.8).</li><li>2. <strong>Читайте и отмечайте.</strong> Читайте адаптированные новости, короткие рассказы или книги для подростков. Находите в тексте причастия и сложные времена и отмечайте их цветной ручкой.</li><li>3. <strong>Пересказывайте.</strong> Перескажите прочитанную или увиденную историю косвенной речью: «...-DIğInI söyledi», «...-mIş». Это одновременно закрепляет темы B1.4, B1.9 и B1.10.</li><li>4. <strong>Используйте «теневое повторение» (shadowing).</strong> Слушайте короткое аудио и повторяйте за диктором с отставанием в 1–2 секунды. Этот метод улучшает произношение и темп речи.</li><li>5. <strong>Раз в неделю пишите текст.</strong> Напишите текст на 150–200 слов: о прошлом опыте (<code class=\"sfx\">-mIştI</code>, <code class=\"sfx\">-(A/I)rdI</code>), о своём мнении (bence, <code class=\"sfx\">-DIğI için</code>), о желаниях (keşke). Попросите преподавателя или друга, говорящего по-турецки, проверить его.</li><li>6. <strong>Смотрите сериалы с турецкими субтитрами.</strong> Из каждой серии выписывайте в тетрадь 5 предложений на пройденные темы. Живые предложения запоминаются лучше правил.</li><li>7. <strong>Найдите партнёра по языковому обмену.</strong> Он помогает вам с турецким, а вы ему — с языком, который знаете. Даже два разговора в неделю по полчаса дают большой результат.</li><li>8. <strong>Проверяйте типичные ошибки кыргызоязычных.</strong> Путаница <code class=\"sfx\">-(y)An</code> и <code class=\"sfx\">-DIK</code>; кыргызский падеж вместо турецкого (A2.17); дословный перевод «-гым келет»; отрицательный глагол с ne ... ne.</li></ol><p><strong>Проверьте себя.</strong> Если отметили все пункты, переходите к B2. Причастия (B1.7–B1.9) должны быть особенно уверенными: многие конструкции B2 опираются на них.</p><ul class=\"guide-checklist\"><li><label><input type=\"checkbox\" data-guide-check=\"g146-1\"><span>Могу рассказать о своих детских привычках (<code class=\"sfx\">-(A/I)rdI</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g146-2\"><span>Могу показать, какое из двух прошлых событий произошло раньше (<code class=\"sfx\">-mIştI</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g146-3\"><span>Могу фантазировать и сожалеть: «если бы я был богат…», «если бы я знал…» (<code class=\"sfx\">-sA</code>, <code class=\"sfx\">-sAydI</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g146-4\"><span>Могу правильно сказать «книга, которую я читал» и «человек, читающий книгу» (<code class=\"sfx\">-DIK</code>, <code class=\"sfx\">-(y)An</code>).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g146-5\"><span>Могу передать чужие слова, вопрос и распоряжение (косвенная речь).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g146-6\"><span>Могу использовать страдательный и понудительный залоги (yapıldı, yaptırdım).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g146-7\"><span>Могу выразить предположение с разной степенью уверенности (<code class=\"sfx\">-(y)Abilir</code>, <code class=\"sfx\">-DIr</code>, <code class=\"sfx\">-mAlI</code>).</span></label></li></ul>",
  "examples": []
 },
 {
  "id": 147,
  "guide": true,
  "section": "B2",
  "code": "B2.1",
  "level": "B2",
  "title": "Возвратный и взаимный залоги: -In, -Iş, birbiri",
  "desc": "Чтобы сказать, что человек совершает действие над собой («умылся», «оделся») или что люди совершают его друг с другом («увиделись», «договорились»).",
  "duration": "5 мин",
  "requires": null,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы сказать, что человек совершает действие над собой («умылся», «оделся») или что люди совершают его друг с другом («увиделись», «договорились»).</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип</th><th>Формула</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Возвратный (Dönüşlü)</td><td>Глагол + <code class=\"sfx\">-(I)n</code></td><td>yıka → yıka<strong>n</strong>, giy → giy<strong>in</strong>, hazırla → hazırla<strong>n</strong>, sev → sev<strong>in</strong></td><td>мыться, одеваться, готовиться, радоваться</td></tr><tr><td>Взаимный (İşteş)</td><td>Глагол + <code class=\"sfx\">-(I)ş</code></td><td>gör → gör<strong>üş</strong>, anla → anla<strong>ş</strong>, selamla → selamla<strong>ş</strong>, kucakla → kucakla<strong>ş</strong></td><td>видеться, договориться, поздороваться, обняться</td></tr><tr><td>Друг друга</td><td>birbiri + притяж. аффикс + падеж</td><td>birbirimizi, birbirinize, birbirleriyle</td><td>друг друга (мы), друг другу (вы), друг с другом (они)</td></tr></tbody></table></div><p>Суффикс взаимного залога показывает и то, что действие совершают вместе несколько участников: Kuşlar ötüşüyor. — Птицы щебечут наперебой.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> возвратный залог «-ын» (жуун, кийин, даярдан) и взаимный залог «-ыш» (көрүш, учураш, кучакташ). Совпадает напрямую!</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sabah kalkıp yıkandım ve giyindim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sabah kalkıp yıkandım ve giyindim.</strong><span>Утром я встал, умылся и оделся.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sınava iyi hazırlandın mı?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sınava iyi hazırlandın mı?</strong><span>Ты хорошо подготовился к экзамену?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yarın görüşürüz!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yarın görüşürüz!</strong><span>Увидимся завтра!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Fiyat konusunda anlaştık.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Fiyat konusunda anlaştık.</strong><span>Мы договорились о цене.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Komşular her zaman yardımlaşır.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Komşular her zaman yardımlaşır.</strong><span>Соседи всегда помогают друг другу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Uzun zamandır birbirimizi görmedik.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Uzun zamandır birbirimizi görmedik.</strong><span>Мы давно не виделись.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Суффикс возвратного залога (<code class=\"sfx\">-In</code>) похож на суффикс страдательного (B1.14). Значение понятно из предложения: Ali yıkandı — Али помылся.</li><li>görüşmek значит не только «видеться», но и «встречаться, беседовать»: Müdürle görüştüm. — Я побеседовал с директором.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-In</code> = кыргызское «-ын» (giyindim — я оделся); <code class=\"sfx\">-Iş</code> = кыргызское «-ыш» (görüştük — мы увиделись).</div>",
  "examples": [
   [
    "Sabah kalkıp yıkandım ve giyindim.",
    "Утром я встал, умылся и оделся."
   ],
   [
    "Sınava iyi hazırlandın mı?",
    "Ты хорошо подготовился к экзамену?"
   ],
   [
    "Yarın görüşürüz!",
    "Увидимся завтра!"
   ],
   [
    "Fiyat konusunda anlaştık.",
    "Мы договорились о цене."
   ],
   [
    "Komşular her zaman yardımlaşır.",
    "Соседи всегда помогают друг другу."
   ],
   [
    "Uzun zamandır birbirimizi görmedik.",
    "Мы давно не виделись."
   ],
   [
    "yıka → yıkan, giy → giyin, hazırla → hazırlan, sev → sevin",
    "мыться, одеваться, готовиться, радоваться"
   ],
   [
    "gör → görüş, anla → anlaş, selamla → selamlaş, kucakla → kucaklaş",
    "видеться, договориться, поздороваться, обняться"
   ],
   [
    "birbirimizi, birbirinize, birbirleriyle",
    "друг друга (мы), друг другу (вы), друг с другом (они)"
   ]
  ]
 },
 {
  "id": 148,
  "guide": true,
  "section": "B2",
  "code": "B2.2",
  "level": "B2",
  "title": "Составные глаголы: -(y)Iver, -(y)Adur, -(y)Akal, -(y)Agel, -(y)Ayaz",
  "desc": "Чтобы одним суффиксом передать характер действия: быстро, внезапно, продолжительно, почти.",
  "duration": "5 мин",
  "requires": 147,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы одним суффиксом передать характер действия: быстро, внезапно, продолжительно, почти. Такие глаголы делают речь живой и естественной.</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-(y)A</code> или <code class=\"sfx\">-(y)I</code> + вспомогательный глагол (ver, dur, kal, gel, yaz) + время + лицо. Всё пишется слитно.</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td><code class=\"sfx\">-(y)Iver</code></td><td>быстро, легко, «возьми да …»; внезапно</td><td>Şu kapıyı açıver.</td><td>Открой-ка вон ту дверь.</td></tr><tr><td><code class=\"sfx\">-(y)Adur</code></td><td>пока продолжай, «… пока»</td><td>Sen oturadur, ben hemen geliyorum.</td><td>Ты пока посиди, я сейчас приду.</td></tr><tr><td><code class=\"sfx\">-(y)Akal</code></td><td>внезапно застыть в каком-то состоянии</td><td>Haberi duyunca donakaldı. Uyuyakalmışım.</td><td>Услышав новость, он оцепенел. Я, оказывается, заснул.</td></tr><tr><td><code class=\"sfx\">-(y)Agel</code></td><td>длиться издавна</td><td>yüzyıllardır süregelen bir gelenek</td><td>традиция, которая живёт веками</td></tr><tr><td><code class=\"sfx\">-(y)Ayaz</code></td><td>чуть не …</td><td>Merdivenden düşeyazdım.</td><td>Я чуть не упал с лестницы.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ып кой», «-а тур», «-ып кал», «-ып кел», «-а жаздоо». Построение почти одинаковое: düşeyazdım — жыгыла жаздым (чуть не упал).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bana bir bardak su veriver.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bana bir bardak su veriver.</strong><span>Дай-ка мне стакан воды.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dün gece televizyonun karşısında uyuyakalmışım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dün gece televizyonun karşısında uyuyakalmışım.</strong><span>Вчера вечером я, оказывается, заснул перед телевизором.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Siz başlayadurun, ben beş dakikaya geliyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Siz başlayadurun, ben beş dakikaya geliyorum.</strong><span>Вы пока начинайте, я приду через пять минут.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Az kalsın otobüsü kaçırıyordum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Az kalsın otobüsü kaçırıyordum.</strong><span>Я чуть не опоздал на автобус.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu, atalarımızdan beri süregelen bir gelenek.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu, atalarımızdan beri süregelen bir gelenek.</strong><span>Это традиция, которая идёт ещё от наших предков.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li><code class=\"sfx\">-(y)Ayaz</code> в современном языке редок. Вместо него обычно используют az kalsın + <code class=\"sfx\">-(I)yordu</code>: Az kalsın düşüyordum. — Я чуть не упал.</li><li><code class=\"sfx\">-(y)Iver</code> иногда значит «внезапно, неожиданно»: Kapıdan içeri giriverdi. — Он вдруг вошёл в дверь.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)Iver</code> = «возьми да …» (кырг. «-ып кой»), <code class=\"sfx\">-(y)Adur</code> = «пока …» («-а тур»), <code class=\"sfx\">-(y)Akal</code> = «застыть, нечаянно заснуть» («-ып кал»), <code class=\"sfx\">-(y)Agel</code> = «издавна» («-ып кел»), <code class=\"sfx\">-(y)Ayaz</code> = «чуть не» («-а жаздоо»).</div>",
  "examples": [
   [
    "Bana bir bardak su veriver.",
    "Дай-ка мне стакан воды."
   ],
   [
    "Dün gece televizyonun karşısında uyuyakalmışım.",
    "Вчера вечером я, оказывается, заснул перед телевизором."
   ],
   [
    "Siz başlayadurun, ben beş dakikaya geliyorum.",
    "Вы пока начинайте, я приду через пять минут."
   ],
   [
    "Az kalsın otobüsü kaçırıyordum.",
    "Я чуть не опоздал на автобус."
   ],
   [
    "Bu, atalarımızdan beri süregelen bir gelenek.",
    "Это традиция, которая идёт ещё от наших предков."
   ],
   [
    "Şu kapıyı açıver.",
    "Открой-ка вон ту дверь."
   ],
   [
    "Sen oturadur, ben hemen geliyorum.",
    "Ты пока посиди, я сейчас приду."
   ],
   [
    "Haberi duyunca donakaldı. Uyuyakalmışım.",
    "Услышав новость, он оцепенел. Я, оказывается, заснул."
   ],
   [
    "yüzyıllardır süregelen bir gelenek",
    "традиция, которая живёт веками"
   ],
   [
    "Merdivenden düşeyazdım.",
    "Я чуть не упал с лестницы."
   ]
  ]
 },
 {
  "id": 149,
  "guide": true,
  "section": "B2",
  "code": "B2.3",
  "level": "B2",
  "title": "Причастие 3: -mIş, -(A/I)r, -mAz в роли прилагательных",
  "desc": "Чтобы понимать устойчивые сочетания, литературные и официальные тексты: «варёная курица», «проточная вода», «незабываемый день».",
  "duration": "5 мин",
  "requires": 148,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы понимать устойчивые сочетания, литературные и официальные тексты: «варёная курица», «проточная вода», «незабываемый день».</p><div class=\"rule-box guide-formula\"><strong>Формула:</strong> Глагол + <code class=\"sfx\">-mIş</code> / <code class=\"sfx\">-(A/I)r</code> / <code class=\"sfx\">-mAz</code> / <code class=\"sfx\">-(y)AcAK</code> + существительное</div><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td><code class=\"sfx\">-mIş</code></td><td>состояние после завершённого действия</td><td>pişmiş tavuk, haşlanmış yumurta, kurutulmuş meyve</td><td>приготовленная курица, варёное яйцо, сушёные фрукты</td></tr><tr><td><code class=\"sfx\">-(A/I)r</code></td><td>постоянное свойство</td><td>akar su, yanar dağ, döner kapı</td><td>проточная вода, вулкан, вращающаяся дверь</td></tr><tr><td><code class=\"sfx\">-mAz</code></td><td>невозможность, «не-…аемый»</td><td>unutulmaz anı, okunmaz yazı, çıkmaz sokak</td><td>незабываемое воспоминание, неразборчивый почерк, тупик</td></tr><tr><td><code class=\"sfx\">-(y)AcAK</code></td><td>будущее; иногда существительное</td><td>gelecek hafta, içecek, yiyecek</td><td>следующая неделя, напиток, еда</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ган», «-ар», «-бас / -гыс»: бышкан (сварившийся), агар суу (проточная вода), жанар тоо (вулкан), өлбөс (бессмертный), унутулгус (незабываемый).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Haşlanmış yumurta sever misin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Haşlanmış yumurta sever misin?</strong><span>Ты любишь варёные яйца?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"O gün hayatımın en unutulmaz günüydü.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">O gün hayatımın en unutulmaz günüydü.</strong><span>Тот день был самым незабываемым днём в моей жизни.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Dikkat, burası çıkmaz sokak.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Dikkat, burası çıkmaz sokak.</strong><span>Осторожно, здесь тупик.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Gelecek ay tatile çıkıyoruz.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Gelecek ay tatile çıkıyoruz.</strong><span>В следующем месяце мы уходим в отпуск.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> большинство этих форм запоминаются как готовые сочетания: их нельзя свободно присоединять к любому глаголу. Самое употребительное общее причастие — <code class=\"sfx\">-(y)An</code> (B1.7).</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mIş</code> = результат действия (варёный, сушёный), <code class=\"sfx\">-(A/I)r</code> = постоянное свойство, <code class=\"sfx\">-mAz</code> = «не-…аемый»: akar su — проточная вода, unutulmaz — незабываемый.</div>",
  "examples": [
   [
    "Haşlanmış yumurta sever misin?",
    "Ты любишь варёные яйца?"
   ],
   [
    "O gün hayatımın en unutulmaz günüydü.",
    "Тот день был самым незабываемым днём в моей жизни."
   ],
   [
    "Dikkat, burası çıkmaz sokak.",
    "Осторожно, здесь тупик."
   ],
   [
    "Gelecek ay tatile çıkıyoruz.",
    "В следующем месяце мы уходим в отпуск."
   ],
   [
    "pişmiş tavuk, haşlanmış yumurta, kurutulmuş meyve",
    "приготовленная курица, варёное яйцо, сушёные фрукты"
   ],
   [
    "akar su, yanar dağ, döner kapı",
    "проточная вода, вулкан, вращающаяся дверь"
   ],
   [
    "unutulmaz anı, okunmaz yazı, çıkmaz sokak",
    "незабываемое воспоминание, неразборчивый почерк, тупик"
   ],
   [
    "gelecek hafta, içecek, yiyecek",
    "следующая неделя, напиток, еда"
   ]
  ]
 },
 {
  "id": 150,
  "guide": true,
  "section": "B2",
  "code": "B2.4",
  "level": "B2",
  "title": "Сложные формы с olmak: -mIş olacak, -mIş olmalı, -mIş olabilir, -(y)AcAk olursa",
  "desc": "Чтобы точно сказать о действии, которое будет завершено к какому-то моменту в будущем («завтра в это время я уже закончу»), и о предположении насчёт…",
  "duration": "5 мин",
  "requires": 149,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы точно сказать о действии, которое будет завершено к какому-то моменту в будущем («завтра в это время я уже закончу»), и о предположении насчёт прошлого («он, должно быть, уже ушёл», «возможно, я забыл»).</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-mIş olacak</code> + лицо</td><td>действие будет уже завершено в будущем</td><td>Yarın bu saatte sınavı bitirmiş olacağım.</td><td>Завтра в это время я уже закончу экзамен.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mIş olmalı</code> + лицо</td><td>уверенное предположение о прошлом</td><td>Ali çoktan gitmiş olmalı.</td><td>Али, должно быть, давно ушёл.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mIş olabilir</code> + лицо</td><td>возможное предположение о прошлом</td><td>Anahtarı evde unutmuş olabilirim.</td><td>Возможно, я забыл ключ дома.</td></tr><tr><td>Глагол + <code class=\"sfx\">-(y)AcAk olursa</code> (личное окончание присоединяется к olursa)</td><td>если вдруг соберёшься …</td><td>Gelecek olursan haber ver.</td><td>Если надумаешь прийти, дай знать.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ган болом», «-са керек», «-ган болушу мүмкүн», «-а турган болсо». Совпадает напрямую.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Biz oraya vardığımızda film başlamış olacak.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Biz oraya vardığımızda film başlamış olacak.</strong><span>Когда мы доберёмся туда, фильм уже начнётся.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Işıklar kapalı, herkes uyumuş olmalı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Işıklar kapalı, herkes uyumuş olmalı.</strong><span>Свет выключен — должно быть, все уже спят.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Mesajımı görmemiş olabilir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Mesajımı görmemiş olabilir.</strong><span>Возможно, он не увидел моё сообщение.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ayın sonuna kadar bu kitabı bitirmiş olacağım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ayın sonuna kadar bu kitabı bitirmiş olacağım.</strong><span>К концу месяца я дочитаю эту книгу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkiye&#x27;ye gelecek olursan bize de uğra.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkiye'ye gelecek olursan bize de uğra.</strong><span>Если надумаешь приехать в Турцию, заезжай и к нам.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> <code class=\"sfx\">-mAlI</code> выражает предположение о настоящем (Evde olmalı — он, должно быть, дома), а <code class=\"sfx\">-mIş olmalı</code> — о прошлом (Eve gitmiş olmalı — он, должно быть, ушёл домой).</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mIş olacak</code> = «к тому времени уже сделаю»; <code class=\"sfx\">-mIş olmalı</code> = «должно быть, уже сделал»; <code class=\"sfx\">-mIş olabilir</code> = «возможно, сделал».</div>",
  "examples": [
   [
    "Biz oraya vardığımızda film başlamış olacak.",
    "Когда мы доберёмся туда, фильм уже начнётся."
   ],
   [
    "Işıklar kapalı, herkes uyumuş olmalı.",
    "Свет выключен — должно быть, все уже спят."
   ],
   [
    "Mesajımı görmemiş olabilir.",
    "Возможно, он не увидел моё сообщение."
   ],
   [
    "Ayın sonuna kadar bu kitabı bitirmiş olacağım.",
    "К концу месяца я дочитаю эту книгу."
   ],
   [
    "Türkiye'ye gelecek olursan bize de uğra.",
    "Если надумаешь приехать в Турцию, заезжай и к нам."
   ],
   [
    "Yarın bu saatte sınavı bitirmiş olacağım.",
    "Завтра в это время я уже закончу экзамен."
   ],
   [
    "Ali çoktan gitmiş olmalı.",
    "Али, должно быть, давно ушёл."
   ],
   [
    "Anahtarı evde unutmuş olabilirim.",
    "Возможно, я забыл ключ дома."
   ],
   [
    "Gelecek olursan haber ver.",
    "Если надумаешь прийти, дай знать."
   ]
  ]
 },
 {
  "id": 151,
  "guide": true,
  "section": "B2",
  "code": "B2.5",
  "level": "B2",
  "title": "Противопоставление 2: -DIğI halde, -mAklA birlikte, ne kadar ... -sA da, oysa",
  "desc": "Чтобы, помимо rağmen из B1, по-разному выражать значения «хотя и …», «при том что …», «как бы ни …».",
  "duration": "5 мин",
  "requires": 150,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы, помимо rağmen из B1, по-разному выражать значения «хотя и …», «при том что …», «как бы ни …». Эти формы очень нужны в письменной речи и в дискуссиях.</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Употребление</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + halde</td><td>«хотя, при том что», часто с упрёком</td><td>Bildiği halde söylemedi.</td><td>Он знал, но не сказал.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mAklA birlikte</code></td><td>официально, «хотя и …»</td><td>Pahalı olmakla birlikte kaliteli.</td><td>Хотя и дорогой, зато качественный.</td></tr><tr><td>ne kadar + Глагол + <code class=\"sfx\">-sA</code> + лицо + da</td><td>«как бы ни …»</td><td>Ne kadar çalışsam da yetişemiyorum.</td><td>Как бы я ни старался, не успеваю.</td></tr><tr><td>Глагол + <code class=\"sfx\">-sA</code> + лицо + dahi</td><td>официальный вариант <code class=\"sfx\">-sA bile</code></td><td>Kaybetsek dahi denemeliyiz.</td><td>Даже если проиграем, мы должны попытаться.</td></tr><tr><td>buna rağmen / yine de</td><td>«несмотря на это» (союз)</td><td>Yorgundu, yine de geldi.</td><td>Он устал, но всё равно пришёл.</td></tr><tr><td>oysa / hâlbuki</td><td>«а между тем, а на самом деле»</td><td>Gelirim dedi, oysa gelmedi.</td><td>Сказал, что придёт, а сам не пришёл.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ып туруп» (хотя и), «-ганы менен» (хотя и), «канчалык ...са да» (как бы ни), «ошого карабастан» (несмотря на это), «ал эми» (а).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Saat geç olduğu halde hâlâ çalışıyor.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Saat geç olduğu halde hâlâ çalışıyor.</strong><span>Хотя уже поздно, он всё ещё работает.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yağmur yağdığı halde şemsiye almamışsın.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yağmur yağdığı halde şemsiye almamışsın.</strong><span>Идёт дождь, а ты, оказывается, не взял зонт.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Teklif cazip olmakla birlikte riskli.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Teklif cazip olmakla birlikte riskli.</strong><span>Предложение хоть и заманчивое, но рискованное.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ne kadar uğraşsam da bu sorunu çözemedim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ne kadar uğraşsam da bu sorunu çözemedim.</strong><span>Как я ни старался, не смог решить эту проблему.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Herkes onu haklı sanıyordu, oysa yanılıyordu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Herkes onu haklı sanıyordu, oysa yanılıyordu.</strong><span>Все считали его правым, а на самом деле он ошибался.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> <code class=\"sfx\">-DIğI halde</code> часто содержит упрёк: «мог (знал), но не сделал».</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-DIğI halde</code> = «хотя, при том что»; <code class=\"sfx\">-mAklA birlikte</code> = «хотя и»; ne kadar ... <code class=\"sfx\">-sA da</code> = «как бы ни …».</div>",
  "examples": [
   [
    "Saat geç olduğu halde hâlâ çalışıyor.",
    "Хотя уже поздно, он всё ещё работает."
   ],
   [
    "Yağmur yağdığı halde şemsiye almamışsın.",
    "Идёт дождь, а ты, оказывается, не взял зонт."
   ],
   [
    "Teklif cazip olmakla birlikte riskli.",
    "Предложение хоть и заманчивое, но рискованное."
   ],
   [
    "Ne kadar uğraşsam da bu sorunu çözemedim.",
    "Как я ни старался, не смог решить эту проблему."
   ],
   [
    "Herkes onu haklı sanıyordu, oysa yanılıyordu.",
    "Все считали его правым, а на самом деле он ошибался."
   ],
   [
    "Bildiği halde söylemedi.",
    "Он знал, но не сказал."
   ],
   [
    "Pahalı olmakla birlikte kaliteli.",
    "Хотя и дорогой, зато качественный."
   ],
   [
    "Ne kadar çalışsam da yetişemiyorum.",
    "Как бы я ни старался, не успеваю."
   ],
   [
    "Kaybetsek dahi denemeliyiz.",
    "Даже если проиграем, мы должны попытаться."
   ],
   [
    "Yorgundu, yine de geldi.",
    "Он устал, но всё равно пришёл."
   ],
   [
    "Gelirim dedi, oysa gelmedi.",
    "Сказал, что придёт, а сам не пришёл."
   ]
  ]
 },
 {
  "id": 152,
  "guide": true,
  "section": "B2",
  "code": "B2.6",
  "level": "B2",
  "title": "Вместо и предпочтение: -(y)AcAğInA, -mAk yerine, -mAktAnsA, -DIğIndAn daha",
  "desc": "Чтобы выразить выбор и сравнение: «вместо того чтобы …», «чем …, лучше …», «даже …, чем я думал».",
  "duration": "5 мин",
  "requires": 151,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выразить выбор и сравнение: «вместо того чтобы …», «чем …, лучше …», «даже …, чем я думал».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-(y)AcAğI</code> + притяж. аффикс + <code class=\"sfx\">-(n)A</code></td><td>вместо (часто с упрёком)</td><td>Ders çalışacağına telefonla oynuyorsun.</td><td>Вместо того чтобы заниматься, ты сидишь в телефоне.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mAk yerine</code></td><td>вместо (нейтрально)</td><td>Taksiye binmek yerine yürüdük.</td><td>Вместо того чтобы взять такси, мы пошли пешком.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mAktAnsA</code></td><td>чем …, лучше (предпочтение)</td><td>Evde oturmaktansa dışarı çıkalım.</td><td>Чем сидеть дома, давай лучше выйдем на улицу.</td></tr><tr><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + <code class=\"sfx\">-DAn</code> (daha)</td><td>чем … (сравнение)</td><td>Sınav düşündüğümden daha kolaydı.</td><td>Экзамен оказался легче, чем я думал.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-уунун ордуна» (вместо того чтобы), «-гандан көрө» (чем …, лучше), «-гандан да» (даже …, чем).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Şikâyet edeceğine bir çözüm bul.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Şikâyet edeceğine bir çözüm bul.</strong><span>Вместо того чтобы жаловаться, найди решение.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kitap okumak yerine film izledim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kitap okumak yerine film izledim.</strong><span>Вместо того чтобы читать книгу, я посмотрел фильм.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ona yalvarmaktansa aç kalırım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ona yalvarmaktansa aç kalırım.</strong><span>Чем его умолять, лучше останусь голодным.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkçe, sandığımdan daha kolay çıktı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkçe, sandığımdan daha kolay çıktı.</strong><span>Турецкий оказался легче, чем я думал.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Film beklediğimizden çok daha uzundu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Film beklediğimizden çok daha uzundu.</strong><span>Фильм оказался гораздо длиннее, чем мы ожидали.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> <code class=\"sfx\">-(y)AcAğInA</code> обычно выражает недовольство: «почему ты делаешь это вместо того, чтобы …?». Для нейтрального высказывания используйте <code class=\"sfx\">-mAk yerine</code>.</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)AcAğInA</code> / <code class=\"sfx\">-mAk yerine</code> = «вместо того чтобы»; <code class=\"sfx\">-mAktAnsA</code> = «чем …, лучше»; <code class=\"sfx\">-DIğIndAn daha</code> = «чем (думал, ожидал)».</div>",
  "examples": [
   [
    "Şikâyet edeceğine bir çözüm bul.",
    "Вместо того чтобы жаловаться, найди решение."
   ],
   [
    "Kitap okumak yerine film izledim.",
    "Вместо того чтобы читать книгу, я посмотрел фильм."
   ],
   [
    "Ona yalvarmaktansa aç kalırım.",
    "Чем его умолять, лучше останусь голодным."
   ],
   [
    "Türkçe, sandığımdan daha kolay çıktı.",
    "Турецкий оказался легче, чем я думал."
   ],
   [
    "Film beklediğimizden çok daha uzundu.",
    "Фильм оказался гораздо длиннее, чем мы ожидали."
   ],
   [
    "Ders çalışacağına telefonla oynuyorsun.",
    "Вместо того чтобы заниматься, ты сидишь в телефоне."
   ],
   [
    "Taksiye binmek yerine yürüdük.",
    "Вместо того чтобы взять такси, мы пошли пешком."
   ],
   [
    "Evde oturmaktansa dışarı çıkalım.",
    "Чем сидеть дома, давай лучше выйдем на улицу."
   ],
   [
    "Sınav düşündüğümden daha kolaydı.",
    "Экзамен оказался легче, чем я думал."
   ]
  ]
 },
 {
  "id": 153,
  "guide": true,
  "section": "B2",
  "code": "B2.7",
  "level": "B2",
  "title": "Сложные условия: -DIğI takdirde, -mAsI halinde, -DIğI sürece, -mAdIkçA, ister ... ister, ne ... -sA",
  "desc": "Чтобы точно и официально выражать условие: «в случае если …», «пока …», «пока не …», «что бы ни …».",
  "duration": "6 мин",
  "requires": 152,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы точно и официально выражать условие: «в случае если …», «пока …», «пока не …», «что бы ни …». Эти формы часто встречаются в правилах, договорах и официальных объявлениях.</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + takdirde</td><td>в случае если (официальное <code class=\"sfx\">-sA</code>)</td><td>Geç kaldığınız takdirde sınava alınmazsınız.</td><td>В случае опоздания вы не будете допущены к экзамену.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mA</code> + притяж. аффикс + halinde</td><td>в случае (официально)</td><td>Yangın çıkması halinde asansörü kullanmayın.</td><td>В случае пожара не пользуйтесь лифтом.</td></tr><tr><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + sürece</td><td>пока, до тех пор пока</td><td>Kurallara uyduğun sürece sorun yok.</td><td>Пока ты соблюдаешь правила, проблем нет.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mAdIkçA</code></td><td>пока не …</td><td>Çalışmadıkça başaramazsın.</td><td>Пока не будешь трудиться, не добьёшься успеха.</td></tr><tr><td>ister + повелительное + ister + повелительное</td><td>хочешь …, хочешь нет</td><td>İster gel ister gelme.</td><td>Хочешь — приходи, хочешь — нет (решай сам).</td></tr><tr><td>вопросительное слово + <code class=\"sfx\">-sA</code> + тот же глагол в повелительной форме</td><td>кто / что / куда бы ни …</td><td>Ne olursa olsun. Nereye gidersen git.</td><td>Что бы ни случилось. Куда бы ты ни пошёл.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ган учурда» (в случае), «-са эле» (лишь бы), «-мейинче» (пока не), «...са да, ...бесе да» (хоть …, хоть нет), «эмне болсо да» (что бы ни было).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ürünü beğenmemeniz halinde paranız iade edilir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ürünü beğenmemeniz halinde paranız iade edilir.</strong><span>Если товар вам не понравится, деньги будут возвращены.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ben yaşadığım sürece bu ev satılmayacak.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ben yaşadığım sürece bu ev satılmayacak.</strong><span>Пока я жив, этот дом не будет продан.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Söz vermedikçe gitmene izin vermem.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Söz vermedikçe gitmene izin vermem.</strong><span>Пока не дашь слово, я тебя не отпущу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ne olursa olsun pes etme.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ne olursa olsun pes etme.</strong><span>Что бы ни случилось, не сдавайся.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"İster otobüsle ister metroyla gel, yarım saat sürer.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">İster otobüsle ister metroyla gel, yarım saat sürer.</strong><span>Хоть на автобусе, хоть на метро — дорога займёт полчаса.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>takdirde и halinde — официальные формы. В повседневной речи их можно заменить на <code class=\"sfx\">-(A/I)rsA</code> (A2.21).</li><li>В конструкции ne ... <code class=\"sfx\">-sA</code> тот же глагол повторяется второй раз в повелительной форме: Ne yaparsan yap — что бы ты ни делал.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-DIğI takdirde</code> / <code class=\"sfx\">-mAsI halinde</code> = «в случае если»; <code class=\"sfx\">-DIğI sürece</code> = «пока, до тех пор пока»; <code class=\"sfx\">-mAdIkçA</code> = «пока не»; ne ... <code class=\"sfx\">-sA</code> = «что бы ни …».</div>",
  "examples": [
   [
    "Ürünü beğenmemeniz halinde paranız iade edilir.",
    "Если товар вам не понравится, деньги будут возвращены."
   ],
   [
    "Ben yaşadığım sürece bu ev satılmayacak.",
    "Пока я жив, этот дом не будет продан."
   ],
   [
    "Söz vermedikçe gitmene izin vermem.",
    "Пока не дашь слово, я тебя не отпущу."
   ],
   [
    "Ne olursa olsun pes etme.",
    "Что бы ни случилось, не сдавайся."
   ],
   [
    "İster otobüsle ister metroyla gel, yarım saat sürer.",
    "Хоть на автобусе, хоть на метро — дорога займёт полчаса."
   ],
   [
    "Geç kaldığınız takdirde sınava alınmazsınız.",
    "В случае опоздания вы не будете допущены к экзамену."
   ],
   [
    "Yangın çıkması halinde asansörü kullanmayın.",
    "В случае пожара не пользуйтесь лифтом."
   ],
   [
    "Kurallara uyduğun sürece sorun yok.",
    "Пока ты соблюдаешь правила, проблем нет."
   ],
   [
    "Çalışmadıkça başaramazsın.",
    "Пока не будешь трудиться, не добьёшься успеха."
   ],
   [
    "İster gel ister gelme.",
    "Хочешь — приходи, хочешь — нет (решай сам)."
   ],
   [
    "Ne olursa olsun. Nereye gidersen git.",
    "Что бы ни случилось. Куда бы ты ни пошёл."
   ]
  ]
 },
 {
  "id": 154,
  "guide": true,
  "section": "B2",
  "code": "B2.8",
  "level": "B2",
  "title": "Время 3: -(A/I)r -mAz, -mAsIylA, -DIğI sırada, -mAk üzere",
  "desc": "Чтобы передавать точные временные значения: «как только …», «в тот момент, когда …», «вот-вот …».",
  "duration": "5 мин",
  "requires": 153,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы передавать точные временные значения: «как только …», «в тот момент, когда …», «вот-вот …».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-(A/I)r</code> + тот же Глагол + <code class=\"sfx\">-mAz</code></td><td>как только (сразу)</td><td>Eve gelir gelmez uyudu.</td><td>Как только пришёл домой, сразу уснул.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mA</code> + притяж. аффикс + <code class=\"sfx\">-(y)lA</code></td><td>с …, как только (официально)</td><td>Güneşin doğmasıyla yola çıktık.</td><td>С восходом солнца мы отправились в путь.</td></tr><tr><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + sırada</td><td>как раз в тот момент, когда</td><td>Ben duş aldığım sırada telefon çaldı.</td><td>Как раз когда я принимал душ, зазвонил телефон.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mAk üzere</code> + лицо</td><td>вот-вот …</td><td>Tren kalkmak üzere.</td><td>Поезд вот-вот отправится.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mAk üzere</code></td><td>с целью (официально)</td><td>Toplantıya katılmak üzere Ankara'ya gitti.</td><td>Он поехал в Анкару, чтобы принять участие в собрании.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ары менен» (как только), «-ган замат» (тотчас как), «-ып жатканда» (когда как раз …), «-ганы турат» (вот-вот).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Haberi duyar duymaz annesini aradı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Haberi duyar duymaz annesini aradı.</strong><span>Как только он услышал новость, сразу позвонил маме.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Mezun olur olmaz iş buldu.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Mezun olur olmaz iş buldu.</strong><span>Сразу после выпуска он нашёл работу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yaz tatilinin başlamasıyla şehir boşaldı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yaz tatilinin başlamasıyla şehir boşaldı.</strong><span>С началом летних каникул город опустел.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Film başlamak üzere, çabuk gel!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Film başlamak üzere, çabuk gel!</strong><span>Фильм вот-вот начнётся, иди скорее!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Tam çıkmak üzereyken misafir geldi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Tam çıkmak üzereyken misafir geldi.</strong><span>Как раз когда я собирался уходить, пришёл гость.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> в конструкции <code class=\"sfx\">-(A/I)r -mAz</code> глагол повторяется дважды: сначала в утвердительной, потом в отрицательной форме. Личное окончание не добавляется.</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(A/I)r -mAz</code> = «как только»; <code class=\"sfx\">-DIğI sırada</code> = «в тот момент, когда»; <code class=\"sfx\">-mAk üzere</code> = «вот-вот».</div>",
  "examples": [
   [
    "Haberi duyar duymaz annesini aradı.",
    "Как только он услышал новость, сразу позвонил маме."
   ],
   [
    "Mezun olur olmaz iş buldu.",
    "Сразу после выпуска он нашёл работу."
   ],
   [
    "Yaz tatilinin başlamasıyla şehir boşaldı.",
    "С началом летних каникул город опустел."
   ],
   [
    "Film başlamak üzere, çabuk gel!",
    "Фильм вот-вот начнётся, иди скорее!"
   ],
   [
    "Tam çıkmak üzereyken misafir geldi.",
    "Как раз когда я собирался уходить, пришёл гость."
   ],
   [
    "Eve gelir gelmez uyudu.",
    "Как только пришёл домой, сразу уснул."
   ],
   [
    "Güneşin doğmasıyla yola çıktık.",
    "С восходом солнца мы отправились в путь."
   ],
   [
    "Ben duş aldığım sırada telefon çaldı.",
    "Как раз когда я принимал душ, зазвонил телефон."
   ],
   [
    "Tren kalkmak üzere.",
    "Поезд вот-вот отправится."
   ],
   [
    "Toplantıya katılmak üzere Ankara'ya gitti.",
    "Он поехал в Анкару, чтобы принять участие в собрании."
   ]
  ]
 },
 {
  "id": 155,
  "guide": true,
  "section": "B2",
  "code": "B2.9",
  "level": "B2",
  "title": "Деепричастные формы: -(y)A -(y)A, -(y)AsIyA, -mIşçAsInA, -DIğIncA",
  "desc": "Чтобы образно и точно сказать, как и в какой степени совершается действие: «плакал-плакал», «вдоволь», «словно всё знает», «насколько хватит сил».",
  "duration": "5 мин",
  "requires": 154,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы образно и точно сказать, как и в какой степени совершается действие: «плакал-плакал», «вдоволь», «словно всё знает», «насколько хватит сил».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-(y)A</code> + тот же Глагол + <code class=\"sfx\">-(y)A</code></td><td>снова и снова, долго</td><td>Çocuk ağlaya ağlaya uyudu.</td><td>Ребёнок плакал-плакал и уснул.</td></tr><tr><td>Глагол + <code class=\"sfx\">-(y)AsIyA</code></td><td>вволю, до предела</td><td>Doyasıya eğlendik.</td><td>Мы веселились вволю.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mIş</code> + лицо + <code class=\"sfx\">-çAsInA</code></td><td>словно, как будто (сильно, образно)</td><td>Her şeyi biliyormuşçasına konuşuyor.</td><td>Он говорит так, словно всё знает.</td></tr><tr><td>Слово + <code class=\"sfx\">-CAsInA</code></td><td>как …</td><td>delicesine sevmek</td><td>любить безумно</td></tr><tr><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + <code class=\"sfx\">-CA</code></td><td>насколько …, сколько …</td><td>Elimden geldiğince yardım ederim.</td><td>Помогу, насколько смогу.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ып-ып», «-гыча / -гончо», «-гандай», «-ишинче»: ыйлап-ыйлап (плакал-плакал), тойгончо (досыта), билгендей (словно зная), колумдан келишинче (насколько смогу).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Koşa koşa geldi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Koşa koşa geldi.</strong><span>Он прибежал бегом.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bile bile yanlış yaptın!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bile bile yanlış yaptın!</strong><span>Ты поступил неправильно, прекрасно всё понимая!</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Tatilde doyasıya dinlendik.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Tatilde doyasıya dinlendik.</strong><span>В отпуске мы вдоволь отдохнули.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hiçbir şey olmamışçasına gülümsedi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hiçbir şey olmamışçasına gülümsedi.</strong><span>Он улыбнулся, будто ничего не случилось.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Gücüm yettiğince çalışacağım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Gücüm yettiğince çalışacağım.</strong><span>Буду работать, сколько хватит сил.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Güle güle kullan!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Güle güle kullan!</strong><span>Пользуйся на здоровье! (говорят человеку, купившему новую вещь)</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Конструкция <code class=\"sfx\">-(y)A -(y)A</code> часто встречается в устойчивых выражениях: güle güle — говорят уходящему «счастливо!» (а сам уходящий говорит hoşça kal); bile bile — прекрасно зная.</li><li><code class=\"sfx\">-(y)AsIyA</code> в современном языке используется только в готовых выражениях: doyasıya (вдоволь), ölesiye (до смерти), bayılasıya (до обморока).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)A -(y)A</code> = повтор действия («плакал-плакал»); <code class=\"sfx\">-(y)AsIyA</code> = «вволю, до предела»; <code class=\"sfx\">-mIşçAsInA</code> = «словно, будто»; <code class=\"sfx\">-DIğIncA</code> = «насколько, сколько».</div>",
  "examples": [
   [
    "Koşa koşa geldi.",
    "Он прибежал бегом."
   ],
   [
    "Bile bile yanlış yaptın!",
    "Ты поступил неправильно, прекрасно всё понимая!"
   ],
   [
    "Tatilde doyasıya dinlendik.",
    "В отпуске мы вдоволь отдохнули."
   ],
   [
    "Hiçbir şey olmamışçasına gülümsedi.",
    "Он улыбнулся, будто ничего не случилось."
   ],
   [
    "Gücüm yettiğince çalışacağım.",
    "Буду работать, сколько хватит сил."
   ],
   [
    "Güle güle kullan!",
    "Пользуйся на здоровье! (говорят человеку, купившему новую вещь)"
   ],
   [
    "Çocuk ağlaya ağlaya uyudu.",
    "Ребёнок плакал-плакал и уснул."
   ],
   [
    "Doyasıya eğlendik.",
    "Мы веселились вволю."
   ],
   [
    "Her şeyi biliyormuşçasına konuşuyor.",
    "Он говорит так, словно всё знает."
   ],
   [
    "delicesine sevmek",
    "любить безумно"
   ],
   [
    "Elimden geldiğince yardım ederim.",
    "Помогу, насколько смогу."
   ]
  ]
 },
 {
  "id": 156,
  "guide": true,
  "section": "B2",
  "code": "B2.10",
  "level": "B2",
  "title": "Выражение степени: -(y)AcAk kadar, o kadar ... ki, öyle ... ki, -DIğI kadar",
  "desc": "Чтобы выразить степень и её результат: «я так устал, что …», «так …, что …».",
  "duration": "5 мин",
  "requires": 155,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выразить степень и её результат: «я так устал, что …», «так …, что …».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-(y)AcAk kadar</code> + прилагательное</td><td>настолько, что (степень)</td><td>Ayakta duramayacak kadar yorgundum.</td><td>Я так устал, что не мог стоять на ногах.</td></tr><tr><td>Глагол + <code class=\"sfx\">-(y)AcAk kadar</code> (достаточность)</td><td>достаточно, чтобы</td><td>Bu kitabı okuyacak kadar Türkçe biliyorum.</td><td>Я знаю турецкий достаточно, чтобы прочитать эту книгу.</td></tr><tr><td>o kadar + прилагательное + ki + результат</td><td>так …, что …</td><td>O kadar güzeldi ki gözlerime inanamadım.</td><td>Было так красиво, что я не поверил своим глазам.</td></tr><tr><td>öyle (bir) + существительное / прилагательное + ki + результат</td><td>такой …, что …</td><td>Öyle bir şarkı söyledi ki herkes ağladı.</td><td>Он спел такую песню, что все расплакались.</td></tr><tr><td>Глагол + <code class=\"sfx\">-DIğI</code> + притяж. аффикс + kadar</td><td>настолько, насколько …</td><td>Sandığın kadar zor değil.</td><td>Это не так трудно, как ты думаешь.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-а тургандай» (так, что), «-гудай» (достаточно, чтобы), «ушунчалык ...» (настолько), «-гандай» (так, как).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Para biriktirecek kadar kazanmıyorum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Para biriktirecek kadar kazanmıyorum.</strong><span>Я зарабатываю недостаточно, чтобы откладывать деньги.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hava o kadar soğuktu ki dışarı çıkamadık.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hava o kadar soğuktu ki dışarı çıkamadık.</strong><span>Было так холодно, что мы не смогли выйти на улицу.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Öyle yorgunum ki hemen uyuyabilirim.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Öyle yorgunum ki hemen uyuyabilirim.</strong><span>Я так устал, что могу сразу уснуть.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Türkçe, korktuğum kadar zor değilmiş.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Türkçe, korktuğum kadar zor değilmiş.</strong><span>Турецкий, оказывается, не такой трудный, как я боялся.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> в конструкции o kadar ... ki слово ki пишется раздельно. Оно связывает две части и вводит результат.</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)AcAk kadar</code> = «настолько, что»; o kadar ... ki = «так …, что …»; <code class=\"sfx\">-DIğI kadar</code> = «настолько, насколько».</div>",
  "examples": [
   [
    "Para biriktirecek kadar kazanmıyorum.",
    "Я зарабатываю недостаточно, чтобы откладывать деньги."
   ],
   [
    "Hava o kadar soğuktu ki dışarı çıkamadık.",
    "Было так холодно, что мы не смогли выйти на улицу."
   ],
   [
    "Öyle yorgunum ki hemen uyuyabilirim.",
    "Я так устал, что могу сразу уснуть."
   ],
   [
    "Türkçe, korktuğum kadar zor değilmiş.",
    "Турецкий, оказывается, не такой трудный, как я боялся."
   ],
   [
    "Ayakta duramayacak kadar yorgundum.",
    "Я так устал, что не мог стоять на ногах."
   ],
   [
    "Bu kitabı okuyacak kadar Türkçe biliyorum.",
    "Я знаю турецкий достаточно, чтобы прочитать эту книгу."
   ],
   [
    "O kadar güzeldi ki gözlerime inanamadım.",
    "Было так красиво, что я не поверил своим глазам."
   ],
   [
    "Öyle bir şarkı söyledi ki herkes ağladı.",
    "Он спел такую песню, что все расплакались."
   ],
   [
    "Sandığın kadar zor değil.",
    "Это не так трудно, как ты думаешь."
   ]
  ]
 },
 {
  "id": 157,
  "guide": true,
  "section": "B2",
  "code": "B2.11",
  "level": "B2",
  "title": "Внезапное желание: -(y)AsI gelmek, canı ... istemek",
  "desc": "Чтобы выразить внезапное желание, идущее изнутри: «мне захотелось плакать», «ничего не хочется делать».",
  "duration": "5 мин",
  "requires": 156,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выразить внезапное желание, идущее изнутри: «мне захотелось плакать», «ничего не хочется делать». Эта конструкция часто звучит в тёплой разговорной речи.</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-(y)AsI</code> + притяж. аффикс + gelmek</td><td>Gül<strong>esim</strong> geldi. Uyu<strong>yasım</strong> geliyor.</td><td>Мне захотелось смеяться. Мне хочется спать.</td></tr><tr><td>Глагол + <code class=\"sfx\">-(y)AsI</code> + притяж. аффикс + yok</td><td>Bugün hiç çalış<strong>asım</strong> yok.</td><td>Сегодня совсем не хочется работать.</td></tr><tr><td>canı + притяж. аффикс + (существительное или <code class=\"sfx\">-mAk</code>) + istemek</td><td>Canım dondurma istiyor.</td><td>Хочется мороженого.</td></tr></tbody></table></div><p><code class=\"sfx\">-(y)AsI</code> + притяжательный аффикс: gid<strong>esim</strong>, gid<strong>esin</strong>, gid<strong>esi</strong>, gid<strong>esimiz</strong>, gid<strong>esiniz</strong>, gid<strong>esileri</strong>.</p><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-гым келди», «-гың келди», «-гысы келди» (мне / тебе / ему захотелось). Полностью совпадает с кыргызской конструкцией!</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu haberi duyunca ağlayasım geldi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu haberi duyunca ağlayasım geldi.</strong><span>Когда я услышал эту новость, мне захотелось плакать.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Seni göresim geldi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Seni göresim geldi.</strong><span>Мне захотелось тебя увидеть.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Canım bir şeyler tatlı istiyor.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Canım bir şeyler tatlı istiyor.</strong><span>Хочется чего-нибудь сладкого.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bugün hiç ders çalışasım yok.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bugün hiç ders çalışasım yok.</strong><span>Сегодня совсем не хочется заниматься.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> <code class=\"sfx\">-(y)AsI gelmek</code> — внезапное чувство и разговорный стиль. Для обычного, обдуманного желания используется <code class=\"sfx\">-mAk istemek</code> (A2.8): Türkiye'de okumak istiyorum.</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-(y)AsI gelmek</code> = кыргызское «-гым келди» (внезапное желание); обычное желание = <code class=\"sfx\">-mAk istemek</code>.</div>",
  "examples": [
   [
    "Bu haberi duyunca ağlayasım geldi.",
    "Когда я услышал эту новость, мне захотелось плакать."
   ],
   [
    "Seni göresim geldi.",
    "Мне захотелось тебя увидеть."
   ],
   [
    "Canım bir şeyler tatlı istiyor.",
    "Хочется чего-нибудь сладкого."
   ],
   [
    "Bugün hiç ders çalışasım yok.",
    "Сегодня совсем не хочется заниматься."
   ],
   [
    "Gülesim geldi. Uyuyasım geliyor.",
    "Мне захотелось смеяться. Мне хочется спать."
   ],
   [
    "Bugün hiç çalışasım yok.",
    "Сегодня совсем не хочется работать."
   ],
   [
    "Canım dondurma istiyor.",
    "Хочется мороженого."
   ]
  ]
 },
 {
  "id": 158,
  "guide": true,
  "section": "B2",
  "code": "B2.12",
  "level": "B2",
  "title": "Союзы уровня B2 и ki",
  "desc": "Чтобы связывать мысли логично и убедительно.",
  "duration": "5 мин",
  "requires": 157,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы связывать мысли логично и убедительно. В эссе, дискуссиях и на экзаменах эти слова показывают ваш уровень.</p><h3>Формула (слова и употребление)</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Слово</th><th>Значение</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td>üstelik / ayrıca</td><td>к тому же / кроме того</td><td>Ucuz, üstelik çok kaliteli.</td><td>Дёшево, к тому же очень качественно.</td></tr><tr><td>dolayısıyla / bu nedenle</td><td>следовательно, поэтому</td><td>Kar yağıyor, dolayısıyla yollar kapalı.</td><td>Идёт снег, следовательно, дороги закрыты.</td></tr><tr><td>oysa / hâlbuki</td><td>а, между тем (противопоставление)</td><td>Herkes çalışıyor, oysa sen uyuyorsun.</td><td>Все работают, а ты спишь.</td></tr><tr><td>meğer(se)</td><td>оказывается (стало известно позже)</td><td>Meğer o benim kuzenimmiş!</td><td>Оказывается, он мой двоюродный брат!</td></tr><tr><td>madem(ki)</td><td>раз уж …</td><td>Madem yorgunsun, dinlen.</td><td>Раз ты устал, отдохни.</td></tr><tr><td>sanki</td><td>словно, будто</td><td>Sanki her şeyi biliyor.</td><td>Он будто всё знает.</td></tr><tr><td>aksine</td><td>наоборот</td><td>Kızmadı, aksine sevindi.</td><td>Он не рассердился, наоборот, обрадовался.</td></tr><tr><td>kısacası / özetle</td><td>короче говоря, в общем</td><td>Kısacası, plan değişti.</td><td>Короче говоря, план изменился.</td></tr><tr><td>ki (результат, цель)</td><td>что, чтобы</td><td>O kadar yorgunum ki... / Acele et ki geç kalmayalım.</td><td>Я так устал, что... / Поторопись, чтобы мы не опоздали.</td></tr><tr><td>ki (вводит содержание)</td><td>что; знай: …</td><td>Bil ki seni hep destekleyeceğim.</td><td>Знай, что я всегда буду тебя поддерживать.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> у большинства есть точные эквиваленты: анын үстүнө (к тому же), демек (следовательно), ал эми (а), көрсө (оказывается), тескерисинче (наоборот), кыскасы (короче).</div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>С meğer глагол обычно стоит в форме на <code class=\"sfx\">-mIş</code>, потому что это только что узнанная информация: Meğer haklıymışsın. — Оказывается, ты был прав.</li><li>Союз ki пишется раздельно: Biliyorum ki... Но в нескольких устойчивых словах — слитно: belki, çünkü, sanki, hâlbuki, mademki.</li><li>Не путайте суффикс <code class=\"sfx\">-ki</code> (A2.12) и союз ki: evdeki (слитно) ↔ dedi ki (раздельно).</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> üstelik = к тому же; dolayısıyla = следовательно; oysa = а, между тем; meğer = оказывается (+ <code class=\"sfx\">-mIş</code>); madem = раз уж.</div>",
  "examples": [
   [
    "Ucuz, üstelik çok kaliteli.",
    "Дёшево, к тому же очень качественно."
   ],
   [
    "Kar yağıyor, dolayısıyla yollar kapalı.",
    "Идёт снег, следовательно, дороги закрыты."
   ],
   [
    "Herkes çalışıyor, oysa sen uyuyorsun.",
    "Все работают, а ты спишь."
   ],
   [
    "Meğer o benim kuzenimmiş!",
    "Оказывается, он мой двоюродный брат!"
   ],
   [
    "Madem yorgunsun, dinlen.",
    "Раз ты устал, отдохни."
   ],
   [
    "Sanki her şeyi biliyor.",
    "Он будто всё знает."
   ],
   [
    "Kızmadı, aksine sevindi.",
    "Он не рассердился, наоборот, обрадовался."
   ],
   [
    "Kısacası, plan değişti.",
    "Короче говоря, план изменился."
   ],
   [
    "O kadar yorgunum ki... / Acele et ki geç kalmayalım.",
    "Я так устал, что... / Поторопись, чтобы мы не опоздали."
   ],
   [
    "Bil ki seni hep destekleyeceğim.",
    "Знай, что я всегда буду тебя поддерживать."
   ]
  ]
 },
 {
  "id": 159,
  "guide": true,
  "section": "B2",
  "code": "B2.13",
  "level": "B2",
  "title": "Официальный стиль: -mAktAdIr, -DIr, -mIştIr, -mAsI gerekmektedir",
  "desc": "Чтобы понимать новости, официальные письма, научные статьи и объявления, а также самому писать в официальном стиле.",
  "duration": "5 мин",
  "requires": 158,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы понимать новости, официальные письма, научные статьи и объявления, а также самому писать в официальном стиле. В университете и на работе этот стиль необходим.</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Форма</th><th>Употребление</th><th>Официальный пример</th><th>Разговорный вариант</th><th>Перевод</th></tr></thead><tbody><tr><td>Глагол + <code class=\"sfx\">-mAktA(dIr)</code></td><td>настоящее время (официальная форма <code class=\"sfx\">-(I)yor</code>)</td><td>Çalışmalar devam etmektedir.</td><td>Çalışmalar devam ediyor.</td><td>Работы продолжаются.</td></tr><tr><td>Слово + <code class=\"sfx\">-DIr</code></td><td>официальное утверждение</td><td>Toplantı saat 10'dadır.</td><td>Toplantı saat 10'da.</td><td>Собрание — в 10 часов.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mIştIr</code></td><td>официальное прошедшее время</td><td>Bina 1950'de inşa edilmiştir.</td><td>Bina 1950'de yapıldı.</td><td>Здание построено в 1950 году.</td></tr><tr><td>Глагол + <code class=\"sfx\">-(y)AcAktIr</code></td><td>официальное будущее время</td><td>Sonuçlar yarın açıklanacaktır.</td><td>Sonuçlar yarın açıklanacak.</td><td>Результаты будут объявлены завтра.</td></tr><tr><td>Глагол + <code class=\"sfx\">-mAsI gerekmektedir</code></td><td>официальное долженствование</td><td>Başvuruların 1 Mart'a kadar yapılması gerekmektedir.</td><td>Başvurular 1 Mart'a kadar yapılmalı.</td><td>Заявки необходимо подать до 1 марта.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> «-ууда» (иштер уланууда — работы продолжаются) точно соответствует турецкой форме <code class=\"sfx\">-mAktA</code>. В официальном кыргызском то же самое: «каралууда» (рассматривается), «күтүлүүдө» (ожидается).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Hava sıcaklıklarının artması beklenmektedir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Hava sıcaklıklarının artması beklenmektedir.</strong><span>Ожидается повышение температуры воздуха.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sigara içmek sağlığa zararlıdır.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sigara içmek sağlığa zararlıdır.</strong><span>Курение вредит здоровью.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Öğrencilerin kimlik kartlarını yanlarında bulundurmaları gerekmektedir.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Öğrencilerin kimlik kartlarını yanlarında bulundurmaları gerekmektedir.</strong><span>Студенты обязаны иметь при себе удостоверение личности.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Araştırmanın sonuçları şaşırtıcıdır.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Araştırmanın sonuçları şaşırtıcıdır.</strong><span>Результаты исследования удивительны.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Proje 2020 yılında başlamıştır.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Proje 2020 yılında başlamıştır.</strong><span>Проект начался в 2020 году.</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>В повседневном разговоре <code class=\"sfx\">-DIr</code> звучит официально или воспринимается как предположение: если сказать другу «Hava güzeldir», он поймёт это как «погода, наверное, хорошая».</li><li>Различайте значения <code class=\"sfx\">-DIr</code> по ситуации: предположение (B1.16), официальное утверждение (эта тема), «уже …, с тех пор» (üç yıldır, A2.11). Суффикс понудительного залога <code class=\"sfx\">-DIr</code> (yaptır-, B1.15) присоединяется к основе глагола, поэтому его легко отличить.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-mAktAdIr</code> = официальное настоящее время (кырг. «-ууда»); <code class=\"sfx\">-DIr</code> = официальное утверждение (в разговоре — предположение); <code class=\"sfx\">-mAsI gerekmektedir</code> = официальное «необходимо …».</div>",
  "examples": [
   [
    "Hava sıcaklıklarının artması beklenmektedir.",
    "Ожидается повышение температуры воздуха."
   ],
   [
    "Sigara içmek sağlığa zararlıdır.",
    "Курение вредит здоровью."
   ],
   [
    "Öğrencilerin kimlik kartlarını yanlarında bulundurmaları gerekmektedir.",
    "Студенты обязаны иметь при себе удостоверение личности."
   ],
   [
    "Araştırmanın sonuçları şaşırtıcıdır.",
    "Результаты исследования удивительны."
   ],
   [
    "Proje 2020 yılında başlamıştır.",
    "Проект начался в 2020 году."
   ],
   [
    "Çalışmalar devam etmektedir.",
    "Работы продолжаются."
   ],
   [
    "Toplantı saat 10'dadır.",
    "Собрание — в 10 часов."
   ],
   [
    "Bina 1950'de inşa edilmiştir.",
    "Здание построено в 1950 году."
   ],
   [
    "Sonuçlar yarın açıklanacaktır.",
    "Результаты будут объявлены завтра."
   ],
   [
    "Başvuruların 1 Mart'a kadar yapılması gerekmektedir.",
    "Заявки необходимо подать до 1 марта."
   ]
  ]
 },
 {
  "id": 160,
  "guide": true,
  "section": "B2",
  "code": "B2.14",
  "level": "B2",
  "title": "Словообразовательные суффиксы 2: -lA, -lAş, -lAn, -sAl, -(y)IcI, -GI, -(I)m, -(y)Iş, -DAş",
  "desc": "На уровне B2 словарный запас должен расти быстро.",
  "duration": "6 мин",
  "requires": 159,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> На уровне B2 словарный запас должен расти быстро. Если вы знаете суффиксы, то от одного слова сможете понять и сами образовать десятки других.</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Суффикс</th><th>Что образует</th><th>Пример</th><th>Перевод</th></tr></thead><tbody><tr><td><code class=\"sfx\">-lA</code></td><td>глагол от существительного</td><td>temiz → temizlemek, ütü → ütülemek, su → sulamak</td><td>чистить, гладить, поливать</td></tr><tr><td><code class=\"sfx\">-lAş</code></td><td>становиться каким-то; взаимность</td><td>güzel → güzelleşmek, zor → zorlaşmak, dost → dostlaşmak</td><td>хорошеть, усложняться, подружиться</td></tr><tr><td><code class=\"sfx\">-lAn</code></td><td>обретать что-то, становиться</td><td>ev → evlenmek, heyecan → heyecanlanmak, sinir → sinirlenmek</td><td>жениться, волноваться, раздражаться</td></tr><tr><td><code class=\"sfx\">-sAl</code></td><td>книжное прилагательное</td><td>bilim → bilimsel, toplum → toplumsal, sanat → sanatsal</td><td>научный, общественный, художественный</td></tr><tr><td><code class=\"sfx\">-(y)IcI</code></td><td>тот (то), что делает действие</td><td>oku → okuyucu, sür → sürücü, yaz → yazıcı</td><td>читатель, водитель, принтер</td></tr><tr><td><code class=\"sfx\">-GI</code></td><td>существительное от глагола</td><td>sev → sevgi, bil → bilgi, sil → silgi</td><td>любовь, знание, ластик</td></tr><tr><td><code class=\"sfx\">-(I)m</code></td><td>существительное от глагола</td><td>seç → seçim, öl → ölüm, doğ → doğum</td><td>выборы, смерть, рождение</td></tr><tr><td><code class=\"sfx\">-(y)Iş</code></td><td>существительное от глагола (способ действия)</td><td>gir → giriş, çık → çıkış, bak → bakış, yürü → yürüyüş</td><td>вход, выход, взгляд, прогулка</td></tr><tr><td><code class=\"sfx\">-DAş</code></td><td>общность, «со-»</td><td>meslek → meslektaş, yol → yoldaş, çağ → çağdaş</td><td>коллега, спутник, современник</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> многие суффиксы работают одинаково: <code class=\"sfx\">-lA</code> = «-ла» (тазала — чисти), <code class=\"sfx\">-lAn</code> = «-лан» (үйлөн — женись), <code class=\"sfx\">-(I)m</code> = «-ым» (өлүм — смерть), <code class=\"sfx\">-(y)Iş</code> = «-ыш» (кириш — вход, чыгыш — выход), <code class=\"sfx\">-DAş</code> = «-даш» (кесиптеш — коллега, жолдош — товарищ).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu konuda bilimsel bir araştırma yapıldı.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu konuda bilimsel bir araştırma yapıldı.</strong><span>По этому вопросу было проведено научное исследование.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sınavdan önce çok heyecanlandım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sınavdan önce çok heyecanlandım.</strong><span>Перед экзаменом я очень волновался.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Şehir son yıllarda çok güzelleşti.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Şehir son yıllarda çok güzelleşti.</strong><span>За последние годы город очень похорошел.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Meslektaşlarımla toplantıdayım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Meslektaşlarımla toplantıdayım.</strong><span>Я на совещании с коллегами.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Lütfen çıkış kapısını kullanın.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Lütfen çıkış kapısını kullanın.</strong><span>Пожалуйста, пользуйтесь дверью для выхода.</span></div></div><div class=\"guide-note\"><strong>Обратите внимание:</strong> значение производного слова проверяйте по словарю: суффикс помогает угадать смысл, но иногда слово получает совсем новое значение. Например, yazıcı — это не «писатель», а «принтер».</div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> <code class=\"sfx\">-lA</code> = -ла, <code class=\"sfx\">-lAn</code> = -лан, <code class=\"sfx\">-DAş</code> = -даш, <code class=\"sfx\">-(I)m</code> = -ым, <code class=\"sfx\">-(y)Iş</code> = -ыш. Тот, кто знает кыргызский, легко расшифрует турецкие слова по суффиксам.</div>",
  "examples": [
   [
    "Bu konuda bilimsel bir araştırma yapıldı.",
    "По этому вопросу было проведено научное исследование."
   ],
   [
    "Sınavdan önce çok heyecanlandım.",
    "Перед экзаменом я очень волновался."
   ],
   [
    "Şehir son yıllarda çok güzelleşti.",
    "За последние годы город очень похорошел."
   ],
   [
    "Meslektaşlarımla toplantıdayım.",
    "Я на совещании с коллегами."
   ],
   [
    "Lütfen çıkış kapısını kullanın.",
    "Пожалуйста, пользуйтесь дверью для выхода."
   ],
   [
    "temiz → temizlemek, ütü → ütülemek, su → sulamak",
    "чистить, гладить, поливать"
   ],
   [
    "güzel → güzelleşmek, zor → zorlaşmak, dost → dostlaşmak",
    "хорошеть, усложняться, подружиться"
   ],
   [
    "ev → evlenmek, heyecan → heyecanlanmak, sinir → sinirlenmek",
    "жениться, волноваться, раздражаться"
   ],
   [
    "bilim → bilimsel, toplum → toplumsal, sanat → sanatsal",
    "научный, общественный, художественный"
   ],
   [
    "oku → okuyucu, sür → sürücü, yaz → yazıcı",
    "читатель, водитель, принтер"
   ],
   [
    "sev → sevgi, bil → bilgi, sil → silgi",
    "любовь, знание, ластик"
   ],
   [
    "seç → seçim, öl → ölüm, doğ → doğum",
    "выборы, смерть, рождение"
   ],
   [
    "gir → giriş, çık → çıkış, bak → bakış, yürü → yürüyüş",
    "вход, выход, взгляд, прогулка"
   ],
   [
    "meslek → meslektaş, yol → yoldaş, çağ → çağdaş",
    "коллега, спутник, современник"
   ]
  ]
 },
 {
  "id": 161,
  "guide": true,
  "section": "B2",
  "code": "B2.15",
  "level": "B2",
  "title": "Усиление и парные слова (Pekiştirme ve ikilemeler)",
  "desc": "Чтобы усиливать слова и говорить красочно и естественно: «чёрный-пречёрный», «потихоньку», «книжки-шмижки».",
  "duration": "6 мин",
  "requires": 160,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы усиливать слова и говорить красочно и естественно: «чёрный-пречёрный», «потихоньку», «книжки-шмижки».</p><h3>Формула</h3><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Тип</th><th>Правило</th><th>Пример</th><th>Перевод</th><th>В кыргызском</th></tr></thead><tbody><tr><td>Усиление</td><td>начало первого слога + p / m / r / s + полное слово; пишется слитно</td><td>kapkara, bembeyaz, sapsarı, kıpkırmızı, yemyeşil, masmavi, tertemiz, dosdoğru, yapayalnız</td><td>чёрный-пречёрный, белоснежный, ярко-жёлтый, ярко-красный, ярко-зелёный, ярко-синий, чистейший, совершенно верно, совсем один</td><td>кап-кара, ап-ак, сап-сары, кып-кызыл, жап-жашыл, көп-көк, тап-таза, туп-туура, жападан жалгыз</td></tr><tr><td>Повтор</td><td>одно слово дважды; пишется раздельно</td><td>yavaş yavaş, ağır ağır, güzel güzel, yan yana</td><td>потихоньку, не спеша, хорошенько, рядом</td><td>акырын-акырын, жай-жай, жакшылап, жанаша</td></tr><tr><td>Пара противоположностей</td><td>два противоположных слова</td><td>az çok, er geç, aşağı yukarı, iyi kötü</td><td>более-менее, рано или поздно, приблизительно, худо-бедно</td><td>аз-көп, эртеби-кечпи, болжол менен, жакшыбы-жаманбы</td></tr><tr><td>Пара близких слов</td><td>два слова с близким значением</td><td>eş dost, çoluk çocuk, konu komşu, yorgun argın</td><td>друзья и знакомые, домочадцы, соседи, измученный</td><td>дос-тамыр, бала-чака, кошуна-колоң, чарчап-чаалыккан</td></tr><tr><td>Пара с m-</td><td>слово + созвучное «слово» на m</td><td>kitap mitap, çay may</td><td>книжки-шмижки, чай-шмай</td><td>китеп-питеп, чай-пай</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> есть точно такое же усиление (кап-кара, сап-сары), но оно пишется через дефис. В турецком усиленное слово пишется слитно: kapkara.</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Kar yağmış, her yer bembeyaz.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Kar yağmış, her yer bembeyaz.</strong><span>Выпал снег, всё белым-бело.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Yavaş yavaş Türkçem gelişiyor.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Yavaş yavaş Türkçem gelişiyor.</strong><span>Мой турецкий потихоньку становится лучше.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Er geç gerçeği öğrenecek.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Er geç gerçeği öğrenecek.</strong><span>Рано или поздно он узнает правду.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bütün eş dost düğüne geldi.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bütün eş dost düğüne geldi.</strong><span>На свадьбу пришли все друзья и знакомые.</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ödev mödev umurumda değil!\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ödev mödev umurumda değil!</strong><span>Задания-шмадания меня не волнуют!</span></div></div><div class=\"guide-note\"><strong class=\"guide-box-title\">Обратите внимание</strong><ul><li>Согласная при усилении (p, m, r, s) не подчиняется правилу: форму каждого слова нужно запомнить.</li><li>Пары с m- (kitap mitap) — разговорные и неофициальные, иногда с пренебрежительным оттенком «ерунда, неважно». В официальном тексте их не используйте.</li></ul></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> усиление пишется слитно: kapkara (кырг. кап-кара — чёрный-пречёрный). Парные слова пишутся раздельно: yavaş yavaş.</div>",
  "examples": [
   [
    "Kar yağmış, her yer bembeyaz.",
    "Выпал снег, всё белым-бело."
   ],
   [
    "Yavaş yavaş Türkçem gelişiyor.",
    "Мой турецкий потихоньку становится лучше."
   ],
   [
    "Er geç gerçeği öğrenecek.",
    "Рано или поздно он узнает правду."
   ],
   [
    "Bütün eş dost düğüne geldi.",
    "На свадьбу пришли все друзья и знакомые."
   ],
   [
    "Ödev mödev umurumda değil!",
    "Задания-шмадания меня не волнуют!"
   ],
   [
    "kapkara, bembeyaz, sapsarı, kıpkırmızı, yemyeşil, masmavi, tertemiz, dosdoğru, yapayalnız",
    "чёрный-пречёрный, белоснежный, ярко-жёлтый, ярко-красный, ярко-зелёный, ярко-синий, чистейший, совершенно верно, совсем один"
   ],
   [
    "yavaş yavaş, ağır ağır, güzel güzel, yan yana",
    "потихоньку, не спеша, хорошенько, рядом"
   ],
   [
    "az çok, er geç, aşağı yukarı, iyi kötü",
    "более-менее, рано или поздно, приблизительно, худо-бедно"
   ],
   [
    "eş dost, çoluk çocuk, konu komşu, yorgun argın",
    "друзья и знакомые, домочадцы, соседи, измученный"
   ],
   [
    "kitap mitap, çay may",
    "книжки-шмижки, чай-шмай"
   ]
  ]
 },
 {
  "id": 162,
  "guide": true,
  "section": "B2",
  "code": "B2.16",
  "level": "B2",
  "title": "Порядок слов и логическое ударение (Vurgu ve devrik cümle)",
  "desc": "Чтобы выделять самую важную часть предложения и правильно понимать живую речь.",
  "duration": "5 мин",
  "requires": 161,
  "content": "<p class=\"guide-lead\"><strong>Зачем это нужно?</strong> Чтобы выделять самую важную часть предложения и правильно понимать живую речь. Когда меняется порядок слов, меняется и то, на какой вопрос отвечает предложение.</p><h3>Правила</h3><ol class=\"guide-steps\"><li>1. Основной порядок: подлежащее + дополнение + сказуемое (глагол в конце), как в кыргызском: Ali dün okula gitti.</li><li>2. Самая важная, новая информация стоит прямо перед глаголом (см. таблицу ниже).</li><li>3. Вопросительное слово тоже стоит перед глаголом: Okula kim gitti? — Кто ходил в школу?</li><li>4. Частица <code class=\"sfx\">mI</code> стоит после того слова, о котором спрашивают: Ali mi okula gitti? — Это Али ходил в школу? Ali okula mı gitti? — Али ходил именно в школу? Ali okula gitti mi? — Али ходил в школу?</li><li>5. В разговорной, эмоциональной речи глагол может выходить в начало или середину предложения (devrik cümle): Gel buraya! — Иди сюда! Gördün mü onu? — Видел его? Такие формы часто встречаются в песнях и разговоре, но в официальном письме не используются.</li></ol><div class=\"guide-table-wrap\"><table class=\"guide-table\"><thead><tr><th>Предложение</th><th>На какой вопрос отвечает</th><th>Перевод</th></tr></thead><tbody><tr><td>Ali dün <strong>okula</strong> gitti.</td><td>Куда ходил? — в школу</td><td>Вчера Али ходил <strong>в школу</strong>.</td></tr><tr><td>Ali okula <strong>dün</strong> gitti.</td><td>Когда ходил? — вчера</td><td>В школу Али ходил <strong>вчера</strong>.</td></tr><tr><td>Okula dün <strong>Ali</strong> gitti.</td><td>Кто ходил? — Али</td><td>Вчера в школу ходил <strong>Али</strong>.</td></tr></tbody></table></div><div class=\"guide-kg\"><strong>В кыргызском:</strong> правила почти одинаковые: в кыргызском тоже ударное слово стоит перед глаголом, а частица «-бы» перемещается точно так же (Алиби? Мектепкеби?).</div><h3>Примеры</h3><div class=\"guide-examples\"><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Bu kitabı ben yazdım.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Bu kitabı ben yazdım.</strong><span>Эту книгу написал я (а не кто-то другой).</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Ben bu kitabı dün okudum.\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Ben bu kitabı dün okudum.</strong><span>Я прочитал эту книгу вчера (а не сегодня).</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Sen mi geldin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Sen mi geldin?</strong><span>Это ты пришёл?</span></div><div class=\"example guide-example\"><button type=\"button\" class=\"guide-speak\" data-guide-speak=\"Toplantıya yarın mı gideceksin?\" aria-label=\"Послушать\" title=\"Послушать\">🔊</button><strong lang=\"tr\">Toplantıya yarın mı gideceksin?</strong><span>На собрание ты пойдёшь завтра?</span></div></div><div class=\"guide-memo\"><strong>🧠 Запомните:</strong> важное слово → прямо перед глаголом. <code class=\"sfx\">mI</code> стоит после слова, о котором спрашивают.</div>",
  "examples": [
   [
    "Bu kitabı ben yazdım.",
    "Эту книгу написал я (а не кто-то другой)."
   ],
   [
    "Ben bu kitabı dün okudum.",
    "Я прочитал эту книгу вчера (а не сегодня)."
   ],
   [
    "Sen mi geldin?",
    "Это ты пришёл?"
   ],
   [
    "Toplantıya yarın mı gideceksin?",
    "На собрание ты пойдёшь завтра?"
   ],
   [
    "Ali dün okula gitti.",
    "Вчера Али ходил в школу."
   ],
   [
    "Ali okula dün gitti.",
    "В школу Али ходил вчера."
   ],
   [
    "Okula dün Ali gitti.",
    "Вчера в школу ходил Али."
   ]
  ]
 },
 {
  "id": 163,
  "guide": true,
  "section": "B2",
  "code": "B2 ✓",
  "level": "B2",
  "title": "B2 пройден: советы и дальнейший путь",
  "desc": "На уровне B2 знать грамматику уже недостаточно: её нужно использовать естественно и в стиле, подходящем к ситуации.",
  "duration": "3 мин",
  "requires": 162,
  "content": "<p>На уровне B2 знать грамматику уже недостаточно: её нужно использовать естественно и в стиле, подходящем к ситуации. Пора переходить от учебников к живому языку — новостям, книгам и дискуссиям.</p><ol class=\"guide-steps\"><li>1. <strong>Читайте оригинальные тексты.</strong> Читайте авторские колонки в газетах (köşe yazıları) и книги турецких писателей. Для начала хорошо подходят короткие рассказы таких авторов, как Ömer Seyfettin и Sait Faik Abasıyanık.</li><li>2. <strong>Слушайте без субтитров.</strong> Смотрите новости, подкасты и документальные фильмы без субтитров. С субтитрами пересматривайте только непонятные фрагменты.</li><li>3. <strong>Пишите эссе-рассуждения.</strong> Раз в неделю пишите эссе на 300–400 слов: мнение, аргументы, контраргумент и вывод. Специально используйте конструкции из B2.5, B2.6 и B2.12.</li><li>4. <strong>Тренируйтесь писать официальные письма.</strong> Напишите заявление, электронное письмо или объявление в официальном стиле (B2.13) и сравните его с разговорным вариантом.</li><li>5. <strong>Говорите без подготовки.</strong> Говорите 3–5 минут на одну тему без подготовки и записывайте себя. Переслушайте и отметьте ошибки и слова, которые вы повторяете.</li><li>6. <strong>Собирайте готовые выражения.</strong> Записывайте устойчивые сочетания, идиомы и поговорки (deyimler, kalıp ifadeler) вместе с контекстом. При переходе от B2 к C1 больше всего помогают именно они.</li><li>7. <strong>Если готовитесь к экзамену</strong>, регулярно выполняйте задания в его формате (чтение, аудирование, письмо, говорение) на время.</li></ol><h3>Проверьте себя</h3><ul class=\"guide-checklist\"><li><label><input type=\"checkbox\" data-guide-check=\"g163-1\"><span>Понимаю основной смысл новостей (<code class=\"sfx\">-mAktAdIr</code>, страдательный залог).</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g163-2\"><span>Могу написать официальное письмо и эссе-рассуждение.</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g163-3\"><span>Могу отстаивать своё мнение с аргументами и союзами уровня B2.</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g163-4\"><span>Понимаю и использую составные глаголы и деепричастные формы.</span></label></li><li><label><input type=\"checkbox\" data-guide-check=\"g163-5\"><span>Могу точно и по-разному выражать условие, противопоставление и время.</span></label></li></ul>",
  "examples": []
 }
];
