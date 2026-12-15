const lessons = [
 {id:1,level:"A1",title:"Турецкий алфавит и произношение",desc:"29 букв, особые символы и звуки, которых нет в русском.",duration:"8 мин",content:`<p>В турецком алфавите 29 букв. Большинство читается стабильно: слово обычно произносится близко к тому, как пишется.</p><div class="rule-box"><strong>Обрати внимание:</strong> Ç = «ч», Ş = «ш», C = «дж», Ğ обычно удлиняет предыдущую гласную, а I (без точки) и İ (с точкой) — разные буквы.</div><h3>Особые буквы</h3><div class="example"><strong>çay</strong><span>чай</span></div><div class="example"><strong>şeker</strong><span>сахар</span></div><div class="example"><strong>cam</strong><span>стекло</span></div><div class="example"><strong>kız</strong><span>девушка</span></div><div class="example"><strong>güzel</strong><span>красивый</span></div><h3>Попробуй вслух</h3><p>Merhaba (привет), teşekkürler (спасибо), günaydın (доброе утро).</p>`},
 {id:2,level:"A1",title:"Приветствия и знакомство",desc:"Как поздороваться, представиться и спросить имя.",duration:"7 мин",content:`<p>Эти выражения пригодятся в самом первом разговоре.</p><div class="example"><strong>Merhaba!</strong><span>Привет! / Здравствуйте!</span></div><div class="example"><strong>Günaydın!</strong><span>Доброе утро!</span></div><div class="example"><strong>Nasılsın?</strong><span>Как ты?</span></div><div class="example"><strong>İyiyim, teşekkürler.</strong><span>Хорошо, спасибо.</span></div><div class="example"><strong>Benim adım Maksat.</strong><span>Меня зовут Максим/Максат.</span></div><div class="example"><strong>Senin adın ne?</strong><span>Как тебя зовут?</span></div><div class="example"><strong>Memnun oldum.</strong><span>Приятно познакомиться.</span></div><div class="rule-box">Вежливое обращение к незнакомому человеку: <strong>Siz nasılsınız?</strong> — Как Вы?</div>`},
 {id:3,level:"A1",title:"Личные местоимения",desc:"Ben, sen, o и другие местоимения.",duration:"6 мин",content:`<p>В турецком местоимение часто можно опустить: окончание глагола или именная связка показывает, кто выполняет действие.</p><div class="example"><strong>Ben</strong><span>я</span></div><div class="example"><strong>Sen</strong><span>ты</span></div><div class="example"><strong>O</strong><span>он / она / оно</span></div><div class="example"><strong>Biz</strong><span>мы</span></div><div class="example"><strong>Siz</strong><span>вы / Вы (вежливо)</span></div><div class="example"><strong>Onlar</strong><span>они</span></div><h3>Примеры</h3><div class="example"><strong>Ben öğrenciyim.</strong><span>Я студент.</span></div><div class="example"><strong>O öğretmen.</strong><span>Он/она учитель.</span></div><div class="rule-box">O означает и «он», и «она»: грамматического рода у местоимения нет.</div>`},
 {id:4,level:"A1",title:"Гармония гласных",desc:"Главное правило для правильного выбора суффиксов.",duration:"10 мин",content:`<p>В турецком суффиксы меняют гласную в зависимости от последней гласной основы. Это называется <strong>ünlü uyumu</strong> — гармония гласных.</p><div class="rule-box">Для частого суффикса -lar/-ler: после a, ı, o, u обычно -lar; после e, i, ö, ü — -ler.</div><h3>Примеры множественного числа</h3><div class="example"><strong>kitap → kitaplar</strong><span>книга → книги</span></div><div class="example"><strong>ev → evler</strong><span>дом → дома</span></div><div class="example"><strong>okul → okullar</strong><span>школа → школы</span></div><div class="example"><strong>gün → günler</strong><span>день → дни</span></div><p>Это базовое правило; есть заимствованные слова и исключения, поэтому новые формы лучше учить на примерах.</p>`},
 {id:5,level:"A1",title:"Множественное число",desc:"Суффиксы -lar и -ler и простые примеры.",duration:"5 мин",content:`<p>Чтобы сделать существительное множественным, добавь <strong>-lar</strong> или <strong>-ler</strong> в зависимости от последней гласной.</p><div class="example"><strong>araba → arabalar</strong><span>машина → машины</span></div><div class="example"><strong>kalem → kalemler</strong><span>ручка → ручки</span></div><div class="example"><strong>çocuk → çocuklar</strong><span>ребёнок → дети</span></div><div class="example"><strong>çiçek → çiçekler</strong><span>цветок → цветы</span></div><div class="rule-box">После числительных существительное обычно остаётся в единственном числе: <strong>üç kitap</strong> — три книги, не «üç kitaplar».</div>`},
 {id:6,level:"A1",title:"Настоящее длительное время (-yor)",desc:"Расскажи, что делаешь прямо сейчас.",duration:"9 мин",content:`<p>Время на <strong>-(I)yor</strong> описывает действие, которое происходит сейчас или в текущий период.</p><div class="example"><strong>gelmek → geliyorum</strong><span>приходить → я иду/прихожу</span></div><div class="example"><strong>yapmak → yapıyorum</strong><span>делать → я делаю</span></div><div class="example"><strong>okumak → okuyorum</strong><span>читать → я читаю</span></div><div class="example"><strong>Ne yapıyorsun?</strong><span>Что ты делаешь?</span></div><div class="rule-box">Окончание зависит от гармонии гласных и формы основы: например, gel-iyor-um, yap-ıyor-um, oku-yor-um.</div>`},
 {id:7,level:"A2",title:"Падежи: направление и место",desc:"Как сказать «в дом», «в доме», «из дома».",duration:"10 мин",content:`<p>Турецкие падежные суффиксы показывают отношение существительного к действию.</p><div class="example"><strong>ev-e</strong><span>к дому / в дом (куда?)</span></div><div class="example"><strong>ev-de</strong><span>в доме (где?)</span></div><div class="example"><strong>ev-den</strong><span>из дома (откуда?)</span></div><div class="rule-box">Выбор гласной и согласной в суффиксе зависит от гармонии гласных и последнего звука слова: okulda, evde, işten, şehirden.</div><h3>Примеры</h3><p>Okula gidiyorum. — Я иду в школу.</p><p>Evdeyim. — Я дома.</p><p>İşten geliyorum. — Я возвращаюсь с работы.</p>`},
 {id:8,level:"A2",title:"Прошедшее время (-di)",desc:"Расскажи, что уже произошло.",duration:"9 мин",content:`<p>Суффикс прошедшего времени <strong>-(y)DI</strong> используется для событий, которые говорящий представляет как свершившиеся.</p><div class="example"><strong>gelmek → geldim</strong><span>я пришёл / пришла</span></div><div class="example"><strong>yapmak → yaptım</strong><span>я сделал(а)</span></div><div class="example"><strong>görmek → gördüm</strong><span>я увидел(а)</span></div><div class="example"><strong>Dün sinemaya gittim.</strong><span>Вчера я ходил(а) в кино.</span></div><div class="rule-box">Гласная в суффиксе меняется по гармонии: -dı, -di, -du, -dü; после глухих согласных используется t: baktım.</div>`},
 {id:9,level:"B1",title:"Будущее время (-ecek/-acak)",desc:"Говори о планах и намерениях.",duration:"8 мин",content:`<p>Будущее время образуется с помощью суффикса <strong>-(y)AcAk</strong> и личного окончания.</p><div class="example"><strong>gelmek → geleceğim</strong><span>я приду</span></div><div class="example"><strong>yapmak → yapacağım</strong><span>я сделаю / буду делать</span></div><div class="example"><strong>Yarın seni arayacağım.</strong><span>Завтра я тебе позвоню.</span></div><div class="example"><strong>Hafta sonu ders çalışacağız.</strong><span>На выходных мы будем заниматься.</span></div><div class="rule-box">Перед личными окончаниями суффикс может менять написание: например, yapacak + ım → yapacağım.</div>`},
 {id:10,level:"B1",title:"Потому что и поэтому",desc:"Связывай мысли: çünkü, bu yüzden, ama.",duration:"7 мин",content:`<p>Связки помогают строить более длинные и естественные предложения.</p><div class="example"><strong>çünkü</strong><span>потому что</span></div><div class="example"><strong>bu yüzden</strong><span>поэтому / из-за этого</span></div><div class="example"><strong>ama / fakat</strong><span>но / однако</span></div><div class="example"><strong>Yorgunum çünkü çok çalıştım.</strong><span>Я устал(а), потому что много работал(а).</span></div><div class="example"><strong>Hava soğuk, bu yüzden evde kalıyorum.</strong><span>Холодно, поэтому я остаюсь дома.</span></div><div class="example"><strong>Gelmek istiyorum ama vaktim yok.</strong><span>Я хочу прийти, но у меня нет времени.</span></div>`}
];
const words = [
 ["Merhaba","Привет, здравствуйте","Приветствия","Merhaba, nasılsın?","Привет, как ты?"],
 ["Günaydın","Доброе утро","Приветствия","Günaydın, Ali!","Доброе утро, Али!"],
 ["İyi akşamlar","Добрый вечер","Приветствия","İyi akşamlar, nasılsınız?","Добрый вечер, как Вы?"],
 ["Teşekkürler","Спасибо","Приветствия","Yardımın için teşekkürler.","Спасибо за помощь."],
 ["Lütfen","Пожалуйста (просьба)","Приветствия","Bir çay, lütfen.","Чай, пожалуйста."],
 ["Evet","Да","Повседневное","Evet, anladım.","Да, я понял(а)."],
 ["Hayır","Нет","Повседневное","Hayır, teşekkür ederim.","Нет, спасибо."],
 ["Ben","Я","Люди","Ben öğrenciyim.","Я студент(ка)."],
 ["Arkadaş","Друг","Люди","O benim arkadaşım.","Он/она мой друг."],
 ["Su","Вода","Еда","Bir bardak su istiyorum.","Я хочу стакан воды."],
 ["Ekmek","Хлеб","Еда","Taze ekmek aldım.","Я купил(а) свежий хлеб."],
 ["Elma","Яблоко","Еда","Bir elma yiyorum.","Я ем яблоко."],
 ["Gelmek","Приходить","Глаголы","Bugün eve geliyorum.","Сегодня я прихожу домой."],
 ["Gitmek","Идти, ехать","Глаголы","Okula gidiyorum.","Я иду в школу."],
 ["Anlamak","Понимать","Глаголы","Türkçe anlıyorum.","Я понимаю турецкий."],
 ["Güzel","Красивый, хороший","Повседневное","Çok güzel!","Очень красиво!"],
 ["Bugün","Сегодня","Повседневное","Bugün hava güzel.","Сегодня хорошая погода."],
 ["Yarın","Завтра","Повседневное","Yarın görüşürüz.","Увидимся завтра."],
 ["Ev","Дом","Повседневное","Evdeyim.","Я дома."],
 ["Okul","Школа","Повседневное","Okul çok büyük.","Школа очень большая."]
];
const quizQuestions = [
 {q:"В диалоге ты впервые встречаешь человека. Как естественно спросить «Как тебя зовут?»",a:["Nerelisin?","Adın ne?","Kaç yaşındasın?","Nasılsın?"],correct:1,why:"Adın ne? — «Как тебя зовут?». Nerelisin? — «Откуда ты?», Kaç yaşındasın? — «Сколько тебе лет?»."},
 {q:"Выбери правильный вариант: «Мы студенты».",a:["Biz öğrencilerim.","Biz öğrenciyiz.","Biz öğrenci.","Biz öğrencisin."],correct:1,why:"С местоимением biz используется форма öğrenciyiz — «мы студенты»."},
 {q:"Заполни пропуск: Ben her sabah saat yedide ___ . (Я каждое утро встаю в семь.)",a:["kalkıyorum","kalkıyorsun","kalkıyorlar","kalkmak"],correct:0,why:"Ben → kalkıyorum. Окончание -um соответствует «я», а -yor образует настоящее длительное время."},
 {q:"Как правильно спросить «Вы говорите по-турецки?» (вежливо/к нескольким людям)",a:["Türkçe konuşuyor musun?","Türkçe konuşuyor muyum?","Türkçe konuşuyor musunuz?","Türkçe konuşuyor mu?"],correct:2,why:"Для siz используется окончание -sunuz: konuşuyor musunuz?"}, 
 {q:"Выбери правильное отрицание: «Я не знаю».",a:["Bilmiyorum.","Bilmemiyorum.","Bilmiyorsun.","Bilmek değilim."],correct:0,why:"Отрицательная форма bilmek в настоящем длительном времени: bilmiyorum — «я не знаю»."},
 {q:"Как сказать «У меня есть брат»?",a:["Ben kardeş var.","Benim kardeşim var.","Ben kardeşimim.","Bende kardeşimim."],correct:1,why:"Принадлежность выражается конструкцией benim + существительное с притяжательным суффиксом + var: Benim kardeşim var."},
 {q:"Выбери правильную форму множественного числа слова çocuk.",a:["çocuklar","çocukler","çocukslar","çocuklarlar"],correct:0,why:"В слове çocuk последняя гласная u, поэтому используется -lar: çocuklar."},
 {q:"Как правильно сказать «три яблока»?",a:["üç elmalar","üç elma","üç elmalarlar","üç elmayı"],correct:1,why:"После числительных существительное обычно остаётся в единственном числе: üç elma."},
 {q:"Заполни пропуск: Ben ___ gidiyorum. (Я иду в школу.)",a:["okulda","okuldan","okula","okulun"],correct:2,why:"Направление «в школу» обозначается дательным падежом -a: okula gidiyorum."},
 {q:"Где находится книга? Kitap masa___ . (Книга на столе.)",a:["masaya","masada","masadan","masayı"],correct:1,why:"Местонахождение отвечает на «где?» и обозначается -da/-de: masada."},
 {q:"Заполни пропуск: Ben market___ geliyorum. (Я иду/возвращаюсь из магазина.)",a:["markete","markette","marketten","marketin"],correct:2,why:"Направление «откуда?» выражается исходным падежом -dan/-den: marketten."},
 {q:"Выбери правильный вопрос «Ты дома?»",a:["Evde misin?","Evde mısınlar?","Eve misin?","Evden misin?"],correct:0,why:"Evde — «дома», а вопросительная частица и личное окончание: Evde misin?"}, 
 {q:"Как правильно написать «Это моя книга»?",a:["Bu benim kitap.","Bu benim kitabım.","Bu ben kitabım.","Bu benim kitaplarım."],correct:1,why:"В benim kitabım есть притяжательный суффикс -ım. У kitap при добавлении гласного p меняется на b: kitabım."},
 {q:"Выбери правильный ответ на вопрос «Nerelisin?» — «Я из Казахстана».",a:["Kazakistan'a gidiyorum.","Kazakistanlıyım.","Kazakistan'dayım.","Kazakistan konuşuyorum."],correct:1,why:"Kazakistanlıyım — «Я из Казахстана / я казахстанец(ка)»."},
 {q:"Как спросить «Сколько это стоит?»",a:["Saat kaç?","Bu ne kadar?","Kaç yaşında?","Nereye gidiyorsun?"],correct:1,why:"Bu ne kadar? — «Сколько это стоит?»."},
 {q:"Выбери правильное предложение: «Сегодня погода холодная».",a:["Bugün hava soğuk.","Bugün soğuk hava mı?","Bugün hava soğukta.","Bugün hava soğuğum."],correct:0,why:"Bugün hava soğuk — естественное простое предложение «Сегодня холодно»."},
 {q:"Заполни пропуск: Çay ___ kahve istiyorum. (Я хочу чай и кофе.)",a:["ama","çünkü","ve","veya"],correct:2,why:"ve означает «и». ama — «но», çünkü — «потому что», veya — «или»."},
 {q:"Как правильно сказать «Я люблю читать книги»?",a:["Kitap okumayı seviyorum.","Kitap okuyorum seviyorum.","Kitap okumak seviyorum.","Kitap okudum seviyorum."],correct:0,why:"После sevmek действие часто оформляется как okumayı: Kitap okumayı seviyorum."},
 {q:"Выбери правильный вариант: «В понедельник я работаю».",a:["Pazartesi çalışıyorum.","Pazarteside çalışıyorum.","Pazartesiden çalışıyorum.","Pazartesiye çalışıyorum."],correct:0,why:"Названия дней недели обычно используются без падежного суффикса в таком выражении: Pazartesi çalışıyorum."},
 {q:"Как правильно спросить «Где ты живёшь?»",a:["Nerede yaşıyorsun?","Nereye yaşıyorsun?","Nereden yaşıyorsun?","Nasıl yaşıyorsun nerede?"],correct:0,why:"Nerede? — «где?». Nereye? — «куда?», Nereden? — «откуда?»."},
 {q:"Заполни пропуск: Saat sekiz___ ders başlıyor. (Урок начинается в восемь часов.)",a:["-de","-den","-e","-in"],correct:0,why:"Время «в восемь часов» выражается формой sekizde."},
 {q:"Какой ответ подходит к вопросу «Nasılsın?»",a:["İyiyim, teşekkürler.","Adım Ankara.","Saat üç.","Ben on sekiz."],correct:0,why:"Nasılsın? — «Как ты?». İyiyim, teşekkürler — «Хорошо, спасибо»."},
 {q:"Выбери правильную форму: «Они идут домой».",a:["Onlar eve gidiyor.","Onlar evde gidiyor.","Onlar evden gidiyorlar mı?","Onlar ev gidiyorsun."],correct:0,why:"Eve — «домой», gidiyor — «идёт/идут»; турецкий глагол часто не меняется по числу в третьем лице."},
 {q:"Как сказать «Я вчера был(а) дома»?",a:["Dün evdeyim.","Dün evdeydim.","Dün eveyim.","Dün evdenim."],correct:1,why:"Для прошедшего состояния используется -ydi: evdeydim — «я был(а) дома»."},
 {q:"Выбери правильное предложение «Я не хочу кофе».",a:["Kahve istemiyorum.","Kahve istiyorsun değil.","Kahve istemek yokum.","Kahve istemiyor muyum."],correct:0,why:"İstemiyorum — отрицательная форма «я не хочу»."},
 {q:"Заполни пропуск: Bu çanta ___ güzel. (Эта сумка очень красивая.)",a:["çok","çokça mı","çoka","çokken"],correct:0,why:"Çok güzel — «очень красивая»."},
 {q:"Как правильно спросить «Куда ты идёшь?»",a:["Nereden gidiyorsun?","Nereye gidiyorsun?","Nerede gidiyorsun?","Kim gidiyorsun?"],correct:1,why:"Nereye? — «куда?», поэтому: Nereye gidiyorsun?"}, 
 {q:"Выбери правильную форму вопроса: «У тебя есть машина?»",a:["Araban var mı?","Araba mısın var?","Araban mı varlar?","Araba var musun?"],correct:0,why:"Araban var mı? — «У тебя есть машина?»; araba + притяжательный суффикс -n."},
 {q:"Как сказать «Мне нужно идти» в простом бытовом варианте?",a:["Gitmem gerekiyor.","Gidiyorum gerekiyor.","Gitmek gereksinimim.","Gidiyor muyum lazım."],correct:0,why:"Gitmem gerekiyor — «Мне нужно идти». Это полезная конструкция необходимости."},
 {q:"Выбери естественный ответ на «Bir çay ister misiniz?»",a:["Evet, lütfen.","Ben çayım.","Çay nerede?","Dün isterim."],correct:0,why:"Evet, lütfen — «Да, пожалуйста»; подходит к предложению чая."},
 {q:"В кафе ты хочешь попросить счёт. Что скажешь?",a:["Hesap lütfen.","Nasılsın lütfen?","Saat kaç lütfen?","Ben hesaplıyorum."],correct:0,why:"Hesap lütfen — «Счёт, пожалуйста»."},
 {q:"Выбери правильный перевод: «Мой дом маленький, но красивый».",a:["Evimi küçük ve güzel.","Evim küçük ama güzel.","Benim ev küçük ama güzelsin.","Evim küçüğüm çünkü güzel."],correct:1,why:"Evim — «мой дом», küçük — «маленький», ama — «но», güzel — «красивый»."},
 {q:"Как правильно сказать «Я говорю немного по-турецки»?",a:["Biraz Türkçe konuşuyorum.","Türkçe biraz konuşuyorsun.","Biraz Türkçe konuşmak.","Türkçe konuşuyorum biraz mı?"],correct:0,why:"Biraz Türkçe konuşuyorum — «Я немного говорю по-турецки»."},
 {q:"Выбери правильную форму притяжательного выражения «его/её мама».",a:["Onun annesi","Onun anneim","O annem","Onlar annesi"],correct:0,why:"Onun annesi — «его/её мама»: onun + anne + притяжательный суффикс -si."},
 {q:"Заполни пропуск: Benim adım Ali. ___ adın ne? (А как тебя зовут?)",a:["Senin","Sizinler","Sende","Sana"],correct:0,why:"Senin adın ne? — «Как тебя зовут?»."},
 {q:"Выбери верный вариант: «Я могу говорить по-турецки».",a:["Türkçe konuşabilirim.","Türkçe konuşuyorsun.","Türkçe konuşmaklıyım.","Türkçe konuşabilir misin."],correct:0,why:"-ebil/-abil выражает возможность: konuşabilirim — «я могу говорить»."},
 {q:"Какой вариант означает «Не могли бы вы помочь?»",a:["Yardım eder misiniz?","Yardım ediyorsun mu?","Yardım nerede?","Yardım ettim misin?"],correct:0,why:"Yardım eder misiniz? — вежливая просьба «Не могли бы вы помочь?»."},
 {q:"Прочитай: «Ayşe sabah sekizde evden çıkıyor, otobüsle okula gidiyor.» Как Айше добирается до школы?",a:["Yürüyerek","Otobüsle","Arabasıyla","Trenle"],correct:1,why:"В тексте сказано otobüsle — «на автобусе»."},
 {q:"Прочитай: «Mehmet kahve içmiyor çünkü çay seviyor.» Почему Мехмет не пьёт кофе?",a:["Çünkü kahve pahalı.","Çünkü çay seviyor.","Çünkü evde değil.","Çünkü çalışıyor."],correct:1,why:"Потому что он любит чай: çünkü çay seviyor."},
 {q:"Выбери грамматически правильное предложение.",a:["Ben her gün Türkçe öğreniyorum.","Ben her gün Türkçe öğreniyorsun.","Ben her gün Türkçe öğrenmek.","Ben her gün Türkçe öğrendin."],correct:0,why:"Ben → öğreniyorum. Остальные варианты имеют неверное личное окончание или форму глагола."}
];

// Дополнительные авторские материалы курса A1: тематические уроки, словарь и задания.
lessons.push(
{id:11,level:"A1",title:"Числа, возраст и телефон",desc:"Числа 0–100, сколько лет и как спросить номер.",duration:"8 мин",content:`<p>Числа нужны для возраста, цен, адресов и телефонов.</p><div class="example"><strong>sıfır, bir, iki, üç, dört, beş</strong><span>ноль, один, два, три, четыре, пять</span></div><div class="example"><strong>altı, yedi, sekiz, dokuz, on</strong><span>шесть, семь, восемь, девять, десять</span></div><div class="example"><strong>Kaç yaşındasın?</strong><span>Сколько тебе лет?</span></div><div class="example"><strong>On altı yaşındayım.</strong><span>Мне шестнадцать лет.</span></div><div class="example"><strong>Telefon numaran kaç?</strong><span>Какой у тебя номер телефона?</span></div>`},
{id:12,level:"A1",title:"Семья и люди",desc:"Родственники и простое описание людей.",duration:"7 мин",content:`<p>Названия семьи часто используются с притяжательными окончаниями.</p><div class="example"><strong>anne / baba</strong><span>мама / папа</span></div><div class="example"><strong>kardeş</strong><span>брат или сестра</span></div><div class="example"><strong>Benim ailem büyük.</strong><span>Моя семья большая.</span></div><div class="example"><strong>Bu benim annem.</strong><span>Это моя мама.</span></div><div class="rule-box">Bu — это (рядом), şu — вон то/это, o — то (дальше) или он/она в зависимости от контекста.</div>`},
{id:13,level:"A1",title:"Страны, языки и национальности",desc:"Откуда ты и на каких языках говоришь.",duration:"7 мин",content:`<div class="example"><strong>Nerelisin?</strong><span>Откуда ты родом?</span></div><div class="example"><strong>Kazakistanlıyım.</strong><span>Я из Казахстана.</span></div><div class="example"><strong>Türkçe konuşuyorum.</strong><span>Я говорю по-турецки.</span></div><div class="example"><strong>Hangi dilleri biliyorsun?</strong><span>Какие языки ты знаешь?</span></div><p>Названия языков: Türkçe — турецкий, Rusça — русский, İngilizce — английский.</p>`},
{id:14,level:"A1",title:"Предметы и указательные слова",desc:"Это что? Кто это? Единственное и множественное число.",duration:"6 мин",content:`<div class="example"><strong>Bu ne?</strong><span>Что это?</span></div><div class="example"><strong>Bu bir kitap.</strong><span>Это книга.</span></div><div class="example"><strong>Şu kim?</strong><span>Кто вон тот?</span></div><div class="example"><strong>Bunlar kalemler.</strong><span>Это ручки.</span></div><div class="rule-box">В турецком нет грамматического рода и отдельного неопределённого артикля, но bir может означать «один» или «какой-то/один предмет».</div>`},
{id:15,level:"A1",title:"Есть и нет: var / yok",desc:"Сообщай, что у тебя есть или чего нет.",duration:"6 мин",content:`<div class="example"><strong>Evde kahve var.</strong><span>Дома есть кофе.</span></div><div class="example"><strong>Param yok.</strong><span>У меня нет денег.</span></div><div class="example"><strong>Kardeşin var mı?</strong><span>У тебя есть брат или сестра?</span></div><div class="rule-box">var = есть/имеется, yok = нет/не имеется. Для вопроса добавляется вопросительная частица mı/mi/mu/mü.</div>`},
{id:16,level:"A1",title:"Вопросы и вопросительные слова",desc:"Кто, что, где, куда, когда, почему и сколько.",duration:"8 мин",content:`<div class="example"><strong>Kim?</strong><span>Кто?</span></div><div class="example"><strong>Ne?</strong><span>Что?</span></div><div class="example"><strong>Nerede?</strong><span>Где?</span></div><div class="example"><strong>Nereye?</strong><span>Куда?</span></div><div class="example"><strong>Ne zaman?</strong><span>Когда?</span></div><div class="example"><strong>Neden? / Niçin?</strong><span>Почему? / Зачем?</span></div><div class="example"><strong>Ne kadar?</strong><span>Сколько? / Какова цена?</span></div>`},
{id:17,level:"A1",title:"Повседневные действия и распорядок дня",desc:"Говори о простых привычках и ежедневных делах.",duration:"9 мин",content:`<p>Для привычных действий используют формы настоящего времени на -(I)r/-Ar; на начальном уровне полезно учить частые формы целиком.</p><div class="example"><strong>Her gün erken kalkıyorum.</strong><span>Я каждый день рано встаю.</span></div><div class="example"><strong>Kahvaltı yapıyorum.</strong><span>Я завтракаю.</span></div><div class="example"><strong>Akşam kitap okuyorum.</strong><span>Вечером я читаю книгу.</span></div><div class="example"><strong>Saat kaçta uyuyorsun?</strong><span>Во сколько ты ложишься спать?</span></div>`},
{id:18,level:"A1",title:"Время, дни и даты",desc:"Который час, дни недели и простые планы.",duration:"8 мин",content:`<div class="example"><strong>Saat kaç?</strong><span>Который час?</span></div><div class="example"><strong>Saat üç.</strong><span>Три часа.</span></div><div class="example"><strong>Bugün pazartesi.</strong><span>Сегодня понедельник.</span></div><div class="example"><strong>Hafta sonu</strong><span>выходные</span></div><div class="example"><strong>Bugün tarih kaç?</strong><span>Какое сегодня число?</span></div><p>Дни недели: pazartesi, salı, çarşamba, perşembe, cuma, cumartesi, pazar.</p>`},
{id:19,level:"A1",title:"Еда, напитки и заказ в кафе",desc:"Названия еды и вежливая просьба.",duration:"8 мин",content:`<div class="example"><strong>Bir çay alabilir miyim?</strong><span>Можно мне чай?</span></div><div class="example"><strong>Menü, lütfen.</strong><span>Меню, пожалуйста.</span></div><div class="example"><strong>Hesap lütfen.</strong><span>Счёт, пожалуйста.</span></div><div class="example"><strong>Vejetaryenim.</strong><span>Я вегетарианец/вегетарианка.</span></div><div class="rule-box">Пожалуйста: lütfen. Спасибо: teşekkür ederim. Приятного аппетита: afiyet olsun.</div>`},
{id:20,level:"A1",title:"Город, транспорт и направления",desc:"Спроси дорогу и назови транспорт.",duration:"8 мин",content:`<div class="example"><strong>Otobüs durağı nerede?</strong><span>Где автобусная остановка?</span></div><div class="example"><strong>Sağa dönün.</strong><span>Поверните направо.</span></div><div class="example"><strong>Düz gidin.</strong><span>Идите прямо.</span></div><div class="example"><strong>Metro ile gidiyorum.</strong><span>Я еду на метро.</span></div><div class="example"><strong>Yakın mı?</strong><span>Это близко?</span></div>`},
{id:21,level:"A1",title:"Дом и комнаты",desc:"Комнаты, мебель и описание жилья.",duration:"7 мин",content:`<div class="example"><strong>Oturma odası</strong><span>гостиная</span></div><div class="example"><strong>Mutfak</strong><span>кухня</span></div><div class="example"><strong>Yatak odası</strong><span>спальня</span></div><div class="example"><strong>Masa odada.</strong><span>Стол в комнате.</span></div><div class="example"><strong>Ev küçük ama güzel.</strong><span>Дом маленький, но красивый.</span></div>`},
{id:22,level:"A1",title:"Прилагательные и описание",desc:"Цвета, размеры и простые характеристики.",duration:"7 мин",content:`<div class="example"><strong>büyük / küçük</strong><span>большой / маленький</span></div><div class="example"><strong>yeni / eski</strong><span>новый / старый</span></div><div class="example"><strong>güzel / kötü</strong><span>красивый, хороший / плохой</span></div><div class="example"><strong>kırmızı, mavi, yeşil</strong><span>красный, синий, зелёный</span></div><div class="example"><strong>Bu çok pahalı.</strong><span>Это очень дорого.</span></div>`},
{id:23,level:"A1",title:"Погода и времена года",desc:"Расскажи, какая погода сегодня.",duration:"6 мин",content:`<div class="example"><strong>Hava nasıl?</strong><span>Какая погода?</span></div><div class="example"><strong>Hava sıcak.</strong><span>Жарко.</span></div><div class="example"><strong>Yağmur yağıyor.</strong><span>Идёт дождь.</span></div><div class="example"><strong>Bugün hava güneşli.</strong><span>Сегодня солнечно.</span></div><div class="example"><strong>kış / ilkbahar / yaz / sonbahar</strong><span>зима / весна / лето / осень</span></div>`},
{id:24,level:"A1",title:"Местонахождение: где что находится",desc:"Частица -DA и описание положения предметов.",duration:"7 мин",content:`<p>Суффикс местного падежа -DA отвечает на вопрос «где?». Его варианты: -da/-de/-ta/-te.</p><div class="example"><strong>Kitap masada.</strong><span>Книга на столе.</span></div><div class="example"><strong>Okul şehirde.</strong><span>Школа в городе.</span></div><div class="example"><strong>Evde kim var?</strong><span>Кто дома?</span></div><div class="rule-box">После глухих согласных часто используется t: parkta, sınıfta. Выбор a/e зависит от гармонии гласных.</div>`},
{id:25,level:"A1",title:"Умение, просьбы и простые желания",desc:"Сказать «могу», «хочу» и вежливо попросить.",duration:"8 мин",content:`<div class="example"><strong>Türkçe konuşabiliyorum.</strong><span>Я умею говорить по-турецки.</span></div><div class="example"><strong>Yardım edebilir misiniz?</strong><span>Не могли бы Вы помочь?</span></div><div class="example"><strong>Su istiyorum.</strong><span>Я хочу воды.</span></div><div class="example"><strong>Gitmek istiyorum.</strong><span>Я хочу пойти.</span></div><div class="rule-box">-ebil/-abil часто выражает возможность или умение. İstemek — хотеть; перед ним глагол обычно стоит в форме на -mek/-mak.</div>`}
);
words.push(
["Hoşça kal","До свидания (уходящему)","Приветствия","Hoşça kal, yarın görüşürüz.","До свидания, увидимся завтра."],
["Güle güle","До свидания (остающемуся)","Приветствия","Güle güle!","Счастливо! До свидания!"],
["İyi geceler","Спокойной ночи","Приветствия","İyi geceler, anne.","Спокойной ночи, мама."],
["Rica ederim","Пожалуйста (в ответ на спасибо)","Приветствия","Teşekkürler! — Rica ederim.","Спасибо! — Пожалуйста."],
["Özür dilerim","Извините","Приветствия","Geç kaldım, özür dilerim.","Я опоздал(а), извините."],
["Nasılsın?","Как ты?","Приветствия","Merhaba, nasılsın?","Привет, как ты?"],
["İyi","Хороший; хорошо","Повседневное","İyiyim, sağ ol.","Я в порядке, спасибо."],
["Kötü","Плохой; плохо","Повседневное","Bugün hava kötü.","Сегодня плохая погода."],
["Lütfen","Пожалуйста","Повседневное","Yavaş konuşun, lütfen.","Говорите медленно, пожалуйста."],
["Tamam","Хорошо; ладно","Повседневное","Tamam, anladım.","Хорошо, я понял(а)."],
["Şimdi","Сейчас","Повседневное","Şimdi geliyorum.","Я сейчас иду."],
["Dün","Вчера","Повседневное","Dün evdeydim.","Вчера я был(а) дома."],
["Her gün","Каждый день","Повседневное","Her gün Türkçe çalışıyorum.","Я каждый день занимаюсь турецким."],
["Aile","Семья","Люди","Ailem burada yaşıyor.","Моя семья живёт здесь."],
["Anne","Мама","Люди","Annem öğretmen.","Моя мама — учитель."],
["Baba","Папа","Люди","Babam çalışıyor.","Мой папа работает."],
["Kardeş","Брат или сестра","Люди","Bir kardeşim var.","У меня есть брат/сестра."],
["Çocuk","Ребёнок","Люди","Çocuk parkta oynuyor.","Ребёнок играет в парке."],
["Öğrenci","Ученик; студент","Люди","Ben öğrenciyim.","Я ученик/студент."],
["Öğretmen","Учитель","Люди","Öğretmen sınıfta.","Учитель в классе."],
["Doktor","Врач","Люди","Doktor bugün burada.","Врач сегодня здесь."],
["Arkadaş","Друг","Люди","Arkadaşım çok nazik.","Мой друг очень добрый."],
["İnsan","Человек","Люди","İyi bir insan.","Хороший человек."],
["Kadın","Женщина","Люди","Kadın otobüsü bekliyor.","Женщина ждёт автобус."],
["Erkek","Мужчина; мужской","Люди","Erkek kardeşim var.","У меня есть брат."],
["Ağabey","Старший брат","Люди","Ağabeyim Ankara'da.","Мой старший брат в Анкаре."],
["Kız kardeş","Сестра","Люди","Kız kardeşim okulda.","Моя сестра в школе."],
["Kitap","Книга","Учёба","Bu kitap yeni.","Эта книга новая."],
["Kalem","Ручка; карандаш","Учёба","Bir kalem istiyorum.","Я хочу ручку."],
["Defter","Тетрадь","Учёба","Defterim çantada.","Моя тетрадь в сумке."],
["Okul","Школа","Учёба","Okul saat dokuzda başlıyor.","Школа начинается в девять."],
["Sınıf","Класс","Учёба","Sınıf çok büyük.","Класс очень большой."],
["Ödev","Домашнее задание","Учёба","Ödevimi yapıyorum.","Я делаю домашнее задание."],
["Türkçe","Турецкий язык","Учёба","Türkçe öğreniyorum.","Я учу турецкий."],
["Konuşmak","Говорить","Глаголы","Yavaş konuşuyorum.","Я говорю медленно."],
["Okumak","Читать; учиться","Глаголы","Kitap okuyorum.","Я читаю книгу."],
["Yazmak","Писать","Глаголы","Adımı yazıyorum.","Я пишу своё имя."],
["Çalışmak","Работать; заниматься","Глаголы","Türkçe çalışıyorum.","Я занимаюсь турецким."],
["İstemek","Хотеть","Глаголы","Su istiyorum.","Я хочу воды."],
["Sevmek","Любить; нравиться","Глаголы","Müziği seviyorum.","Я люблю музыку."],
["Yemek","Есть; еда","Глаголы","Yemek yiyorum.","Я ем."],
["İçmek","Пить","Глаголы","Su içiyorum.","Я пью воду."],
["Uyumak","Спать","Глаголы","Erken uyuyorum.","Я рано ложусь спать."],
["Uyanmak","Просыпаться","Глаголы","Saat yedide uyanıyorum.","Я просыпаюсь в семь."],
["Gitmek","Идти; ехать","Глаголы","Eve gidiyorum.","Я иду домой."],
["Gelmek","Приходить; приезжать","Глаголы","Saat kaçta geliyorsun?","Во сколько ты придёшь?"],
["Almak","Брать; покупать","Глаголы","Ekmek alıyorum.","Я покупаю хлеб."],
["Vermek","Давать","Глаголы","Kitabı bana ver.","Дай мне книгу."],
["Görmek","Видеть","Глаголы","Seni görüyorum.","Я тебя вижу."],
["Bilmek","Знать","Глаголы","Biraz Türkçe biliyorum.","Я немного знаю турецкий."],
["Anlamak","Понимать","Глаголы","Seni anlıyorum.","Я тебя понимаю."],
["Yardım","Помощь","Повседневное","Yardım eder misin?","Поможешь?"],
["Para","Деньги","Повседневное","Yanımda para yok.","У меня с собой нет денег."],
["Zaman","Время","Повседневное","Zamanım yok.","У меня нет времени."],
["Saat","Час; часы","Повседневное","Saat kaç?","Который час?"],
["Bugün","Сегодня","Время","Bugün dersim var.","Сегодня у меня урок."],
["Yarın","Завтра","Время","Yarın görüşürüz.","Увидимся завтра."],
["Pazartesi","Понедельник","Время","Pazartesi çalışıyorum.","В понедельник я работаю."],
["Hafta","Неделя","Время","Bir hafta burada kalıyorum.","Я остаюсь здесь на неделю."],
["Sabah","Утро","Время","Sabah kahve içiyorum.","Утром я пью кофе."],
["Akşam","Вечер","Время","Akşam evdeyim.","Вечером я дома."],
["Kahvaltı","Завтрак","Еда","Kahvaltı hazır.","Завтрак готов."],
["Öğle yemeği","Обед","Еда","Öğle yemeği yiyorum.","Я обедаю."],
["Akşam yemeği","Ужин","Еда","Akşam yemeği hazır.","Ужин готов."],
["Çay","Чай","Еда","Bir çay alabilir miyim?","Можно мне чай?"],
["Kahve","Кофе","Еда","Türk kahvesi istiyorum.","Я хочу турецкий кофе."],
["Süt","Молоко","Еда","Süt içiyorum.","Я пью молоко."],
["Peynir","Сыр","Еда","Peynir ve ekmek.","Сыр и хлеб."],
["Yumurta","Яйцо","Еда","Bir yumurta istiyorum.","Я хочу одно яйцо."],
["Pirinç","Рис","Еда","Pirinç pişiriyorum.","Я готовлю рис."],
["Tavuk","Курица","Еда","Tavuk yiyorum.","Я ем курицу."],
["Balık","Рыба","Еда","Balık seviyorum.","Я люблю рыбу."],
["Sebze","Овощ","Еда","Sebze sağlıklıdır.","Овощи полезны."],
["Meyve","Фрукты","Еда","Meyve alıyorum.","Я покупаю фрукты."],
["Restoran","Ресторан","Город","Restoran nerede?","Где ресторан?"],
["Market","Магазин; супермаркет","Город","Markete gidiyorum.","Я иду в магазин."],
["Hastane","Больница","Город","Hastane nerede?","Где больница?"],
["Eczane","Аптека","Город","Eczane yakın mı?","Аптека близко?"],
["Otobüs","Автобус","Транспорт","Otobüs bekliyorum.","Я жду автобус."],
["Metro","Метро","Транспорт","Metro ile gidiyorum.","Я еду на метро."],
["Tren","Поезд","Транспорт","Tren saat sekizde.","Поезд в восемь."],
["Durak","Остановка","Транспорт","Otobüs durağı burada.","Автобусная остановка здесь."],
["Sağ","Правый; направо","Город","Sağa dönün.","Поверните направо."],
["Sol","Левый; налево","Город","Sola dönün.","Поверните налево."],
["Düz","Прямо","Город","Düz gidin.","Идите прямо."],
["Ev","Дом","Дом","Evimiz küçük.","Наш дом маленький."],
["Oda","Комната","Дом","Odam temiz.","Моя комната чистая."],
["Mutfak","Кухня","Дом","Mutfakta yemek yapıyorum.","Я готовлю на кухне."],
["Banyo","Ванная","Дом","Banyo nerede?","Где ванная?"],
["Masa","Стол","Дом","Kitap masada.","Книга на столе."],
["Sandalye","Стул","Дом","Sandalye burada.","Стул здесь."],
["Kapı","Дверь","Дом","Kapı açık.","Дверь открыта."],
["Pencere","Окно","Дом","Pencere kapalı.","Окно закрыто."],
["Büyük","Большой","Прилагательные","Büyük bir ev.","Большой дом."],
["Küçük","Маленький","Прилагательные","Küçük bir kedi.","Маленькая кошка."],
["Yeni","Новый","Прилагательные","Yeni telefonum var.","У меня есть новый телефон."],
["Eski","Старый","Прилагательные","Eski bir kitap.","Старая книга."],
["Ucuz","Дешёвый","Прилагательные","Bu çok ucuz.","Это очень дёшево."],
["Pahalı","Дорогой","Прилагательные","Bu çanta pahalı.","Эта сумка дорогая."],
["Sıcak","Горячий; жаркий","Прилагательные","Çay sıcak.","Чай горячий."],
["Soğuk","Холодный","Прилагательные","Su soğuk.","Вода холодная."],
["Mutlu","Счастливый","Прилагательные","Bugün mutluyum.","Сегодня я счастлив(а)."],
["Yorgun","Уставший","Прилагательные","Biraz yorgunum.","Я немного устал(а)."],
["Hava","Погода; воздух","Погода","Hava bugün güzel.","Сегодня хорошая погода."],
["Yağmur","Дождь","Погода","Yağmur yağıyor.","Идёт дождь."],
["Güneş","Солнце","Погода","Güneş var.","Солнечно."],
["Kar","Снег","Погода","Kar yağıyor.","Идёт снег."],
["Yaz","Лето","Погода","Yaz mevsimini seviyorum.","Я люблю лето."],
["Kış","Зима","Погода","Kış soğuk.","Зимой холодно."],
["Var","Есть; имеется","Повседневное","Evde süt var.","Дома есть молоко."],
["Yok","Нет; отсутствует","Повседневное","Bugün ders yok.","Сегодня нет урока."],
["Nerede?","Где?","Вопросы","Tuvalet nerede?","Где туалет?"],
["Ne?","Что?","Вопросы","Bu ne?","Что это?"],
["Kim?","Кто?","Вопросы","O kim?","Кто это?"],
["Neden?","Почему?","Вопросы","Neden geç kaldın?","Почему ты опоздал(а)?"],
["Nasıl?","Как?","Вопросы","Türkçe nasıl öğrenilir?","Как учить турецкий?"],
["Kaç?","Сколько?","Вопросы","Kaç yaşındasın?","Сколько тебе лет?"],
["Çünkü","Потому что","Связки","Evdeyim çünkü hastayım.","Я дома, потому что болею."],
["Ama","Но","Связки","Güzel ama pahalı.","Красиво, но дорого."],
["Ve","И","Связки","Çay ve kahve.","Чай и кофе."],
["İle","С; на; посредством","Связки","Otobüs ile gidiyorum.","Я еду на автобусе."]
);

// Дополнительные тематические наборы слов: животные, дни недели, месяцы и страны.
words.push(
["Kedi","Кошка","Животные","Kedim evde uyuyor.","Моя кошка спит дома."],
["Köpek","Собака","Животные","Köpek parkta koşuyor.","Собака бегает в парке."],
["Kuş","Птица","Животные","Kuş ağaçta.","Птица на дереве."],
["Balık","Рыба","Животные","Balık suda yaşıyor.","Рыба живёт в воде."],
["At","Лошадь","Животные","At çok hızlı koşuyor.","Лошадь очень быстро бегает."],
["İnek","Корова","Животные","İnek çiftlikte.","Корова на ферме."],
["Koyun","Овца","Животные","Koyun beyaz.","Овца белая."],
["Tavşan","Кролик","Животные","Tavşan havuç yiyor.","Кролик ест морковь."],
["Aslan","Лев","Животные","Aslan büyük bir hayvan.","Лев — большое животное."],
["Fil","Слон","Животные","Fil çok büyük.","Слон очень большой."],
["Pazartesi","Понедельник","Дни недели","Pazartesi Türkçe dersim var.","В понедельник у меня урок турецкого."],
["Salı","Вторник","Дни недели","Salı arkadaşımı görüyorum.","Во вторник я встречаюсь с другом."],
["Çarşamba","Среда","Дни недели","Çarşamba evde çalışıyorum.","В среду я занимаюсь дома."],
["Perşembe","Четверг","Дни недели","Perşembe markete gidiyorum.","В четверг я иду в магазин."],
["Cuma","Пятница","Дни недели","Cuma okul erken bitiyor.","В пятницу школа заканчивается рано."],
["Cumartesi","Суббота","Дни недели","Cumartesi dinleniyorum.","В субботу я отдыхаю."],
["Pazar","Воскресенье","Дни недели","Pazar ailemle vakit geçiriyorum.","В воскресенье я провожу время с семьёй."],
["Ocak","Январь","Месяцы","Ocak ayında hava soğuk.","В январе холодно."],
["Şubat","Февраль","Месяцы","Şubat kısa bir aydır.","Февраль — короткий месяц."],
["Mart","Март","Месяцы","Mart ayında bahar başlıyor.","В марте начинается весна."],
["Nisan","Апрель","Месяцы","Nisan ayında yağmur yağıyor.","В апреле идёт дождь."],
["Mayıs","Май","Месяцы","Doğum günüm mayısta.","Мой день рождения в мае."],
["Haziran","Июнь","Месяцы","Haziranda okul bitiyor.","В июне школа заканчивается."],
["Temmuz","Июль","Месяцы","Temmuz çok sıcak.","В июле очень жарко."],
["Ağustos","Август","Месяцы","Ağustosta tatile gidiyoruz.","В августе мы едем в отпуск."],
["Eylül","Сентябрь","Месяцы","Eylül ayında okul başlıyor.","В сентябре начинается школа."],
["Ekim","Октябрь","Месяцы","Ekimde hava serin.","В октябре прохладно."],
["Kasım","Ноябрь","Месяцы","Kasım ayında sonbahar devam ediyor.","В ноябре продолжается осень."],
["Aralık","Декабрь","Месяцы","Aralık yılın son ayıdır.","Декабрь — последний месяц года."],
["Türkiye","Турция","Страны","Türkiye'de Türkçe konuşuluyor.","В Турции говорят по-турецки."],
["Kazakistan","Казахстан","Страны","Kazakistan çok büyük bir ülke.","Казахстан — очень большая страна."],
["Rusya","Россия","Страны","Rusya'da Rusça konuşuluyor.","В России говорят по-русски."],
["Almanya","Германия","Страны","Almanya Avrupa'da.","Германия находится в Европе."],
["Fransa","Франция","Страны","Fransa'nın başkenti Paris.","Столица Франции — Париж."],
["İtalya","Италия","Страны","İtalya yemekleriyle ünlüdür.","Италия известна своей кухней."],
["İspanya","Испания","Страны","İspanya sıcak bir ülkedir.","Испания — тёплая страна."],
["Japonya","Япония","Страны","Japonya bir ada ülkesidir.","Япония — островная страна."],
["Çin","Китай","Страны","Çin'in nüfusu çok büyük.","Население Китая очень большое."],
["Amerika","Америка; США","Страны","Amerika'ya gitmek istiyorum.","Я хочу поехать в Америку."],
["İngiltere","Англия","Страны","İngiltere'de hava sık sık yağmurludur.","В Англии часто дождливая погода."]
);

// Ещё тематические слова для самостоятельных наборов карточек.
words.push(
["Hava", "Погода; воздух", "Погода", "Bugün hava güzel.", "Сегодня хорошая погода."],
["Bulut", "Облако", "Погода", "Gökyüzünde bulut var.", "На небе есть облака."],
["Rüzgâr", "Ветер", "Погода", "Bugün rüzgâr çok güçlü.", "Сегодня очень сильный ветер."],
["Kar", "Снег", "Погода", "Kışın kar yağıyor.", "Зимой идёт снег."],
["Fırtına", "Буря; шторм", "Погода", "Akşam fırtına olacak.", "Вечером будет буря."],
["Sis", "Туман", "Погода", "Sabah sis var.", "Утром туман."],
["Ilık", "Тёплый; умеренно тёплый", "Погода", "Bugün hava ılık.", "Сегодня погода тёплая."],
["Donmak", "Замерзать", "Погода", "Dışarıda donuyorum.", "Я замерзаю на улице."],
["Ayı", "Медведь", "Животные", "Ayı ormanda yaşıyor.", "Медведь живёт в лесу."],
["Tilki", "Лиса", "Животные", "Tilki çok akıllı.", "Лиса очень умная."],
["Kurt", "Волк", "Животные", "Kurt ormanda yaşıyor.", "Волк живёт в лесу."],
["Maymun", "Обезьяна", "Животные", "Maymun ağaca tırmanıyor.", "Обезьяна забирается на дерево."],
["Kaplumbağa", "Черепаха", "Животные", "Kaplumbağa yavaş yürüyor.", "Черепаха медленно ходит."],
["Arı", "Пчела", "Животные", "Arı çiçeğe kondu.", "Пчела села на цветок."],
["Ördek", "Утка", "Животные", "Ördek gölde yüzüyor.", "Утка плавает в озере."],
["Keçi", "Коза", "Животные", "Keçi dağda yaşıyor.", "Коза живёт в горах."],
["Ukrayna", "Украина", "Страны", "Ukrayna Avrupa'dadır.", "Украина находится в Европе."],
["Özbekistan", "Узбекистан", "Страны", "Özbekistan'ın başkenti Taşkent'tir.", "Столица Узбекистана — Ташкент."],
["Kırgızistan", "Кыргызстан", "Страны", "Kırgızistan dağlarıyla ünlüdür.", "Кыргызстан известен своими горами."],
["Azerbaycan", "Азербайджан", "Страны", "Azerbaycan'ın başkenti Bakü'dür.", "Столица Азербайджана — Баку."],
["Kore", "Корея", "Страны", "Kore kültürü çok ilginç.", "Корейская культура очень интересная."],
["Kanada", "Канада", "Страны", "Kanada çok büyük bir ülkedir.", "Канада — очень большая страна."],
["Brezilya", "Бразилия", "Страны", "Brezilya Güney Amerika'dadır.", "Бразилия находится в Южной Америке."],
["Yunanistan", "Греция", "Страны", "Yunanistan Türkiye'ye yakındır.", "Греция находится близко к Турции."],
["Portekiz", "Португалия", "Страны", "Portekiz Avrupa'dadır.", "Португалия находится в Европе."],
["Mısır", "Египет", "Страны", "Mısır'ın tarihi çok eskidir.", "История Египта очень древняя."],
["Hastane", "Больница", "Город", "Hastane nerede?", "Где больница?"],
["Kütüphane", "Библиотека", "Город", "Kütüphanede ders çalışıyorum.", "Я занимаюсь в библиотеке."],
["Hemşire", "Медсестра; медбрат", "Люди", "Hemşire hastaya yardım ediyor.", "Медсестра помогает пациенту."],
["Komşu", "Сосед", "Люди", "Komşum çok nazik.", "Мой сосед очень добрый."],
["Tren", "Поезд", "Транспорт", "Tren saat dokuzda geliyor.", "Поезд прибывает в девять часов."],
["Uçak", "Самолёт", "Транспорт", "Uçakla İstanbul'a gidiyorum.", "Я лечу в Стамбул на самолёте."],
["Bisiklet", "Велосипед", "Транспорт", "Bisiklet sürmeyi seviyorum.", "Я люблю кататься на велосипеде."],
["Bilet", "Билет", "Транспорт", "Bir bilet almak istiyorum.", "Я хочу купить билет."],
["Çatal", "Вилка", "Еда", "Bir çatal alabilir miyim?", "Можно мне вилку?"],
["Kaşık", "Ложка", "Еда", "Kaşık masada.", "Ложка на столе."],
["Pencere", "Окно", "Дом", "Pencereyi açar mısın?", "Откроешь окно?"],
["Kapı", "Дверь", "Дом", "Kapı açık.", "Дверь открыта."],
["Mutlu", "Счастливый", "Прилагательные", "Bugün çok mutluyum.", "Сегодня я очень счастлив(а)."],
["Yorgun", "Уставший", "Прилагательные", "Akşam yorgunum.", "Вечером я устал(а)."]
);

quizQuestions.push(
{q:"Как спросить «Где аптека?»",a:["Eczane kim?","Eczane nerede?","Eczane kaç?","Eczane ne zaman?"],correct:1,why:"Nerede? означает «где?»."},
{q:"Что означает var?",a:["Нет","Есть; имеется","Почему","Вчера"],correct:1,why:"Var означает наличие: Evde kahve var — дома есть кофе."},
{q:"Выбери перевод «моя мама».",a:["Benim anne","Benim annem","Ben anne","Benim anneler"],correct:1,why:"Притяжательное окончание -m образует annem — моя мама."},
{q:"Как сказать «Я хочу воду»?",a:["Su istiyorum.","Su gidiyorum.","Su okuyorum.","Su nerede?"],correct:0,why:"İstiyorum — «я хочу»."},
{q:"Какое слово означает «завтра»?",a:["Dün","Şimdi","Yarın","Sabah"],correct:2,why:"Yarın — завтра; dün — вчера; şimdi — сейчас."},
{q:"Что означает ucuz?",a:["Дорогой","Дешёвый","Холодный","Большой"],correct:1,why:"Ucuz — дешёвый, pahalı — дорогой."},
{q:"Выбери правильный вопрос «Который час?»",a:["Saat kim?","Saat kaç?","Saat nerede?","Saat neden?"],correct:1,why:"Устойчивый вопрос о времени — Saat kaç?"},
{q:"Как сказать «Идите прямо»?",a:["Sola dönün.","Sağa dönün.","Düz gidin.","Evde kalın."],correct:2,why:"Düz — прямо; gidin — идите (вежливая/множественная форма)."},
{q:"Какой суффикс обычно образует множественное число?",a:["-lar / -ler","-miş только","-de только","-yor только"],correct:0,why:"Множественное число образуется суффиксом -lar или -ler."},
{q:"Что означает kardeş?",a:["Учитель","Брат или сестра","Остановка","Завтрак"],correct:1,why:"Kardeş — брат или сестра; слово не уточняет пол."},
{q:"Как попросить счёт в кафе?",a:["Hesap lütfen.","Saat lütfen.","Hava lütfen.","Yarın lütfen."],correct:0,why:"Hesap — счёт; lütfen — пожалуйста."},
{q:"Как сказать «Я читаю книгу»?",a:["Kitap içiyorum.","Kitap okuyorum.","Kitap uyuyorum.","Kitap geliyorum."],correct:1,why:"Okumak — читать; okuyorum — я читаю."},
{q:"Что означает sıcak?",a:["Холодный","Тёплый/горячий","Дешёвый","Старый"],correct:1,why:"Sıcak — горячий или жаркий; soğuk — холодный."},
{q:"Какой день недели — pazar?",a:["Понедельник","Среда","Пятница","Воскресенье"],correct:3,why:"Pazar — воскресенье; pazartesi — понедельник."},
{q:"Как сказать «У меня нет времени»?",a:["Zamanım var.","Zamanım yok.","Zamanım güzel.","Zamanım nerede?"],correct:1,why:"Yok означает отсутствие; zamanım — моё время."},
{q:"Что означает nasıl?",a:["Кто?","Где?","Как?","Когда?"],correct:2,why:"Nasıl? — как?; Nerede? — где?; Kim? — кто?"},
{q:"Выбери правильное «Я говорю по-турецки».",a:["Türkçe konuşuyorum.","Türkçe uyuyorum.","Türkçe masada.","Türkçe üç."],correct:0,why:"Konuşmak — говорить; konuşuyorum — я говорю."},
{q:"Как сказать «но»?",a:["Ve","Ama","Çünkü","Var"],correct:1,why:"Ama — но; ve — и; çünkü — потому что."},
{q:"Что означает mutfak?",a:["Кухня","Спальня","Остановка","Школа"],correct:0,why:"Mutfak — кухня."},
{q:"Как сказать «Можно мне чай?»",a:["Bir çay alabilir miyim?","Bir çay nerede?","Bir çay kim?","Bir çay uyuyorum."],correct:0,why:"Вежливая просьба: Bir çay alabilir miyim?"}
);

const sentenceTasks = [
 {ru:"Меня зовут Али.",tr:"Benim adım Ali",words:["Ali","adım","Benim"],why:"Benim adım … = Меня зовут …"},
 {ru:"Как тебя зовут?",tr:"Senin adın ne",words:["ne","Senin","adın"],why:"Senin adın ne? — Как тебя зовут?"},
 {ru:"Я студент.",tr:"Ben öğrenciyim",words:["öğrenciyim","Ben"],why:"Ben öğrenciyim — Я студент(ка)."},
 {ru:"Книги.",tr:"Kitaplar",words:["Kitaplar"],why:"Kitap + -lar = kitaplar (книги)."},
 {ru:"Три книги.",tr:"Üç kitap",words:["kitap","Üç"],why:"После числительного существительное обычно без множественного суффикса: üç kitap."},
 {ru:"Я читаю книгу.",tr:"Kitap okuyorum",words:["okuyorum","Kitap"],why:"Kitap okuyorum — Я читаю книгу."},
 {ru:"Я дома.",tr:"Evdeyim",words:["Evdeyim"],why:"Evdeyim — Я дома (ev + -de + -yim)."},
 {ru:"Вчера я ходил(а) в кино.",tr:"Dün sinemaya gittim",words:["gittim","Dün","sinemaya"],why:"Dün — вчера; sinemaya — в кино; gittim — я пошёл/пошла."},
 {ru:"Завтра я позвоню тебе.",tr:"Yarın seni arayacağım",words:["arayacağım","seni","Yarın"],why:"Yarın seni arayacağım — Завтра я тебе позвоню."},
 {ru:"Я устал(а), потому что много работал(а).",tr:"Yorgunum çünkü çok çalıştım",words:["çalıştım","Yorgunum","çok","çünkü"],why:"Çünkü — потому что; çok çalıştım — я много работал(а)."},
 {ru:"Мне двадцать лет.",tr:"Yirmi yaşındayım",words:["yaşındayım","Yirmi"],why:"Yirmi yaşındayım — Мне двадцать лет."},
 {ru:"Моя мама дома.",tr:"Annem evde",words:["evde","Annem"],why:"Annem — моя мама; evde — дома."},
 {ru:"Я говорю по-турецки.",tr:"Türkçe konuşuyorum",words:["konuşuyorum","Türkçe"],why:"Türkçe konuşuyorum — Я говорю по-турецки."},
 {ru:"Это моя книга.",tr:"Bu benim kitabım",words:["kitabım","Bu","benim"],why:"Bu benim kitabım — Это моя книга."},
 {ru:"Дома есть вода.",tr:"Evde su var",words:["var","Evde","su"],why:"Var показывает, что что-то есть или имеется."},
 {ru:"Где автобусная остановка?",tr:"Otobüs durağı nerede",words:["nerede","Otobüs","durağı"],why:"Nerede? — где? Otobüs durağı — автобусная остановка."},
 {ru:"Я завтракаю утром.",tr:"Sabah kahvaltı yapıyorum",words:["yapıyorum","Sabah","kahvaltı"],why:"Kahvaltı yapmak — завтракать; sabah — утром."},
 {ru:"Сегодня понедельник.",tr:"Bugün pazartesi",words:["pazartesi","Bugün"],why:"Bugün — сегодня; pazartesi — понедельник."},
 {ru:"Счёт, пожалуйста.",tr:"Hesap lütfen",words:["lütfen","Hesap"],why:"Hesap lütfen — Счёт, пожалуйста."},
 {ru:"Идите прямо.",tr:"Düz gidin",words:["gidin","Düz"],why:"Düz gidin — Идите прямо (вежливая форма)."},
 {ru:"Кухня большая.",tr:"Mutfak büyük",words:["büyük","Mutfak"],why:"Mutfak — кухня; büyük — большой/большая."},
 {ru:"У меня есть новый телефон.",tr:"Yeni telefonum var",words:["var","telefonum","Yeni"],why:"Telefonum — мой телефон; var — есть."},
 {ru:"Сегодня идёт дождь.",tr:"Bugün yağmur yağıyor",words:["yağıyor","Bugün","yağmur"],why:"Yağmur yağıyor — идёт дождь."},
 {ru:"Аптека рядом с банком.",tr:"Eczane bankanın yanında",words:["yanında","Eczane","bankanın"],why:"Yanında — рядом; bankanın — банка (родительный падеж)."},
 {ru:"Я могу говорить по-турецки.",tr:"Türkçe konuşabilirim",words:["konuşabilirim","Türkçe"],why:"-ebil/-abil выражает возможность или умение: konuşabilirim — я могу говорить."},
];
const lessonMoreExamples = {
 1:[["Çocuk","ребёнок"],["Şehir","город"],["Işık","свет"],["Öğretmen","учитель"]],
 2:[["Tanıştığıma memnun oldum.","Приятно познакомиться."],["Nerelisin?","Откуда ты?"],["Ben Türkiye'denim.","Я из Турции."],["Görüşürüz!","До встречи!"]],
 3:[["Ben evdeyim.","Я дома."],["Biz arkadaşız.","Мы друзья."],["Siz öğrencisiniz.","Вы студент(ы)."],["Onlar burada.","Они здесь."]],
 4:[["Arabalar yeni.","Машины новые."],["Öğrenciler sınıfta.","Ученики в классе."],["Çocuklar parkta.","Дети в парке."],["Günler uzun.","Дни длинные."]],
 5:[["İki kalemim var.","У меня есть две ручки."],["Evler büyük.","Дома большие."],["Üç öğrenci geldi.","Пришли три студента."],["Kediler uyuyor.","Кошки спят."]],
 6:[["Kahve içiyorum.","Я пью кофе."],["Müzik dinliyorum.","Я слушаю музыку."],["Ne okuyorsun?","Что ты читаешь?"],["Annem yemek yapıyor.","Моя мама готовит." ]],
 7:[["Okulda Türkçe öğreniyorum.","Я учу турецкий в школе."],["Eve gidiyorum.","Я иду домой."],["Marketten geliyorum.","Я возвращаюсь из магазина."],["Kitap masada.","Книга на столе."]],
 8:[["Dün evde kaldım.","Вчера я остался/осталась дома."],["Kahvaltı yaptım.","Я позавтракал(а)."],["Arkadaşımı gördüm.","Я увидел(а) друга."],["Geç geldik.","Мы пришли поздно."]],
 9:[["Yarın erken kalkacağım.","Завтра я рано встану."],["Akşam yemek yapacağız.","Вечером мы будем готовить."],["Seni arayacak.","Он/она тебе позвонит."],["Hafta sonu dinleneceğim.","На выходных я отдохну."]],
 10:[["Çok mutluyum çünkü tatil başladı.","Я очень рад(а), потому что начался отпуск."],["Hava güzel ama soğuk.","Погода хорошая, но холодная."],["Yorgunum, bu yüzden uyuyacağım.","Я устал(а), поэтому буду спать."],["Gelmek istiyorum fakat zamanım yok.","Я хочу прийти, однако у меня нет времени."]],
 11:[["Kaç yaşındasın?","Сколько тебе лет?"],["On sekiz yaşındayım.","Мне восемнадцать лет."],["Telefon numaram bu.","Вот мой номер телефона."],["Sıfır, bir, iki.","Ноль, один, два."]],
 12:[["Annem evde.","Моя мама дома."],["Babam çalışıyor.","Мой папа работает."],["Bir kız kardeşim var.","У меня есть сестра."],["Ailem çok güzel.","Моя семья замечательная."]],
 13:[["Ben Rusça konuşuyorum.","Я говорю по-русски."],["Türkçe öğreniyorum.","Я учу турецкий."],["Nerelisin?","Откуда ты?"],["Ben Ankara'danım.","Я из Анкары."]],
 14:[["Bu bir kitap.","Это книга."],["Şu kalem benim.","Вон та ручка моя."],["Bunlar yeni.","Это новые вещи."],["O ne?","Что это? (вдали)"]],
 15:[["Evde su var.","Дома есть вода."],["Buzdolabında süt yok.","В холодильнике нет молока."],["Bir sorum var.","У меня есть вопрос."],["Bugün ders yok.","Сегодня нет урока."]],
 16:[["Nerede yaşıyorsun?","Где ты живёшь?"],["Ne istiyorsun?","Что ты хочешь?"],["Saat kaç?","Который час?"],["Neden Türkçe öğreniyorsun?","Почему ты учишь турецкий?"]],
 17:[["Sabah erken kalkıyorum.","Утром я рано встаю."],["Kahvaltı yapıyorum.","Я завтракаю."],["Akşam kitap okuyorum.","Вечером я читаю книгу."],["Saat onda uyuyorum.","Я ложусь спать в десять."]],
 18:[["Bugün pazartesi.","Сегодня понедельник."],["Yarın salı.","Завтра вторник."],["Saat üç buçuk.","Половина четвёртого."],["Doğum günüm mayısta.","Мой день рождения в мае."]],
 19:[["Bir çay alabilir miyim?","Можно мне чай?"],["Hesap lütfen.","Счёт, пожалуйста."],["Çorba çok sıcak.","Суп очень горячий."],["Şekersiz kahve istiyorum.","Я хочу кофе без сахара."]],
 20:[["Otobüs durağı nerede?","Где автобусная остановка?"],["Düz gidin.","Идите прямо."],["Sağa dön.","Поверни направо."],["İstasyona yürüyerek gidiyorum.","Я иду на станцию пешком."]],
 21:[["Mutfak büyük.","Кухня большая."],["Yatak odam küçük.","Моя спальня маленькая."],["Masa pencerenin yanında.","Стол рядом с окном."],["Evimizde iki oda var.","В нашем доме две комнаты."]],
 22:[["Bugün hava güzel.","Сегодня хорошая погода."],["Bu çanta pahalı.","Эта сумка дорогая."],["Küçük bir ev.","Маленький дом."],["Yeni telefonum var.","У меня есть новый телефон."]],
 23:[["Hava güneşli.","Солнечно."],["Kışın hava soğuk.","Зимой холодно."],["Sonbaharı seviyorum.","Я люблю осень."],["Bugün yağmur yağıyor.","Сегодня идёт дождь."]],
 24:[["Eczane bankanın yanında.","Аптека рядом с банком."],["Kedi masanın altında.","Кошка под столом."],["Okulun karşısında park var.","Напротив школы есть парк."],["Anahtar çantanın içinde.","Ключ внутри сумки."]],
 25:[["Türkçe konuşabilirim.","Я могу говорить по-турецки."],["Yardım eder misiniz?","Не могли бы вы помочь?"],["Bir kahve istiyorum.","Я хочу кофе."],["Burada oturabilir miyim?","Можно мне здесь сесть?"]],
};
// Пособие «Турецкая грамматика: A2 · B1 · B2» (файл grammar-guide.js): уроки уровней A2–B2 добавляются после уроков курса.
if (typeof GUIDE_LESSONS !== "undefined") lessons.push(...GUIDE_LESSONS);
const STORAGE_KEY = "turkce-learning-progress-v1";
let state = loadState();
let flashIndex = 0, flashRevealed = false;
function flashWords(){const cat=$("#flashCategory")?.value||"Все";return words.map((w,i)=>({w,i})).filter(x=>cat==="Все"||x.w[2]===cat);}
let currentLessonFilter = "Все", activeQuestion = 0, quizAnswers = [], quizLocked = false, activeQuizQuestions = quizQuestions, activeQuizType = "Основы турецкого", lessonQuizPassed = {};
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
function loadState(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{known:[],completed:[],history:[],streak:0,xp:0}}catch{return {known:[],completed:[],history:[],streak:0,xp:0}}}
function saveState(){state.xp = state.completed.length*25 + state.known.length*5 + state.history.reduce((sum,h)=>sum+Math.round(h.score/10),0);localStorage.setItem(STORAGE_KEY,JSON.stringify(state));renderStats()}
function speakTurkish(text){if(!('speechSynthesis' in window)){showToast('Озвучивание не поддерживается этим браузером.');return}window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.lang='tr-TR';utterance.rate=.86;window.speechSynthesis.speak(utterance)}
function updateStreak(){const today=new Date().toLocaleDateString('en-CA');const yesterday=new Date(Date.now()-86400000).toLocaleDateString('en-CA');if(state.lastVisit!==today){state.streak=state.lastVisit===yesterday?(state.streak||0)+1:1;state.lastVisit=today;localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2300)}
function navigate(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const labels={home:"Главная",grammar:"Грамматика",vocabulary:"Словарь",flashcards:"Карточки",sts:"Подготовка к STS",quiz:"Тесты",reading:"Reading",progress:"Мой прогресс",leaderboard:"Лидерборд", "ai-tutor":"ИИ-репетитор",admin:"Админ-панель"};$("#pageLabel").textContent=labels[page]||"Главная";$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(page==="vocabulary")renderVocabulary();if(page==="sts")initStsPage();if(page==="flashcards")renderFlashcard();if(page==="reading")renderReading();if(page==="progress")renderStats();if(page==="quiz")renderHistory();if(page==="leaderboard")renderLeaderboard();if(page==="admin")loadAdminUsers()}
document.addEventListener("click",e=>{const nav=e.target.closest("[data-page]");if(nav){e.preventDefault();navigate(nav.dataset.page);return}const go=e.target.closest("[data-go]");if(go)navigate(go.dataset.go)});
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
// Какую тему нужно завершить перед этой: у уроков пособия это поле requires (null — тема открыта), у остальных — предыдущий id.
function lessonPrereq(l){if(!l)return null;if(Object.prototype.hasOwnProperty.call(l,"requires"))return l.requires?lessons.find(x=>x.id===l.requires)||null:null;return l.id>1?lessons.find(x=>x.id===l.id-1)||null:null}
function isLessonLocked(l){const p=lessonPrereq(l);return !!p&&!state.completed.includes(p.id)}
function lessonMatchesFilter(l){return currentLessonFilter==="Все"||l.level===currentLessonFilter||(l.levels||[]).includes(currentLessonFilter)}
function renderLessons(){const list=$("#grammarList");list.innerHTML="";const filtered=lessons.filter(lessonMatchesFilter);let lastSection=null;filtered.forEach(l=>{if(l.guide&&l.section!==lastSection&&typeof GUIDE_SECTIONS!=="undefined"&&GUIDE_SECTIONS[l.section]){const s=GUIDE_SECTIONS[l.section];const head=document.createElement("div");head.className="guide-section-head";head.innerHTML=`<span class="tag">${escapeHTML(s.tag)}</span><h3>${escapeHTML(s.title)}</h3><p>${escapeHTML(s.text)}</p>`;list.append(head)}if(l.guide)lastSection=l.section;const locked=isLessonLocked(l);const pre=locked?lessonPrereq(l):null;const lockNote=!locked?"":l.guide?` · Сначала тема ${escapeHTML(pre.code||String(pre.id))}`:" · Сначала предыдущая тема";const item=document.createElement("article");item.className="grammar-item"+(l.guide?" guide-item":"");item.innerHTML=`<div class="grammar-num${l.code?" guide-num":""}">${locked?"🔒":l.code?escapeHTML(l.code):String(l.id).padStart(2,"0")}</div><div class="grammar-copy"><h3>${l.guide?guideTitleHTML(l.title):escapeHTML(l.title)}</h3><p>${escapeHTML(l.desc)} · ${l.duration}${lockNote}</p></div><span class="lesson-level">${escapeHTML(l.level)}</span><button class="grammar-open" data-lesson="${l.id}" ${locked?"aria-label='Тема закрыта: заверши предыдущую'":""}>${locked?"Закрыто 🔒":"Изучить →"}</button>`;list.append(item)});if(!filtered.length)list.innerHTML='<div class="empty-state">В этом уровне пока нет уроков.</div>'}
$("#grammarFilters").addEventListener("click",e=>{const b=e.target.closest("[data-level]");if(!b)return;currentLessonFilter=b.dataset.level;$$(".filter-chip").forEach(x=>x.classList.toggle("selected",x===b));renderLessons()});
$("#grammarList").addEventListener("click",e=>{const b=e.target.closest("[data-lesson]");if(!b)return;openLesson(Number(b.dataset.lesson))});
function openLesson(id){const l=lessons.find(x=>x.id===id);if(!l)return;const pre=lessonPrereq(l);if(pre&&!state.completed.includes(pre.id)){showToast(l.guide?`Сначала заверши тему ${pre.code}: сдай её мини-тест.`:`Сначала заверши тему ${pre.id}: выучи её слова и сдай мини-тест.`);return;}if(l.guide){openGuideLesson(l);return}const detail=$("#lessonDetail");detail.classList.remove("hidden");const done=state.completed.includes(id);const topicCats={1:["Учёба","Повседневное"],2:["Приветствия","Люди"],3:["Люди"],4:["Повседневное","Дом"],5:["Дом","Люди"],6:["Глаголы","Повседневное"],7:["Город","Дом","Транспорт"],8:["Время","Глаголы"],9:["Время","Глаголы"],10:["Связки","Прилагательные"],11:["Время","Люди","Повседневное"],12:["Люди","Дом"],13:["Люди","Учёба","Повседневное"],14:["Дом","Учёба","Повседневное"],15:["Дом","Еда","Повседневное"],16:["Вопросы","Город","Повседневное"],17:["Глаголы","Время"],18:["Время"],19:["Еда","Повседневное"],20:["Город","Транспорт"],21:["Дом"],22:["Прилагательные","Повседневное"],23:["Погода","Время"],24:["Город","Дом"],25:["Глаголы","Повседневное"]};let lessonWords=words.map((w,i)=>({w,i})).filter(({w})=>(topicCats[id]||[]).includes(w[2])).slice(0,8);if(lessonWords.length<3)lessonWords=words.map((w,i)=>({w,i})).slice((id*3)%words.length).concat(words.map((w,i)=>({w,i}))).slice(0,8);const qs=Array.from({length:3},(_,n)=>quizQuestions[(id*2+n)%quizQuestions.length]);const task=sentenceTasks[(id-1)%sentenceTasks.length];const scrambled=[...task.words].sort(()=>Math.random()-.5);const examples=lessonMoreExamples[id]||[];detail.innerHTML=`<button class="close-lesson" id="closeLesson">Закрыть ×</button><span class="tag">${l.level} · ${l.duration}</span><h2>${escapeHTML(l.title)}</h2><p class="muted">${escapeHTML(l.desc)}</p>${l.content}<div class="extra-examples"><span class="tag">ЕЩЁ ПРИМЕРЫ</span><h3>Дополнительная практика</h3>${examples.map(([tr,ru])=>`<div class="example"><strong>${escapeHTML(tr)}</strong><span>${escapeHTML(ru)}</span></div>`).join("")}</div><div class="lesson-practice"><span class="tag">ШАГ 1 · НОВЫЕ СЛОВА</span><h3>Карточки по теме</h3><p class="muted">Нажми на слово, чтобы открыть перевод, пример и его русский перевод.</p><div class="lesson-word-cards">${lessonWords.map(({w,i})=>`<button class="lesson-word-card" data-reveal-word="${i}"><strong>${escapeHTML(w[0])}</strong><span>Открыть перевод · затем отметить как выученное</span></button>`).join("")}</div><span class="tag">ШАГ 2 · СОСТАВЬ ПРЕДЛОЖЕНИЕ</span><h3>Собери фразу из новых слов</h3><p>Переведи: <strong>${escapeHTML(task.ru)}</strong> Нажимай слова в правильном порядке.</p><div class="sentence-builder" id="lessonSentenceBuilder"><div class="sentence-answer" id="sentenceAnswer"><span class="muted">Твоё предложение появится здесь…</span></div><div class="word-bank">${scrambled.map((w,i)=>`<button class="word-chip" data-sentence-word="${i}">${escapeHTML(w)}</button>`).join("")}</div><button class="btn btn-secondary" id="sentenceUndo">Убрать последнее</button> <button class="btn btn-primary" id="sentenceCheck">Проверить предложение</button><div class="builder-feedback hidden" id="sentenceFeedback"></div></div><span class="tag">ШАГ 3 · УПРАЖНЕНИЕ</span><h3>Выбери правильный ответ</h3><div class="lesson-exercise" id="lessonExercise"><p>${escapeHTML(qs[0].q)}</p>${qs[0].a.map((a,i)=>`<button class="exercise-option" data-exercise-answer="${i}" data-correct="${qs[0].correct}" data-why="${escapeHTML(qs[0].why)}">${escapeHTML(a)}</button>`).join("")}<div id="exerciseFeedback"></div></div><span class="tag">ШАГ 4 · МИНИ-ТЕСТ</span><h3>Проверка по теме · 3 вопроса</h3><p class="muted">Ответь на вопросы; после каждого ответа появится объяснение.</p><button class="btn btn-primary" id="startLessonQuiz">Начать мини-тест →</button><div id="lessonQuizArea"></div></div><button class="btn ${done?"btn-secondary":"btn-primary"}" id="completeLesson" data-id="${id}">${done?"✓ Урок завершён":"Отметить урок завершённым"} ${done?"":"→"}</button>`;let chosen=[];const answerBox=$("#sentenceAnswer",detail);const updateSentence=()=>{answerBox.innerHTML=chosen.length?chosen.map((w,i)=>`<button class="answer-chip" data-remove-sentence="${i}">${escapeHTML(w)} ×</button>`).join(""):'<span class="muted">Твоё предложение появится здесь…</span>';detail.querySelectorAll("[data-remove-sentence]").forEach(b=>b.addEventListener("click",()=>{chosen.splice(Number(b.dataset.removeSentence),1);detail.querySelectorAll("[data-sentence-word]").forEach(x=>{x.disabled=false});chosen.forEach(w=>{const found=[...detail.querySelectorAll("[data-sentence-word]")].find(x=>x.textContent===w&&!x.disabled);if(found)found.disabled=true});updateSentence()}))};detail.querySelectorAll("[data-sentence-word]").forEach(b=>b.addEventListener("click",()=>{if(!b.disabled){chosen.push(b.textContent);b.disabled=true;updateSentence();$("#sentenceFeedback").classList.add("hidden")}}));$("#sentenceUndo").addEventListener("click",()=>{chosen.pop();detail.querySelectorAll("[data-sentence-word]").forEach(b=>b.disabled=false);chosen.forEach(w=>{const found=[...detail.querySelectorAll("[data-sentence-word]")].find(x=>x.textContent===w&&!x.disabled);if(found)found.disabled=true});updateSentence()});$("#sentenceCheck").addEventListener("click",()=>{const feedback=$("#sentenceFeedback");const ok=chosen.join(" ").toLocaleLowerCase("tr")===task.tr.toLocaleLowerCase("tr");feedback.classList.remove("hidden");feedback.innerHTML=`<strong>${ok?"Верно! Harika!":"Попробуй ещё раз."}</strong><p>${escapeHTML(task.why)}</p><p>Правильный вариант: <strong>${escapeHTML(task.tr)}</strong></p>`;if(ok)showToast("Отлично! Предложение составлено правильно.")});$("#closeLesson").addEventListener("click",()=>detail.classList.add("hidden"));$("#completeLesson").addEventListener("click",()=>{const wordIds=lessonWords.map(x=>x.i);const knownCount=wordIds.filter(i=>state.known.includes(i)).length;const required=Math.max(3,Math.ceil(wordIds.length*.7));if(knownCount<required){showToast(`Сначала выучи слова темы: отмечено ${knownCount} из ${wordIds.length}, нужно ${required}.`);return}if(!lessonQuizPassed[id]){showToast("Сначала сдай мини-тест по теме минимум на 80%.");$("#startLessonQuiz").scrollIntoView({behavior:"smooth",block:"center"});return}if(!state.completed.includes(id)){state.completed.push(id);saveState();syncCurrentUser?.();showToast("Урок завершён! Тема открыта в прогрессе.");openLesson(id)}else showToast("Этот урок уже завершён.")});detail.querySelectorAll("[data-reveal-word]").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.revealWord),w=words[i];b.innerHTML=`<strong>${escapeHTML(w[0])} — ${escapeHTML(w[1])}</strong><span>${escapeHTML(w[3])}<br>${escapeHTML(w[4])}</span><small>${state.known.includes(i)?"✓ Уже выучено":"Нажми ещё раз, чтобы отметить выученным"} · 🔊</small>`;if(!b.dataset.revealed){b.dataset.revealed="1";b.addEventListener("click",()=>{if(!state.known.includes(i)){state.known.push(i);saveState();syncCurrentUser();showToast("Слово отмечено как выученное.");b.querySelector("small").textContent="✓ Выучено · 🔊"}speakTurkish(w[0])},{once:true})}else speakTurkish(w[0]);}));detail.querySelectorAll("[data-exercise-answer]").forEach(b=>b.addEventListener("click",()=>{const ok=Number(b.dataset.exerciseAnswer)===Number(b.dataset.correct);detail.querySelectorAll("[data-exercise-answer]").forEach(x=>x.disabled=true);$("#exerciseFeedback").innerHTML=`<div class="exercise-feedback">${ok?"Верно!":"Не совсем."} ${escapeHTML(b.dataset.why)}</div>`}));$("#startLessonQuiz").addEventListener("click",()=>runInlineLessonQuiz(qs));detail.scrollIntoView({behavior:"smooth",block:"start"})}

function runInlineLessonQuiz(questions){const area=$("#lessonQuizArea");let idx=0,score=0,locked=false;const id=Number($("#completeLesson")?.dataset.id);const selected=questions.concat(quizQuestions.filter(q=>!questions.includes(q))).slice(0,5);function draw(){if(idx>=selected.length){const pct=Math.round(score/selected.length*100);lessonQuizPassed[id]=pct>=80;area.innerHTML=`<div class="lesson-quiz-result"><strong>${score} из ${selected.length} · ${pct}%</strong><p>${pct>=80?"Мини-тест сдан. Теперь можно завершить урок, если слова темы выучены.":"Для зачёта нужно 80%. Повтори материал и попробуй снова."}</p><button class="btn btn-secondary" id="retryLessonMini">Повторить мини-тест</button></div>`;$("#retryLessonMini").addEventListener("click",()=>runInlineLessonQuiz(questions));return}const q=selected[idx];locked=false;area.innerHTML=`<div class="lesson-mini-question"><div class="reading-q-progress">Вопрос ${idx+1} из ${selected.length}</div><h4>${escapeHTML(q.q)}</h4>${q.a.map((a,i)=>`<button class="exercise-option" data-mini-answer="${i}">${escapeHTML(a)}</button>`).join("")}<div class="exercise-feedback" id="miniFeedback"></div><button class="btn btn-primary hidden" id="miniNext">${idx===selected.length-1?"Результат":"Следующий вопрос"} →</button></div>`}draw();area.onclick=e=>{const b=e.target.closest("[data-mini-answer]");if(b&&!locked){locked=true;const q=selected[idx],ok=Number(b.dataset.miniAnswer)===q.correct;if(ok)score++;area.querySelectorAll("[data-mini-answer]").forEach(x=>{x.disabled=true;if(Number(x.dataset.miniAnswer)===q.correct)x.classList.add("correct")});$("#miniFeedback").textContent=(ok?"Верно. ":"Разбор: ")+q.why;$("#miniNext").classList.remove("hidden")}if(e.target.closest("#miniNext")){idx++;draw()}}}

function renderVocabulary(){const query=$("#vocabSearch").value.trim().toLocaleLowerCase("ru");const cat=$("#vocabCategory").value;const filtered=words.map((w,i)=>({w,i})).filter(({w})=>(cat==="Все"||w[2]===cat)&&w.join(" ").toLocaleLowerCase("tr").includes(query)||false);const properlyFiltered=words.map((w,i)=>({w,i})).filter(({w})=>(cat==="Все"||w[2]===cat)&&[w[0],w[1],w[3],w[4]].some(s=>s.toLocaleLowerCase().includes(query)));$("#vocabGrid").innerHTML="";properlyFiltered.forEach(({w,i})=>{const known=state.known.includes(i);const card=document.createElement("article");card.className="vocab-card-item";card.innerHTML=`<div class="vocab-card-top"><span class="word-category">${escapeHTML(w[2])}</span><button class="speak-word" data-speak="${escapeHTML(w[0])}" aria-label="Прослушать слово">🔊</button><button class="known-toggle ${known?"known":""}" data-word="${i}" aria-label="${known?"Убрать из выученных":"Отметить как выученное"}">${known?"✓":"+"}</button></div><div class="vocab-word">${escapeHTML(w[0])}</div><div class="vocab-trans">${escapeHTML(w[1])}</div><div class="vocab-example"><strong>${escapeHTML(w[3])}</strong><br>${escapeHTML(w[4])}</div>`;$("#vocabGrid").append(card)});if(!properlyFiltered.length)$("#vocabGrid").innerHTML='<div class="empty-state">Ничего не найдено. Попробуй другой запрос.</div>';$("#vocabKnown").textContent=state.known.length;$("#vocabTotal").textContent=words.length;$("#vocabProgress").style.width=`${state.known.length/words.length*100}%`}
$("#vocabGrid").addEventListener("click",e=>{const audio=e.target.closest("[data-speak]");if(audio){speakTurkish(audio.dataset.speak);return}const b=e.target.closest("[data-word]");if(!b)return;const id=Number(b.dataset.word);state.known=state.known.includes(id)?state.known.filter(x=>x!==id):[...state.known,id];saveState();renderVocabulary();showToast(state.known.includes(id)?"Слово добавлено в выученные":"Слово убрано из выученных")});
$("#vocabSearch").addEventListener("input",renderVocabulary);$("#vocabCategory").addEventListener("change",renderVocabulary);
let selfTestIndex=0,selfTestAnswers=[],selfTestChecked=false;function showFlashMode(mode){$("#flashModeChooser").classList.toggle("hidden",mode!=="choose");$("#flashStudyPanel").classList.toggle("hidden",mode!=="study");$("#flashSelfTest").classList.toggle("hidden",mode!=="test");if(mode==="study")renderFlashcard();if(mode==="test")renderSelfTest()}function renderFlashcard(){const set=flashWords();if(!set.length){$("#flashcardWord").textContent="В этом наборе пока нет слов";$("#flashcardCounter").textContent="0 карточек";return}flashIndex=((flashIndex%set.length)+set.length)%set.length;const w=set[flashIndex].w;flashRevealed=false;$("#flashcardCounter").textContent=`Карточка ${flashIndex+1} из ${set.length}`;$("#flashCategoryCount").textContent=`${set.length} карточек`;$("#flashcardLabel").textContent="ТУРЕЦКОЕ СЛОВО";$("#flashcardWord").textContent=w[0];$("#flashcardHint").textContent="Нажми, чтобы увидеть перевод";$("#flashcardExample").classList.add("hidden");$("#flashcardExample").textContent="";$("#flashcard").classList.remove("revealed")}
$("#chooseFlashStudy").addEventListener("click",()=>showFlashMode("study"));$("#chooseFlashTest").addEventListener("click",()=>{selfTestIndex=0;selfTestAnswers=[];showFlashMode("test")});$("#backFlashModes").addEventListener("click",()=>showFlashMode("choose"));$("#backSelfTest").addEventListener("click",()=>showFlashMode("choose"));
$("#flashCategory").addEventListener("change",()=>{flashIndex=0;selfTestIndex=0;selfTestAnswers=[];renderFlashcard();if(!$("#flashSelfTest").classList.contains("hidden"))renderSelfTest()});
$("#flashcard").addEventListener("click",()=>{const set=flashWords();if(!set.length)return;const w=set[flashIndex%set.length].w;flashRevealed=!flashRevealed;$("#flashcard").classList.toggle("revealed",flashRevealed);$("#flashcardLabel").textContent=flashRevealed?"ПЕРЕВОД":"ТУРЕЦКОЕ СЛОВО";$("#flashcardWord").textContent=flashRevealed?w[1]:w[0];$("#flashcardHint").textContent=flashRevealed?"Пример употребления":"Нажми, чтобы увидеть перевод";$("#flashcardExample").textContent=flashRevealed?`${w[3]} — ${w[4]}`:"";$("#flashcardExample").classList.toggle("hidden",!flashRevealed)});
$("#flashcardNext").addEventListener("click",()=>{const set=flashWords();if(set.length){flashIndex=(flashIndex+1)%set.length;renderFlashcard()}});
$("#flashcardPrev").addEventListener("click",()=>{const set=flashWords();if(set.length){flashIndex=(flashIndex-1+set.length)%set.length;renderFlashcard()}});
$("#flashcardSpeak").addEventListener("click",()=>{const set=flashWords();if(set.length)speakTurkish(set[flashIndex%set.length].w[0])});
function renderSelfTest(){const set=flashWords();if(selfTestIndex>=set.length){const correct=selfTestAnswers.filter(Boolean).length;$("#selfTestCounter").textContent="Результат";$("#selfTestPrompt").textContent=`${correct} из ${set.length} (${Math.round(correct/set.length*100)}%)`;$("#selfTestInput").classList.add("hidden");$("#selfTestFeedback").innerHTML='<p>Проверка завершена! Повтори слова, в которых ошибся.</p>';$("#selfTestCheck").classList.add("hidden");$("#selfTestNext").textContent="Пройти ещё раз ↻";return}const w=set[selfTestIndex].w;$("#selfTestCounter").textContent=`Вопрос ${selfTestIndex+1} из ${set.length}`;$("#selfTestPrompt").textContent=w[1];$("#selfTestInput").value="";$("#selfTestInput").classList.remove("hidden");$("#selfTestFeedback").textContent="";$("#selfTestCheck").classList.remove("hidden");$("#selfTestNext").textContent="Дальше →";selfTestChecked=false;$("#selfTestInput").focus()}
$("#selfTestCheck").addEventListener("click",()=>{if(selfTestChecked||selfTestIndex>=flashWords().length)return;const answer=$("#selfTestInput").value.trim().toLocaleLowerCase("tr");const expected=flashWords()[selfTestIndex].w[0].toLocaleLowerCase("tr");const ok=answer===expected;selfTestAnswers[selfTestIndex]=ok;selfTestChecked=true;const w=flashWords()[selfTestIndex].w;$("#selfTestFeedback").innerHTML=`<div class="builder-feedback"><strong>${ok?"Верно!":"Правильный ответ: "+escapeHTML(w[0])}</strong><p>${escapeHTML(w[3])} — ${escapeHTML(w[4])}</p></div>`});$("#selfTestNext").addEventListener("click",()=>{if(selfTestIndex>=flashWords().length){selfTestIndex=0;selfTestAnswers=[]}else if(!selfTestChecked){showToast("Сначала нажми «Проверить».");return}else selfTestIndex++;renderSelfTest()});$("#selfTestInput").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();if(selfTestChecked){$("#selfTestNext").click()}else{$("#selfTestCheck").click()}}});
function startSelectedQuiz(questions,type){activeQuizQuestions=questions;activeQuizType=type;activeQuestion=0;quizAnswers=[];quizLocked=false;$("#quizPlay").classList.remove("hidden");renderQuestion();$("#quizPlay").scrollIntoView({behavior:"smooth",block:"start"})}
quizQuestions.push(
{q:"Выбери правильное прошедшее время: Dün okula ___.",a:["gidiyorum","gideceğim","gittim","gitmek"],correct:2,why:"Dün — вчера, поэтому нужен суффикс прошедшего времени: gittim."},
{q:"Как правильно сказать «Я не пью кофе»?",a:["Kahve içiyorum değil","Kahve içmiyorum","Kahve yok içmek","Kahve içme"],correct:1,why:"Отрицательная форма настоящего времени: iç-m-iyor-um → içmiyorum."},
{q:"Выбери верную форму множественного числа слова şehir.",a:["şehirlar","şehirler","şehirlər","şehirlerler"],correct:1,why:"Последняя гласная i передаёт вариант -ler: şehirler."},
{q:"Как правильно: «Я иду в школу»?",a:["Okulda gidiyorum","Okuldan gidiyorum","Okula gidiyorum","Okulun gidiyorum"],correct:2,why:"Направление «куда?» выражается суффиксом -a/-e: okula."},
{q:"Выбери перевод «Вчера мы остались дома, потому что было холодно». ",a:["Dün evde kalıyoruz çünkü soğuk","Dün soğuktu ama evde kalıyoruz","Dün soğuk olduğu için evde kaldık","Yarın evde kalacağız çünkü sıcak"],correct:2,why:"Dün указывает на прошлое; kaldık — «мы остались», soğuk olduğu için — «потому что было холодно»."},
{q:"Какой суффикс нужен в слове «ev___» в значении «из дома»?",a:["-e","-de","-den","-in"],correct:2,why:"Направление «откуда?» выражается исходным падежом -dan/-den: evden."},
{q:"Выбери правильную фразу: «У моей сестры есть книга». ",a:["Kız kardeşim kitap var","Kız kardeşimin kitabı var","Kız kardeşim kitapta var","Kız kardeşime kitap var"],correct:1,why:"Конструкция принадлежности: kız kardeşimin kitabı var — у моей сестры есть книга."},
{q:"Что означает «Yarın hava yağmurlu olursa evde kalacağım»?",a:["Вчера дождь шёл, и я остался дома","Если завтра будет дождливо, я останусь дома","Сегодня солнечно, поэтому я выйду","Завтра я обязательно поеду в школу"],correct:1,why:"Yarın — завтра; yağmurlu olursa — если будет дождливо; kalacağım — останусь."},
{q:"Выбери правильное окончание: «Biz Türkçe öğren___».",a:["-iyorum","-iyorsun","-iyoruz","-iyorlar"],correct:2,why:"Для biz (мы) используется окончание -uz/-üz: öğreniyoruz."},
{q:"Как сказать вежливо «Не могли бы вы помочь?»",a:["Yardım eder misiniz?","Yardım ediyorum mu?","Yardım et sen!","Yardım nerede?"],correct:0,why:"Yardım eder misiniz? — вежливая просьба «Не могли бы Вы помочь?»."},
{q:"Выбери правильный вариант: «Я купил два билета».",a:["İki biletler aldım","İki bilet aldım","İki bileti aldılar","İki biletim aldım"],correct:1,why:"После числительного существительное обычно не получает множественное -ler: iki bilet."},
{q:"Как правильно сказать «Мой дом больше твоего»?",a:["Benim evim senin evinden daha büyük","Ben ev sen büyük","Benim evim çok sen","Evimin sen daha büyük"],correct:0,why:"Сравнение: daha büyük — больше; senin evinden — чем твой дом."}
);
$("#startQuiz").addEventListener("click",()=>startSelectedQuiz(quizQuestions,"Основы турецкого"));
$("#startMonthlyQuiz").addEventListener("click",()=>startSelectedQuiz(quizQuestions.slice(0,Math.min(30,quizQuestions.length)),"Месячный тест · 30 вопросов"));
$("#startFinalQuiz").addEventListener("click",()=>startSelectedQuiz(quizQuestions,"Финальный тест A1"));
function startSentenceExam(kind){const count=kind==="Месячный тест предложений"?5:10;const tasks=sentenceTasks.slice(0,count);let idx=0,score=0,selected=[];const box=$("#quizPlay");box.classList.remove("hidden");function draw(){if(idx>=tasks.length){const pct=Math.round(score/tasks.length*100);state.history.unshift({score:pct,correct:score,total:tasks.length,type:kind,date:new Date().toLocaleDateString("ru-RU")});state.history=state.history.slice(0,10);saveState();box.innerHTML=`<div class="quiz-result"><span class="tag">СОСТАВЛЕНИЕ ПРЕДЛОЖЕНИЙ</span><div class="result-score">${pct}%</div><h2>${score} из ${tasks.length} предложений</h2><p>Повтори примеры и попробуй ещё раз, чтобы закрепить порядок слов.</p><button class="btn btn-primary" id="retrySentenceExam">Пройти ещё раз ↻</button></div>`;$("#retrySentenceExam").addEventListener("click",()=>startSentenceExam(kind));renderHistory();return}const t=tasks[idx],bank=[...t.words].sort(()=>Math.random()-.5);selected=[];box.innerHTML=`<div class="quiz-progress-head"><span>ПРЕДЛОЖЕНИЕ ${idx+1} ИЗ ${tasks.length}</span><strong>${Math.round(idx/tasks.length*100)}%</strong></div><div class="mini-track"><span style="width:${idx/tasks.length*100}%"></span></div><h2>Составь предложение</h2><p>Переведи на турецкий: <strong>${escapeHTML(t.ru)}</strong></p><div class="sentence-builder"><div class="sentence-answer" id="examSentenceAnswer">Нажимай на слова ниже…</div><div class="word-bank">${bank.map((w,i)=>`<button class="word-chip" data-exam-word="${i}">${escapeHTML(w)}</button>`).join("")}</div><button class="btn btn-secondary" id="examSentenceUndo">Убрать последнее</button> <button class="btn btn-primary" id="examSentenceCheck">Проверить</button><div id="examSentenceFeedback" class="builder-feedback hidden"></div><button class="btn btn-primary hidden" id="examSentenceNext">Следующее →</button></div>`;const answer=$("#examSentenceAnswer",box);const update=()=>{answer.innerHTML=selected.length?selected.map(w=>`<span class="answer-chip">${escapeHTML(w)}</span>`).join(""):'<span class="muted">Нажимай на слова ниже…</span>'};box.querySelectorAll("[data-exam-word]").forEach(b=>b.addEventListener("click",()=>{if(!b.disabled){selected.push(b.textContent);b.disabled=true;update()}}));$("#examSentenceUndo").addEventListener("click",()=>{selected.pop();box.querySelectorAll("[data-exam-word]").forEach(b=>b.disabled=false);selected.forEach(w=>{const b=[...box.querySelectorAll("[data-exam-word]")].find(x=>x.textContent===w&&!x.disabled);if(b)b.disabled=true});update()});$("#examSentenceCheck").addEventListener("click",()=>{const ok=selected.join(" ").toLocaleLowerCase("tr")===t.tr.toLocaleLowerCase("tr");if(ok)score++;const fb=$("#examSentenceFeedback");fb.classList.remove("hidden");fb.innerHTML=`<strong>${ok?"Правильно!":"Пока не получилось."}</strong><p>${escapeHTML(t.why)}</p><p>Ответ: <strong>${escapeHTML(t.tr)}</strong></p>`;$("#examSentenceCheck").disabled=true;$("#examSentenceNext").classList.remove("hidden")});$("#examSentenceNext").addEventListener("click",()=>{idx++;draw()})}draw();box.scrollIntoView({behavior:"smooth",block:"start"})}
$("#startMonthlySentences").addEventListener("click",()=>startSentenceExam("Месячный тест предложений"));$("#startFinalSentences").addEventListener("click",()=>startSentenceExam("Финальный тест предложений"));
function renderQuestion(){const box=$("#quizPlay");if(activeQuestion>=activeQuizQuestions.length){finishQuiz();return}const q=activeQuizQuestions[activeQuestion];const answered=quizAnswers[activeQuestion]!==undefined;const selected=quizAnswers[activeQuestion];box.innerHTML=`<div class="quiz-progress-head"><span>ВОПРОС ${activeQuestion+1} ИЗ ${activeQuizQuestions.length}</span><strong>${Math.round(activeQuestion/activeQuizQuestions.length*100)}%</strong></div><div class="mini-track"><span style="width:${activeQuestion/activeQuizQuestions.length*100}%"></span></div><h2 class="quiz-question">${escapeHTML(q.q)}</h2><div class="quiz-options">${q.a.map((a,i)=>`<button class="quiz-option ${answered&&i===q.correct?"correct":""} ${answered&&i===selected&&i!==q.correct?"wrong":""}" data-answer="${i}" ${answered?"disabled":""}><span class="option-letter">${["A","B","C","D"][i]}</span>${escapeHTML(a)}</button>`).join("")}</div>${answered?`<div class="quiz-feedback ${selected===q.correct?"good":"bad"}">${selected===q.correct?"Отлично! ":"Разберём ошибку. "}${escapeHTML(q.why)}</div><div class="quiz-next"><button class="btn btn-primary" id="nextQuestion">${activeQuestion===activeQuizQuestions.length-1?"Посмотреть результат":"Следующий вопрос"} →</button></div>`:""}`;box.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>{if(quizAnswers[activeQuestion]!==undefined)return;quizAnswers[activeQuestion]=Number(b.dataset.answer);renderQuestion()}));const next=$("#nextQuestion");if(next)next.addEventListener("click",()=>{activeQuestion++;renderQuestion()})}
function finishQuiz(){const correct=quizAnswers.filter((a,i)=>a===activeQuizQuestions[i].correct).length;const percent=Math.round(correct/activeQuizQuestions.length*100);state.history.unshift({score:percent,correct,total:activeQuizQuestions.length,type:activeQuizType,date:new Date().toLocaleDateString("ru-RU"),passed:percent>=80});state.history=state.history.slice(0,10);saveState();$("#quizPlay").innerHTML=`<div class="quiz-result"><div class="quiz-big-icon" style="margin:0 auto 15px">${percent>=80?"✓":"↻"}</div><span class="tag">${percent>=80?"ТЕСТ СДАН":"НУЖНО ПОВТОРИТЬ"}</span><div class="result-score">${percent}%</div><h2>${percent>=80?"Harika! Отличная работа!":"Пока недостаточно для зачёта"}</h2><p>Правильных ответов: ${correct} из ${activeQuizQuestions.length}. Для зачёта нужно не менее 80%. ${percent>=80?"Результат засчитан.":"Разбери объяснения и пройди тест ещё раз."}</p><button class="btn btn-primary" id="retryQuiz">Пройти ещё раз ↻</button></div>`;$("#retryQuiz").addEventListener("click",()=>startSelectedQuiz(activeQuizQuestions,activeQuizType));renderHistory()}
function renderHistory(){const el=$("#quizHistory");if(!el)return;if(!state.history.length){el.innerHTML='<div class="empty-state">Пока нет результатов. Пройди свой первый тест!</div>';return}el.innerHTML=state.history.map(h=>`<div class="history-item"><div><strong>Тест «${escapeHTML(h.type||"Основы турецкого") }»</strong><small>${escapeHTML(h.date)} · ${h.correct} из ${h.total} ответов</small></div><div class="history-score">${h.score}%</div></div>`).join("")}
function renderStats(){const known=state.known.length,completed=state.completed.length,last=state.history[0];state.xp=completed*25+known*5+state.history.reduce((sum,h)=>sum+Math.round(h.score/10),0);$("#learnedWords").textContent=known;$("#completedLessons").textContent=completed;$("#quizScore").textContent=last?`${last.score}%`:"—";$("#wordTrack").style.width=`${known/words.length*100}%`;$("#lessonTrack").style.width=`${completed/lessons.length*100}%`;$("#quizTrack").style.width=`${last?last.score:0}%`;$("#progressWords").textContent=known;$("#progressLessons").textContent=completed;$("#progressXP").textContent=`${state.xp||0} XP`;const pct=Math.min(100,Math.round(completed/lessons.length*100));$("#levelPercent").textContent=`${pct}%`;$("#levelTrack").style.width=`${pct}%`;$("#streakCount").textContent=`${state.streak||0} ${(state.streak||0)===1?"день":"дн."}`;$("#missionWords").textContent=`${Math.min(5,known)} / 5`;$("#missionLessons").textContent=`${completed>0?1:0} / 1`;const level=state.initialLevel||(completed>=8?"B1":completed>=4?"A2":"A1");const levelEl=$("#headerLevel");if(levelEl)levelEl.textContent=`Уровень ${level}`;const xp=state.xp||0;const xpEl=$("#levelDropdownXP");if(xpEl)xpEl.textContent=`${xp} XP`;const wordsEl=$("#levelDropdownWords");if(wordsEl)wordsEl.textContent=known;const lessonsEl=$("#levelDropdownLessons");if(lessonsEl)lessonsEl.textContent=completed;const streakEl=$("#levelDropdownStreak");if(streakEl)streakEl.textContent=`${state.streak||0} дн.`;const levelName=$("#levelDropdownName");if(levelName)levelName.textContent=level+({A1:" · Начинающий",A2:" · Базовый",B1:" · Средний"}[level]||"");const xpTrack=$("#levelDropdownTrack");if(xpTrack)xpTrack.style.width=`${Math.min(100,Math.round((xp%100)/100*100))}%`;const xpHint=$("#levelDropdownHint");if(xpHint)xpHint.textContent=`До следующей отметки: ${100-(xp%100)} XP. За завершённый урок — 25 XP, за выученное слово — 5 XP.`;const grid=$("#achievementGrid");if(grid){const badges=[{icon:"🌱",title:"Первый шаг",desc:"Заверши первый урок",ok:completed>=1},{icon:"📚",title:"Словарик",desc:"Выучи 10 слов",ok:known>=10},{icon:"🧠",title:"Практика",desc:"Пройди первый тест",ok:state.history.length>=1},{icon:"🔥",title:"Ритм",desc:"Занимайся 3 дня подряд",ok:(state.streak||0)>=3},{icon:"🎓",title:"Ученик A2",desc:"Заверши 4 урока",ok:completed>=4},{icon:"🏆",title:"Слово за словом",desc:"Выучи все слова подборки",ok:known>=words.length}];grid.innerHTML=badges.map(b=>`<article class="achievement ${b.ok?"unlocked":""}"><span class="achievement-icon">${b.icon}</span><div><strong>${b.title}</strong><small>${b.desc}</small></div><span class="achievement-status">${b.ok?"Получено":"Закрыто"}</span></article>`).join("")}renderHistory()}
$("#resetProgress").addEventListener("click",()=>{if(confirm("Точно сбросить выученные слова, уроки и результаты тестов?")){state={known:[],completed:[],history:[],streak:0,xp:0};saveState();renderVocabulary();renderHistory();showToast("Прогресс сброшен.")}});

// Отдельный тренажёр слов для подготовки к STS
const stsWords = [
 ["Alışveriş","Покупки","Alışveriş yapıyorum.","Я делаю покупки."],
 ["Alışkanlık","Привычка","Bu benim iyi bir alışkanlığım.","Это моя хорошая привычка."],
 ["Tatil","Отпуск","Yazın tatile gidiyorum.","Летом я еду в отпуск."],
 ["Yolculuk","Путешествие","Yolculuk uzun sürdü.","Путешествие длилось долго."],
 ["Davet","Приглашение","Davet için teşekkürler.","Спасибо за приглашение."],
 ["Hediye","Подарок","Sana bir hediye aldım.","Я купил(а) тебе подарок."],
 ["Sağlık","Здоровье","Sağlık çok önemlidir.","Здоровье очень важно."],
 ["Hastalık","Болезнь","Bu hastalık zor değil.","Эта болезнь несложная."],
 ["Komşu","Сосед","Komşum çok nazik.","Мой сосед очень вежливый."],
 ["Misafir","Гость","Bu akşam misafirimiz var.","Сегодня вечером у нас гости."],
 ["Unutmak","Забывать","Ödevimi unutmak istemiyorum.","Я не хочу забывать домашнее задание."],
 ["Hatırlamak","Помнить","Bu günü hatırlıyorum.","Я помню этот день."],
 ["Beklemek","Ждать","Otobüsü bekliyorum.","Я жду автобус."],
 ["Seçmek","Выбирать","Bir kitap seçiyorum.","Я выбираю книгу."],
 ["Değiştirmek","Менять","Planımı değiştirmek istiyorum.","Я хочу изменить свой план."],
 ["Anlatmak","Рассказывать","Bana hikâyeni anlat.","Расскажи мне свою историю."],
 ["Hazırlamak","Подготавливать","Akşam yemeğini hazırlıyorum.","Я готовлю ужин."],
 ["Yorulmak","Уставать","Çok çalışınca yoruluyorum.","Когда много работаю, я устаю."],
 ["Dinlenmek","Отдыхать","Hafta sonu dinleniyorum.","На выходных я отдыхаю."],
 ["Eğlenmek","Веселиться","Arkadaşlarımla eğleniyorum.","Я весело провожу время с друзьями."],
 ["Pahalı","Дорогой","Bu telefon çok pahalı.","Этот телефон очень дорогой."],
 ["Ucuz","Дешёвый","Bu çanta ucuz.","Эта сумка дешёвая."],
 ["Rahat","Удобный","Bu koltuk çok rahat.","Это кресло очень удобное."],
 ["Meşgul","Занятый","Şu anda meşgulüm.","Сейчас я занят(а)."],
 ["Mutlu","Счастливый","Bugün çok mutluyum.","Сегодня я очень счастлив(а)."],
 ["Üzgün","Грустный","Neden üzgünsün?","Почему ты грустишь?"],
 ["Heyecanlı","Взволнованный","Sınav için heyecanlıyım.","Я волнуюсь из-за экзамена."],
 ["Yardımcı","Помощник","O çok yardımcı biri.","Он/она очень отзывчивый человек."],
 ["Farklı","Разный","İki fikir farklı.","Две идеи разные."],
 ["Benzer","Похожий","Bu iki kelime benzer.","Эти два слова похожи."],
 ["Başarmak","Добиваться успеха","Çok çalışarak başarmak istiyorum.","Я хочу добиться успеха усердной работой."],
 ["Başarılı","Успешный","O başarılı bir öğrenci.","Он/она успешный ученик."],
 ["Başarısız","Неудачный; потерпевший неудачу","Bu başarısız bir denemeydi.","Это была неудачная попытка."],
 ["Gelişmek","Развиваться","Türkçem her gün gelişiyor.","Мой турецкий развивается каждый день."],
 ["Geliştirmek","Улучшать; развивать","Kendimi geliştirmek istiyorum.","Я хочу развивать себя."],
 ["Araştırmak","Исследовать","Bu konuyu araştırıyorum.","Я исследую эту тему."],
 ["Fark etmek","Замечать","Hatasını fark etti.","Он/она заметил(а) свою ошибку."],
 ["Karar vermek","Принимать решение","Bugün karar vermem gerekiyor.","Мне нужно принять решение сегодня."],
 ["Katılmak","Участвовать","Toplantıya katılacağım.","Я буду участвовать во встрече."],
 ["Vazgeçmek","Отказываться; сдаваться","Hayalimden vazgeçmek istemiyorum.","Я не хочу отказываться от своей мечты."],
 ["Etkilemek","Влиять","Bu karar herkesi etkiliyor.","Это решение влияет на всех."],
 ["Davranmak","Вести себя","Nazik davranmalısın.","Тебе следует вести себя вежливо."],
 ["Gerekmek","Быть необходимым; требоваться","Daha fazla çalışmam gerekiyor.","Мне нужно больше заниматься."],
 ["Önermek","Предлагать","Bana yeni bir kitap önerdi.","Он/она предложил(а) мне новую книгу."],
 ["Gerçekleşmek","Осуществляться; происходить","Hayalim sonunda gerçekleşti.","Моя мечта наконец осуществилась."],
 ["Hata","Ошибка","Hata yapmak normaldir.","Ошибаться — это нормально."],
 ["Ders çıkarmak","Извлекать урок","Hatalarımızdan ders çıkarmalıyız.","Мы должны извлекать уроки из своих ошибок."],
 ["Sabırlı","Терпеливый","Sabırlı olmak önemlidir.","Важно быть терпеливым."],
 ["Kararlı","Решительный","Kararlı bir insan hedefinden vazgeçmez.","Решительный человек не отказывается от своей цели."],
 ["Kendini geliştirmek","Развивать себя; самосовершенствоваться","Her gün kendimi geliştirmeye çalışıyorum.","Каждый день я стараюсь развивать себя."],
 ["Başarısızlık","Неудача","Başarısızlık bize bir şey öğretebilir.","Неудача может чему-то нас научить."]
];
// Расширенная лексика для экзамена: примеры подобраны на уровнях B1, B2 и C1.
const stsAdvancedWords = [
 ["Etkileşim","Взаимодействие","İnsanlar arasındaki etkileşim iletişimi güçlendirir.","Взаимодействие между людьми укрепляет общение.","B1"],
 ["Sorumluluk üstlenmek","Брать на себя ответственность","Projede daha fazla sorumluluk üstlenmek istiyorum.","Я хочу взять на себя больше ответственности в проекте.","B1"],
 ["Önlem almak","Принимать меры","Sorun büyümeden önce gerekli önlemleri almalıyız.","Нам следует принять необходимые меры, прежде чем проблема усугубится.","B1"],
 ["Karşılaştırmak","Сравнивать","İki yöntemi karşılaştırarak en uygun olanı seçtik.","Сравнив два метода, мы выбрали наиболее подходящий.","B1"],
 ["Göz önünde bulundurmak","Принимать во внимание","Karar verirken bütün seçenekleri göz önünde bulundurmalısın.","Принимая решение, ты должен учитывать все варианты.","B1"],
 ["Alışveriş alışkanlığı","Покупательская привычка","İnsanların alışveriş alışkanlıkları zamanla değişiyor.","Покупательские привычки людей со временем меняются.","B1"],
 ["Ulaşım imkânı","Транспортная доступность","Bu bölgede toplu taşıma imkânları oldukça gelişmiştir.","В этом районе довольно хорошо развиты возможности общественного транспорта.","B1"],
 ["Beklentiyi karşılamak","Оправдывать ожидания","Yeni hizmet müşterilerin beklentilerini karşıladı.","Новая услуга оправдала ожидания клиентов.","B1"],
 ["Farkındalık yaratmak","Повышать осведомлённость","Kampanya çevre sorunları hakkında farkındalık yaratmayı amaçlıyor.","Кампания направлена на повышение осведомлённости об экологических проблемах.","B1"],
 ["İş birliği yapmak","Сотрудничать","Başarılı olmak için farklı ekiplerle iş birliği yapıyoruz.","Чтобы добиться успеха, мы сотрудничаем с разными командами.","B1"],
 ["Güvenilir kaynak","Надёжный источник","Araştırmanda güvenilir kaynaklardan yararlanmalısın.","В исследовании тебе следует пользоваться надёжными источниками.","B1"],
 ["Zamanı verimli kullanmak","Эффективно использовать время","Zamanı verimli kullanmak sınava hazırlanırken çok önemlidir.","Эффективно использовать время очень важно при подготовке к экзамену.","B1"],
 ["Olumlu yaklaşım","Позитивный подход","Olumlu yaklaşım zor durumlarla başa çıkmamıza yardımcı olur.","Позитивный подход помогает нам справляться с трудными ситуациями.","B1"],
 ["Görüş bildirmek","Высказывать мнение","Toplantıda herkesin görüş bildirmesine fırsat verildi.","На собрании каждому дали возможность высказать своё мнение.","B1"],
 ["Sonuç çıkarmak","Делать вывод","Verileri dikkatlice incelemeden sonuç çıkarmak doğru değildir.","Неправильно делать выводы, не изучив данные внимательно.","B1"],
 ["Kayda değer","Значительный; заслуживающий внимания","Son yıllarda bu alanda kayda değer bir ilerleme yaşandı.","За последние годы в этой области произошёл значительный прогресс.","B2"],
 ["Tutarlı","Последовательный; согласованный","Savunduğu fikirler kendi içinde tutarlı olmalıdır.","Идеи, которые он отстаивает, должны быть внутренне последовательными.","B2"],
 ["Çelişki","Противоречие","Açıklaması ile elde edilen sonuçlar arasında bir çelişki var.","Между его объяснением и полученными результатами есть противоречие.","B2"],
 ["Öngörmek","Предвидеть; прогнозировать","Uzmanlar ekonomik büyümenin yavaşlayacağını öngörüyor.","Эксперты прогнозируют замедление экономического роста.","B2"],
 ["Belirleyici rol oynamak","Играть решающую роль","Eğitim, bireyin geleceğini şekillendirmede belirleyici rol oynar.","Образование играет решающую роль в формировании будущего человека.","B2"],
 ["Kaynakları tüketmek","Истощать ресурсы","Aşırı tüketim doğal kaynakları hızla tüketiyor.","Чрезмерное потребление быстро истощает природные ресурсы.","B2"],
 ["Kapsamlı","Всесторонний; обширный","Rapor, konuyla ilgili kapsamlı bir değerlendirme sunuyor.","Отчёт предлагает всестороннюю оценку данной темы.","B2"],
 ["Varsayım","Предположение","Bu varsayımı doğrulamak için ek araştırma gerekiyor.","Чтобы подтвердить это предположение, необходимо дополнительное исследование.","B2"],
 ["Kaçınılmaz","Неизбежный","Teknolojik değişimlerin bazı meslekleri etkilemesi kaçınılmazdır.","Неизбежно, что технологические изменения повлияют на некоторые профессии.","B2"],
 ["Öncelik vermek","Отдавать приоритет","Belediye, toplu taşımaya öncelik vermeyi planlıyor.","Муниципалитет планирует отдавать приоритет общественному транспорту.","B2"],
 ["Uzlaşmaya varmak","Приходить к компромиссу","Taraflar uzun görüşmelerin ardından uzlaşmaya vardı.","После долгих переговоров стороны пришли к компромиссу.","B2"],
 ["Verimlilik","Производительность; эффективность","Yeni sistem iş verimliliğini önemli ölçüde artırdı.","Новая система значительно повысила эффективность работы.","B2"],
 ["Kamuoyu","Общественное мнение","Karar, kamuoyunda geniş çaplı tartışmalara yol açtı.","Это решение вызвало широкие обсуждения в обществе.","B2"],
 ["Sürdürülebilirlik","Устойчивое развитие","Sürdürülebilirlik, ekonomik ve çevresel hedeflerin birlikte ele alınmasını gerektirir.","Устойчивое развитие требует совместного рассмотрения экономических и экологических целей.","B2"],
 ["Nedensellik ilişkisi","Причинно-следственная связь","Araştırma, iki değişken arasında doğrudan bir nedensellik ilişkisi kanıtlamıyor.","Исследование не доказывает прямую причинно-следственную связь между двумя переменными.","B2"],
 ["Müteakip","Последующий; следующий","Müteakip toplantıda alınan kararlar kamuoyuyla paylaşılacak.","Решения, принятые на следующем заседании, будут опубликованы для общественности.","C1"],
 ["Mütemadiyen","Непрерывно; постоянно","Şirket, değişen koşullara mütemadiyen uyum sağlamak zorunda.","Компания вынуждена постоянно адаптироваться к меняющимся условиям.","C1"],
 ["Tahayyül etmek","Воображать; представлять","Böylesine karmaşık bir sonucu önceden tahayyül etmek güçtü.","Было трудно заранее представить настолько сложный результат.","C1"],
 ["Müteşekkir olmak","Быть признательным","Desteğiniz için size müteşekkir olduğumu belirtmek isterim.","Я хотел(а) бы выразить вам признательность за поддержку.","C1"],
 ["İtibarıyla","По состоянию на; с точки зрения","Mevcut veriler itibarıyla projenin tamamlanması mümkün görünüyor.","С учётом имеющихся данных завершение проекта кажется возможным.","C1"],
 ["Müphem","Неясный; расплывчатый","Metindeki bazı ifadeler oldukça müphem olduğu için yanlış anlaşılabilir.","Некоторые выражения в тексте довольно расплывчаты и могут быть неправильно поняты.","C1"],
 ["Müspet katkı","Положительный вклад","Gönüllü çalışmalar toplumun gelişimine müspet katkı sağlayabilir.","Волонтёрская деятельность может внести положительный вклад в развитие общества.","C1"],
 ["Tezadı ortaya koymak","Выявлять противоположность","Yazar, iki yaklaşım arasındaki tezatı örneklerle ortaya koyuyor.","Автор на примерах выявляет противоположность двух подходов.","C1"],
 ["Müteakip süreç","Последующий процесс","Müteakip süreçte elde edilen bulgular ayrıca değerlendirilecek.","Результаты, полученные на последующем этапе, будут рассмотрены отдельно.","C1"],
 ["İvedilikle","Безотлагательно; незамедлительно","Başvuruların ivedilikle incelenmesi gerektiği bildirildi.","Сообщили, что заявки необходимо рассмотреть безотлагательно.","C1"],
 ["Müktesebat","Накопленный опыт; свод знаний","Ülkenin bilimsel müktesebatı uluslararası projelerle güçleniyor.","Научный потенциал страны укрепляется благодаря международным проектам.","C1"],
 ["Teşekkül etmek","Формироваться; складываться","Toplumsal normlar tarihsel koşullar içinde teşekkül eder.","Общественные нормы формируются в исторических условиях.","C1"],
 ["Mütecanis","Однородный; единообразный","Araştırma grubu, mütecanis özelliklere sahip katılımcılardan oluşuyor.","Исследовательская группа состоит из участников с однородными характеристиками.","C1"],
 ["Muvafakat etmek","Давать согласие","Katılımcıların kişisel verilerinin kullanılmasına muvafakat etmesi gerekiyor.","Участники должны дать согласие на использование своих персональных данных.","C1"],
 ["İstisnai durum","Исключительная ситуация","Bu kural yalnızca istisnai durumlarda uygulanmayabilir.","Это правило может не применяться только в исключительных ситуациях.","C1"],
 ["Müteallik","Касающийся; относящийся к","Başvuruya müteallik belgelerin eksiksiz sunulması gerekiyor.","Документы, относящиеся к заявлению, необходимо предоставить полностью.","C1"]
];
stsWords.unshift(...stsAdvancedWords);

// Слова и выражения, распознанные на 23 скриншотах колоды AnkiDroid.
// Две записи Card 1 / Card 2 на скриншотах относятся к одной заметке, поэтому повторы объединены.
const stsScreenshotWords = [
["Aynen öyle","Именно так"],["Amaç","Цель"],["Analiz","Анализ"],["Ancak","Однако; но"],["Ardından","После этого; вслед за"],["Argüman","Аргумент"],["Artık","Теперь; больше (не)"],["Artık öyle yapmam","Я больше так не буду"],["Asla","Никогда; ни в коем случае"],["Aslında","На самом деле"],["Avantaj","Преимущество"],["Avantajları","Преимущества"],["Avantajlandırmak","Давать преимущество"],["Ayrıca","Кроме того"],["Ayırt edici özellik","Отличительная особенность"],["Aşağıda","Ниже"],["Bakarım","Посмотрю; я посмотрю"],["Basit","Простой"],["Bayan","Госпожа; женщина"],["Bazen","Иногда"],["Bağımlı","Зависимый"],["Bağımsız","Независимый"],
["Bağımsız bir devlet","Независимое государство"],["Başlangıçta","Вначале"],["Bebek","Младенец"],["Belirleyici","Определяющий"],["Belirleyici bir faktör","Решающий фактор"],["Belirli","Определённый"],["Belirsiz","Неопределённый"],["Belki","Возможно; может быть"],["Bey","Господин"],["Bilindiği üzere","Как известно"],["Biriktirmek","Накапливать; копить"],["Para biriktirmek","Копить деньги"],["Deneyim","Опыт"],["Bu bilgilerden bir çıkarım yapabiliriz","Из этой информации мы можем сделать вывод"],["Bulgular","Результаты; выводы исследования"],["Böyle kitaplar güzel","Такие книги хорошие"],["Canı sıkılmak","Скучать; испытывать скуку"],
["Disiplin","Дисциплина"],["Durum","Ситуация; положение"],["Elbette","Конечно"],["Elde etmek","Получать; добиваться"],["Eleştirmek","Критиковать"],["Elinden gelmek","Быть в чьих-либо силах; мочь"],["Emin olmak","Быть уверенным"],["Etki","Влияние; эффект"],["Etkili","Эффективный; действенный"],["Etrafında","Вокруг"],["Fakat","Однако; но"],["Faktör","Фактор"],["Fark etmez","Не имеет значения"],["Faydalı","Полезный"],["Fikri somutlaştırmak","Конкретизировать мысль"],["Fırsat","Возможность; шанс"],["Gelişim","Развитие"],["Geliştirmek","Развивать; улучшать"],["Genellikle","Обычно; как правило"],["Gerekli","Необходимый"],["Gerekçelendirmek","Обосновывать"],["Kararını gerekçelendirdi","Он/она обосновал(а) своё решение"],
["Gerçekleştirmek","Осуществлять; реализовывать"],["Gerçeklik","Реальность"],["Gerçekten","Действительно"],["Geçerli","Действительный; актуальный"],["Geçici","Временный"],["Geçmiş olsun","Поправляйся; пусть скорее пройдёт"],["Görev","Задача; обязанность"],["Göz atmak","Бегло просматривать"],["Gülümsemek","Улыбаться"],["Günümüzde","В наши дни"],["Hoşuna gelmek","Нравиться"],["Güç","Сила; мощь"],["Hak","Право"],["Hakkında","О; относительно"],["Haklı olmak","Быть правым"],["Hal","Состояние; положение"],["Harika","Прекрасный; великолепный"],["Gözlerin çok harika","У тебя прекрасные глаза"],["Karşılaştırmak","Сравнивать"],["Katılmak","Участвовать; присоединяться"],["Kaybetmek","Терять; проигрывать"],["Kendine iyi bak","Береги себя"],["Kişi","Человек; лицо"],["Kolay gelsin","Удачи в работе"],["Kontrol etmek","Контролировать; проверять"],["Konuyu örneklendirmek","Иллюстрировать тему примерами"],
["Merak etmek","Интересоваться; задаваться вопросом"],["Modern","Современный"],["Muhteşem","Великолепный"],["Mülakat","Собеседование; интервью"],["Mülakat yapıldı","Собеседование состоялось"],["Mümkün","Возможный"],["Nadir","Редкий"],["Nesnel","Объективный"],["Nesnel bir görüş","Объективное мнение"],["Neyse","Ладно; впрочем"],["Nihayet","Наконец"],["Norm","Норма"],["Sermaye","Капитал"],["Sistem","Система"],["Sonunda","В конце; наконец"],["Sorumluluk","Ответственность"],["Sorun","Проблема"],["Sorunun nedenini saptamak gerekiyor","Нужно определить причину проблемы"],["Saptamak","Устанавливать; определять"],["Standart","Стандарт"],["Strateji","Стратегия"],["Sunum","Презентация; доклад"],["Sürekli","Постоянный; непрерывный"],["Teori","Теория"],["Titiz","Тщательный; аккуратный"],["Titiz çalışmayı seviyorum","Я люблю работать тщательно"],
["Umumi","Общий; общественный"],["Uygun","Подходящий; соответствующий"],["Vurgu","Ударение; акцент"],["Yakında","Скоро; поблизости"],["Yani","То есть"],["Yanılmak","Ошибаться"],["Yanında","Рядом; возле"],["Yerine","Вместо"],["Yeterli","Достаточный"],["Yol açmak","Приводить к; вызывать"],["Çalışmak zengin olmaya yol açtı","Работа привела к богатству"],["Yorum","Комментарий; мнение"],["Yukarıda","Выше"],["Yöntem","Метод"],["Zararlı","Вредный"],["Zarar","Вред; ущерб"],["Zayıf","Слабый"],["Zayıflık","Слабость"],["Zor gelmek","Казаться трудным"],["Zorunda olmak","Быть вынужденным"],["Öncelikle","Прежде всего"],["Özellikle","Особенно"],["Özgüven","Уверенность в себе"],["Öznel","Субъективный"],["İfade etmek","Выражать"],["İhtiyatlı","Осторожный"],["İhtiyaç","Потребность; нужда"],["İlgilenmek","Интересоваться; заниматься"],["Antrenmanla ilgilenirim, ancak çok ağır","Я занимаюсь тренировками, но они очень тяжёлые"],["İlginç","Интересный"],["İmkân","Возможность"],["İnovasyon","Инновация"],["İnsanlık","Человечество"],["İstatistik","Статистика"],["İtiraz etmek","Возражать"],["Şaka yapıyorum","Я шучу"],
["Hissetmek","Чувствовать"],["Hükümet","Правительство"],["İnanılmaz","Невероятный"],["Kadar","До; настолько; столько же"],["Kalıcı","Постоянный; долговременный"],["Kanımca","По моему мнению"],["Kanıt","Доказательство"],["Karşı çıkmak","Выступать против"],["Hatta","Более того; даже"],["Hava durumu değişti","Погода изменилась"],["Değişken","Переменный; изменчивый"],["Hayal","Мечта; воображение"],["Hedef","Цель"],["Henüz","Ещё; пока"],["Herhalde","Наверное"],["Hipotez","Гипотеза"],["Olumlu","Положительный"],["Olumsuz","Отрицательный"],["Oysa","Между тем; тогда как"],["Peki","Хорошо; ладно"],["Popüler","Популярный"],["Potansiyel","Потенциал"],["Pratikte","На практике"],["Rekabet","Конкуренция"],["Riskli","Рискованный"],["Sağlamak","Обеспечивать"],["Süreç","Процесс"],["Sınırlılık yok","Ограничений нет"],["Tahmin etmek","Предполагать; прогнозировать"],["Sonucu tahmin ettim","Я предсказал(а) результат"],["Talep arttı","Спрос вырос"],["Tamam","Хорошо; готово"],["Tehlikeli","Опасный"],["Kural","Правило"],["Kısacası","Короче говоря"],["Kız","Девочка; девушка"],["Lokanta","Ресторан; закусочная"],["Lütfen","Пожалуйста"],["Maalesef","К сожалению"],["Mantıklı","Логичный; разумный"],["Masraf","Расход"],["Mecbur olmak","Быть обязанным; быть вынужденным"],["Memnun","Довольный"],["Zorunda olmak","Быть вынужденным"],
["Yanılmak: Hayatta yolunu kaybeden gençler var","Ошибочно считать, что в жизни есть только один путь для молодых людей"],["Bence anne ve babaları onları kontrol etmediği için bu sorun toplumda yaşanıyor","По моему мнению, эта проблема существует в обществе, потому что родители не контролируют их"],["Türkçe zor geliyor, özellikle konuşma bölümü","Турецкий даётся трудно, особенно разговорная часть"],["Şimdi bu görüşüme yorum veririm","Теперь я выскажу мнение по этому поводу"]
];
// Защита от пустых/undefined элементов в исходном списке слов.
for (let i = stsWords.length - 1; i >= 0; i--) {
  if (!Array.isArray(stsWords[i]) || !stsWords[i].length || typeof stsWords[i][0] !== 'string') stsWords.splice(i, 1);
}
const stsScreenshotSeen = new Set(stsWords.map(w=>w[0].toLocaleLowerCase('tr')));
for (const [tr,ru] of stsScreenshotWords) {
  const k=tr.toLocaleLowerCase('tr');
  if (!stsScreenshotSeen.has(k)) { stsWords.push([tr,ru,"",""]); stsScreenshotSeen.add(k); }
}


let stsCardIndex=0, stsCardOpen=false, stsGameMode="meaning", stsRound=[], stsRoundIndex=0, stsScore=0, stsAnswered=false;
let stsKnown=JSON.parse(localStorage.getItem("turkce_sts_known")||"[]");
let stsReview=JSON.parse(localStorage.getItem("turkce_sts_review")||"[]");
function stsSave(){localStorage.setItem("turkce_sts_known",JSON.stringify(stsKnown));localStorage.setItem("turkce_sts_review",JSON.stringify(stsReview));}
function stsShuffle(a){return [...a].sort(()=>Math.random()-.5)}
function initStsPage(){renderStsCard();renderStsProgress();renderStsReview();if(!stsRound.length)startStsGame();}
function renderStsProgress(){const n=stsKnown.length;const pct=Math.round(n/stsWords.length*100);const count=document.getElementById("stsLearnedCount");if(count)count.textContent=n;const label=document.getElementById("stsProgressLabel");if(label)label.textContent=pct+"%";const bar=document.getElementById("stsProgressBar");if(bar)bar.style.width=pct+"%";}
function renderStsCard(){const w=stsWords[stsCardIndex];if(!w)return;document.getElementById("stsCardCounter").textContent=`Карточка ${stsCardIndex+1} из ${stsWords.length}`;document.getElementById("stsCardWord").textContent=w[0];document.getElementById("stsCardTranslation").textContent=w[1];document.getElementById("stsCardExample").textContent=w[2]+" — "+w[3];document.getElementById("stsCardCategory").textContent=/mak$|mek$/.test(w[0])?"Глагол":"Слово";document.getElementById("stsCardHint").textContent=stsCardOpen?"Перевод и пример":"Нажми, чтобы увидеть перевод";document.getElementById("stsCardTranslation").classList.toggle("visible",stsCardOpen);document.getElementById("stsCardExample").classList.toggle("visible",stsCardOpen);document.getElementById("stsCardNext").classList.toggle("hidden",!stsKnown.includes(stsCardIndex));document.getElementById("stsCardKnown").classList.toggle("hidden",stsKnown.includes(stsCardIndex));}
function stsCardMove(delta){stsCardIndex=(stsCardIndex+delta+stsWords.length)%stsWords.length;stsCardOpen=false;renderStsCard();}
function renderStsReview(){const el=document.getElementById("stsReviewList");if(!el)return;const list=stsReview.filter(i=>!stsKnown.includes(i));el.innerHTML=list.length?list.map(i=>`<span class="sts-review-chip"><strong>${escapeHTML(stsWords[i][0])}</strong> — ${escapeHTML(stsWords[i][1])}</span>`).join(""):'<p class="muted">Пока все слова новые. Начни игру — здесь появятся слова, которые стоит повторить.</p>';}
function startStsGame(){const pool=stsDayWords();stsRound=stsShuffle(pool).slice(0,Math.min(10,pool.length));stsRoundIndex=0;stsScore=0;stsAnswered=false;if(stsGameMode==="pairs"){renderStsPairGame();return;}renderStsQuestion();}
function renderStsPairGame(){const pool=stsShuffle(stsDayWords()).slice(0,Math.min(6,stsDayWords().length));let selected=null,matched=new Set();const host=document.getElementById("stsGameOptions");document.getElementById("stsGameCounter").textContent=`Найди ${pool.length} пар` ;document.getElementById("stsGameScore").textContent="Пар найдено: 0";document.getElementById("stsGameModeLabel").textContent="НАЙДИ ПАРУ";document.getElementById("stsGamePromptLabel").textContent="Нажми на турецкое слово, затем на его перевод";document.getElementById("stsGamePrompt").textContent=`День ${stsGameDay+1}`;document.getElementById("stsGameFeedback").textContent="";document.getElementById("stsGameNext").disabled=true;host.classList.add("sts-pair-grid");host.innerHTML="";const tiles=stsShuffle(pool.map((w,i)=>({id:i,text:w[0],side:"tr"})).concat(pool.map((w,i)=>({id:i,text:w[1],side:"ru"}))));tiles.forEach(t=>{const b=document.createElement("button");b.className="sts-option sts-pair-tile";b.textContent=t.text;b.addEventListener("click",()=>{if(matched.has(t.id)||b.disabled)return;if(!selected){selected={...t,button:b};b.classList.add("selected");return;}if(selected.side!==t.side&&selected.id===t.id){matched.add(t.id);selected.button.classList.add("correct");b.classList.add("correct");selected.button.disabled=b.disabled=true;stsScore++;document.getElementById("stsGameScore").textContent=`Пар найдено: ${stsScore}`;document.getElementById("stsGameFeedback").textContent="Верно! Отличная пара.";if(matched.size===pool.length){document.getElementById("stsGameFeedback").textContent="Отлично! Все пары найдены.";document.getElementById("stsGameNext").disabled=false;}}else{document.getElementById("stsGameFeedback").textContent="Не совпало — попробуй ещё раз.";selected.button.classList.remove("selected");}selected=null;});host.append(b);});}
function renderStsQuestion(){document.getElementById("stsGameOptions")?.classList.remove("sts-pair-grid");const w=stsRound[stsRoundIndex];if(!w)return;document.getElementById("stsGameCounter").textContent=`Вопрос ${stsRoundIndex+1} из ${stsRound.length}`;document.getElementById("stsGameScore").textContent="Верно: "+stsScore;document.getElementById("stsGameFeedback").textContent="";document.getElementById("stsGameNext").disabled=true;stsAnswered=false;let prompt,label,options=[];if(stsGameMode==="meaning"){prompt=w[0];label="Что означает это слово?";options=stsShuffle([w,...stsShuffle(stsDayWords().filter(x=>x!==w)).slice(0,3)]).map(x=>({text:x[1],correct:x===w}));document.getElementById("stsGameModeLabel").textContent="УГАДАЙ ПЕРЕВОД";}else{prompt=w[1];label="Собери турецкое слово из букв";const letters=stsShuffle([...w[0]]);options=letters.map((ch,i)=>({text:ch,letter:true,index:i}));document.getElementById("stsGameModeLabel").textContent="СОБЕРИ СЛОВО";}document.getElementById("stsGamePromptLabel").textContent=label;document.getElementById("stsGamePrompt").textContent=prompt;const host=document.getElementById("stsGameOptions");host.innerHTML="";if(stsGameMode==="meaning"){options.forEach(o=>{const b=document.createElement("button");b.className="sts-option";b.textContent=o.text;b.addEventListener("click",()=>answerStsMeaning(o.correct,b,w));host.append(b);});}else{let built="";const answer=document.createElement("div");answer.className="sts-built-word";answer.textContent="Нажимай на буквы ниже";host.append(answer);const tiles=document.createElement("div");tiles.className="sts-letter-tiles";options.forEach((o)=>{const b=document.createElement("button");b.className="sts-letter";b.textContent=o.text===" "?"␣":o.text;b.title=o.text===" "?"Пробел":o.text;b.addEventListener("click",()=>{if(stsAnswered||b.disabled)return;built+=o.text;answer.textContent=built;b.disabled=true;if(built.length===w[0].length){const ok=built.toLocaleLowerCase("tr")===w[0].toLocaleLowerCase("tr");stsAnswered=true;document.getElementById("stsGameFeedback").textContent=ok?"Верно! Отличная работа.":`Правильный ответ: ${w[0]}`;if(ok){stsScore++;stsKnown=[...new Set([...stsKnown,stsWords.indexOf(w)])];}else stsReview=[...new Set([...stsReview,stsWords.indexOf(w)])];stsSave();renderStsProgress();renderStsReview();document.getElementById("stsGameScore").textContent="Верно: "+stsScore;document.getElementById("stsGameNext").disabled=false;}});tiles.append(b);});host.append(tiles);const reset=document.createElement("button");reset.className="text-button";reset.textContent="Начать заново";reset.addEventListener("click",()=>renderStsQuestion());host.append(reset);}}
function answerStsMeaning(ok,button,w){if(stsAnswered)return;stsAnswered=true;document.querySelectorAll(".sts-option").forEach(b=>b.disabled=true);button.classList.add(ok?"correct":"wrong");const idx=stsWords.indexOf(w);if(ok){stsScore++;stsKnown=[...new Set([...stsKnown,idx])];document.getElementById("stsGameFeedback").textContent="Правильно! Запомни слово в контексте.";}else{stsReview=[...new Set([...stsReview,idx])];document.getElementById("stsGameFeedback").textContent=`Не совсем. ${w[0]} — ${w[1]}. Повторим это слово позже.`;}stsSave();renderStsProgress();renderStsReview();document.getElementById("stsGameScore").textContent="Верно: "+stsScore;document.getElementById("stsGameNext").disabled=false;}
document.addEventListener("click",e=>{const mode=e.target.closest("[data-sts-mode]");if(mode){stsGameMode=mode.dataset.stsMode;document.querySelectorAll("[data-sts-mode]").forEach(b=>b.classList.toggle("selected",b===mode));startStsGame();}});
document.addEventListener("click",e=>{if(e.target.closest("#stsWordCard")){stsCardOpen=!stsCardOpen;renderStsCard();}if(e.target.closest("#stsCardPrev"))stsCardMove(-1);if(e.target.closest("#stsCardNext"))stsCardMove(1);if(e.target.closest("#stsCardUnknown")){stsReview=[...new Set([...stsReview,stsCardIndex])];stsSave();renderStsReview();stsCardMove(1);}if(e.target.closest("#stsCardKnown")){stsKnown=[...new Set([...stsKnown,stsCardIndex])];stsSave();renderStsProgress();stsCardMove(1);}if(e.target.closest("#stsCardSpeak"))speakTurkish(stsWords[stsCardIndex][0]);if(e.target.closest("#stsGameNext")){if(stsRoundIndex<stsRound.length-1){stsRoundIndex++;renderStsQuestion();}else{document.getElementById("stsGamePromptLabel").textContent="Раунд завершён!";document.getElementById("stsGamePrompt").textContent=`${stsScore} из ${stsRound.length} правильных ответов`;document.getElementById("stsGameOptions").innerHTML='<button class="btn btn-primary" id="stsRestart">Сыграть ещё раз</button>';document.getElementById("stsGameFeedback").textContent="Повтори слова из списка ниже и попробуй улучшить результат.";document.getElementById("stsGameNext").disabled=true;}}if(e.target.closest("#stsRestart"))startStsGame();});


// Anki-style spaced repetition for the dedicated STS deck (all STS vocabulary from the supplied screenshots, two directions).
const STS_ANKI_KEY = "turkce_sts_anki_v1";
const stsAnkiDefault = () => ({cards:{},daily:{date:"",introduced:0,limit:50},session:{done:0,total:0},started:false});
let stsAnki = (()=>{try{return {...stsAnkiDefault(),...JSON.parse(localStorage.getItem(STS_ANKI_KEY)||"{}")}}catch{return stsAnkiDefault()}})();
if(!stsAnki.daily)stsAnki.daily={date:"",introduced:0,limit:50};if(!Number.isFinite(stsAnki.daily.limit))stsAnki.daily.limit=50;
let stsAnkiCurrent = null, stsAnkiRevealed = false, stsAnkiQueue = [];
let stsGameDay = Number(localStorage.getItem("turkce_sts_selected_day")||0);
function stsDayRange(day=stsGameDay){const base=Math.floor(stsWords.length/4),extra=stsWords.length%4,start=day*base+Math.min(day,extra),count=base+(day<extra?1:0);return {start,end:start+count};}
function stsDayWords(day=stsGameDay){const r=stsDayRange(day);return stsWords.slice(r.start,r.end);}
function stsDayIndices(day=stsGameDay){const r=stsDayRange(day);return Array.from({length:r.end-r.start},(_,n)=>r.start+n);}
function stsSelectDay(day){stsGameDay=Math.max(0,Math.min(3,Number(day)||0));localStorage.setItem("turkce_sts_selected_day",String(stsGameDay));document.querySelectorAll("[data-sts-day]").forEach(b=>b.classList.toggle("selected",Number(b.dataset.stsDay)===stsGameDay));const pool=stsDayWords();const desc=document.getElementById("stsDayDescription");if(desc)desc.textContent=`День ${stsGameDay+1}: ${pool.length} слов. Эти же слова используются в обучении и играх.`;const learnDesc=document.getElementById("ankiDayDescription");if(learnDesc)learnDesc.textContent=`Выбран День ${stsGameDay+1} · ${pool.length} слов`;stsAnkiQueue=[];stsAnkiCurrent=null;const f=document.getElementById("ankiFront");if(f)f.textContent=`День ${stsGameDay+1} · нажми «Начать повторение»`;const b=document.getElementById("ankiBack");if(b){b.textContent="";b.classList.remove("visible");}document.getElementById("ankiExample")?.classList.remove("visible");document.getElementById("ankiRatings")?.classList.add("hidden");document.getElementById("ankiStart")?.classList.remove("hidden");renderStsProgress();startStsGame();}
let stsVideoDay=stsGameDay,stsVideoIndex=0,stsVideoPhase=0,stsVideoPlaying=false,stsVideoTimer=null;
const stsVideoPhases=[
 {label:"1 · ТУРЕЦКОЕ СЛОВО",text:w=>w[0],lang:"tr-TR",hint:"Послушай турецкое слово."},
 {label:"2 · ПЕРЕВОД СЛОВА",text:w=>w[1],lang:"ru-RU",hint:"Послушай русский перевод."},
 {label:"3 · ПРИМЕР НА ТУРЕЦКОМ",text:w=>w[2]||w[0],lang:"tr-TR",hint:"Послушай предложение с этим словом."},
 {label:"4 · ПЕРЕВОД ПРЕДЛОЖЕНИЯ",text:w=>w[3]||"Перевод предложения не указан",lang:"ru-RU",hint:"Послушай перевод предложения."}
];
function stopStsVideo(){stsVideoPlaying=false;clearTimeout(stsVideoTimer);stsVideoTimer=null;window.speechSynthesis?.cancel();const b=document.getElementById("stsVideoPlay");if(b)b.textContent="▶ Воспроизвести урок";}
function renderStsVideo(){const words=stsDayWords(stsVideoDay);if(!words.length)return;stsVideoIndex=Math.max(0,Math.min(stsVideoIndex,words.length-1));const w=words[stsVideoIndex],phase=stsVideoPhases[stsVideoPhase];document.getElementById("stsVideoCounter").textContent=`ДЕНЬ ${stsVideoDay+1} · СЛОВО ${stsVideoIndex+1} ИЗ ${words.length}${w[4]?" · УРОВЕНЬ "+w[4]:""}`;document.getElementById("stsVideoPhase").textContent=phase.label;document.getElementById("stsVideoTurkish").textContent=w[0];document.getElementById("stsVideoRussian").textContent=w[1];document.getElementById("stsVideoSentenceTr").textContent=w[2]||"Для этого слова пример не указан в словаре.";document.getElementById("stsVideoSentenceRu").textContent=w[3]||"Перевод примера не указан в словаре.";document.getElementById("stsVideoHint").textContent=phase.hint;document.querySelectorAll("[data-video-day]").forEach(b=>b.classList.toggle("selected",Number(b.dataset.videoDay)===stsVideoDay));}
function selectVideoDay(day){stopStsVideo();stsVideoDay=Math.max(0,Math.min(3,Number(day)||0));stsVideoIndex=0;stsVideoPhase=0;renderStsVideo();}
function speakStsVideoPhase(onend){const w=stsDayWords(stsVideoDay)[stsVideoIndex],p=stsVideoPhases[stsVideoPhase];if(!w)return;if(!("speechSynthesis"in window)){showToast("Озвучивание не поддерживается этим браузером.");stopStsVideo();return;}const u=new SpeechSynthesisUtterance(p.text(w));u.lang=p.lang;u.rate=.86;u.onend=()=>{if(onend)onend();};u.onerror=()=>{if(stsVideoPlaying)stopStsVideo();};window.speechSynthesis.speak(u);}
function playStsVideoLesson(){if(!("speechSynthesis"in window)){showToast("Озвучивание не поддерживается этим браузером.");return;}stopStsVideo();stsVideoPlaying=true;stsVideoIndex=0;stsVideoPhase=0;const playButton=document.getElementById("stsVideoPlay");if(playButton)playButton.textContent="⏸ Остановить урок";const step=()=>{if(!stsVideoPlaying)return;renderStsVideo();speakStsVideoPhase(()=>{if(!stsVideoPlaying)return;if(stsVideoPhase<3){stsVideoPhase++;step();return;}const words=stsDayWords(stsVideoDay);if(stsVideoIndex<words.length-1){stsVideoTimer=setTimeout(()=>{if(!stsVideoPlaying)return;stsVideoIndex++;stsVideoPhase=0;step();},900);}else{stopStsVideo();showToast(`День ${stsVideoDay+1} завершён! Ты прослушал(а) все ${words.length} слов.`);}});};step();}
document.addEventListener("click",e=>{const d=e.target.closest("[data-video-day]");if(d)selectVideoDay(d.dataset.videoDay);if(e.target.closest("#stsVideoPrev")){const wasPlaying=stsVideoPlaying;stopStsVideo();stsVideoIndex=Math.max(0,stsVideoIndex-1);stsVideoPhase=0;renderStsVideo();}if(e.target.closest("#stsVideoNext")){stopStsVideo();const words=stsDayWords(stsVideoDay);stsVideoIndex=stsVideoIndex+1>=words.length?0:stsVideoIndex+1;stsVideoPhase=0;renderStsVideo();}if(e.target.closest("#stsVideoSpeak")){stopStsVideo();speakStsVideoPhase();}if(e.target.closest("#stsVideoPlay")){if(stsVideoPlaying)stopStsVideo();else playStsVideoLesson();}});
const stsAnkiKey = (i,dir)=>`${dir}-${i}`;
const stsAnkiToday = ()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
function stsAnkiSave(){localStorage.setItem(STS_ANKI_KEY,JSON.stringify(stsAnki));}
function stsAnkiState(i,dir){return stsAnki.cards[stsAnkiKey(i,dir)]||{due:0,interval:0,ease:2.5,reps:0,lapses:0,seen:false,graduated:false};}
function stsAnkiStage(){return stsWords.every((_,i)=>stsAnkiState(i,"trru").graduated)?2:1;}
function stsAnkiAll(){const stage=stsAnkiStage();return stsWords.map((w,i)=>({i,w,dir:stage===1?"trru":"rutr",state:stsAnkiState(i,stage===1?"trru":"rutr")}));}
function stsAnkiDue(){const now=Date.now();return stsDayIndices().filter(i=>{const dir=stsAnkiStage()===1?"trru":"rutr",c=stsAnkiState(i,dir);return c.seen&&c.due<=now}).length;}
function stsAnkiNew(){const stage=stsAnkiStage();return stsDayIndices().filter(i=>!stsAnkiState(i,stage===1?"trru":"rutr").seen).length;}
function stsAnkiStats(){const learned=stsWords.filter((_,i)=>stsAnkiState(i,"trru").graduated&&stsAnkiState(i,"rutr").graduated).length;const today=stsAnkiToday();return {learned,today:stsAnki.daily.date===today?stsAnki.daily.introduced:0};}
function stsAnkiFormat(ms){if(ms<3600000)return Math.max(1,Math.round(ms/60000))+" мин";if(ms<86400000)return Math.max(1,Math.round(ms/3600000))+" ч";const d=ms/86400000;return (d<10?Math.max(1,Math.round(d*10)/10):Math.round(d))+" дн";}
function renderStsProgress(){const st=stsAnkiStats(),stage=stsAnkiStage(),done=stage===1?stsWords.filter((_,i)=>stsAnkiState(i,"trru").graduated).length:stsWords.filter((_,i)=>stsAnkiState(i,"rutr").graduated).length;const due=stsAnkiDue(),fresh=stsAnkiNew();const pct=Math.round(done/stsWords.length*100);const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};set("stsLearnedCount",st.learned);set("stsProgressLabel",pct+"%");const bar=document.getElementById("stsProgressBar");if(bar)bar.style.width=pct+"%";set("ankiDueCount",due);set("ankiNewCount",fresh);set("ankiLearnedCount",st.learned+"/"+stsWords.length);set("ankiStreakCount",st.today);set("ankiStageLabel",stage===1?"Этап 1 из 2 · Турецкий → Русский":"Этап 2 из 2 · Русский → Турецкий");}
function stsAnkiBuildQueue(){const now=Date.now(),stage=stsAnkiStage(),dir=stage===1?"trru":"rutr";const due=stsDayIndices().map(i=>({i,w:stsWords[i],dir,state:stsAnkiState(i,dir)})).filter(c=>c.state.seen&&c.state.due<=now).sort((a,b)=>a.state.due-b.state.due);if(stsAnki.daily.date!==stsAnkiToday())stsAnki.daily={date:stsAnkiToday(),introduced:0};if(!Number.isFinite(stsAnki.daily.limit)||stsAnki.daily.limit<1)stsAnki.daily.limit=50;const remaining=Math.max(0,stsAnki.daily.limit-stsAnki.daily.introduced);const fresh=stsDayIndices().map(i=>({i,w:stsWords[i],dir,state:stsAnkiState(i,dir)})).filter(c=>!c.state.seen).slice(0,remaining);stsAnkiQueue=[...due,...fresh];stsAnki.session={done:0,total:stsAnkiQueue.length};stsAnkiSave();return stsAnkiQueue.length;}
function stsAnkiDraw(){stsAnkiRevealed=false;const card=stsAnkiQueue.shift();stsAnkiCurrent=card||null;const ratings=document.getElementById("ankiRatings"),front=document.getElementById("ankiFront"),back=document.getElementById("ankiBack"),example=document.getElementById("ankiExample"),speak=document.getElementById("ankiSpeak"),start=document.getElementById("ankiStart");if(!card){front.textContent="На сегодня всё!";back.textContent="";example.textContent="";back.classList.remove("visible");example.classList.remove("visible");document.getElementById("ankiDirection").textContent="СЕССИЯ ЗАВЕРШЕНА";document.getElementById("ankiCardCounter").textContent="Отличная работа";ratings.classList.add("hidden");speak.disabled=true;start.textContent="Начать ещё раз";start.classList.remove("hidden");document.getElementById("ankiSessionMessage").textContent=stsAnkiNew()>0?`Дневная цель ${stsAnki.daily.limit} новых карточек выполнена. Нажми «Ещё 50 слов», чтобы продолжить сегодня.`:(stsAnkiStage()===2?"Обе стороны словаря доступны. Повторения будут назначаться автоматически.":"Когда освоишь все слова в первом направлении, откроется обратное направление.");renderStsProgress();return;}const w=card.w;front.textContent=card.dir==="trru"?w[0]:w[1];back.textContent=card.dir==="trru"?w[1]:w[0];example.textContent=w[2]+" — "+w[3];document.getElementById("ankiDirection").textContent=card.dir==="trru"?"ТУРЕЦКИЙ → РУССКИЙ":"РУССКИЙ → ТУРЕЦКИЙ";document.getElementById("ankiCardCounter").textContent=`Сессия · ${stsAnki.session.done+1} из ${stsAnki.session.total}`;document.getElementById("ankiSessionBar").style.width=(stsAnki.session.total?stsAnki.session.done/stsAnki.session.total*100:0)+"%";back.classList.remove("visible");example.classList.remove("visible");ratings.classList.add("hidden");speak.disabled=false;start.classList.add("hidden");document.getElementById("ankiSessionMessage").textContent=card.state.seen?`Предыдущее повторение: ${card.state.interval?stsAnkiFormat(card.state.interval*86400000):"обучение"}. Оцени, насколько легко вспомнил(а).`:"Новая карточка. Сначала попробуй вспомнить ответ.";}
function stsAnkiStart(){if(!stsAnkiBuildQueue()){stsAnkiDraw();return;}document.getElementById("ankiStart").classList.add("hidden");stsAnkiDraw();}
function stsAnkiReveal(){if(!stsAnkiCurrent||stsAnkiRevealed)return;stsAnkiRevealed=true;document.getElementById("ankiBack").classList.add("visible");document.getElementById("ankiExample").classList.add("visible");document.getElementById("ankiRatings").classList.remove("hidden");const c=stsAnkiCurrent,s=c.state;const estimates={again:60000,hard:s.seen?Math.max(86400000,s.interval*86400000*1.2):86400000,good:s.seen?Math.max(86400000,s.interval*86400000*s.ease):3*86400000,easy:s.seen?Math.max(2*86400000,s.interval*86400000*(s.ease+0.3)):7*86400000};for(const k of Object.keys(estimates)){const e=document.getElementById("anki"+k[0].toUpperCase()+k.slice(1)+"Time");if(e)e.textContent=stsAnkiFormat(estimates[k]);}}
function stsAnkiRate(rating){if(!stsAnkiCurrent||!stsAnkiRevealed)return;const c=stsAnkiCurrent,key=stsAnkiKey(c.i,c.dir),s={...stsAnkiState(c.i,c.dir)},now=Date.now();s.seen=true;if(rating==="again"){s.lapses++;s.reps=0;s.interval=0;s.ease=Math.max(1.3,s.ease-0.2);s.due=now+60000;s.graduated=false;}else{if(rating==="hard"){s.interval=s.interval?Math.max(1,s.interval*1.2):1;s.ease=Math.max(1.3,s.ease-0.15);}else if(rating==="good"){s.interval=s.interval?Math.max(1,s.interval*s.ease):3;s.reps++;}else{s.interval=s.interval?Math.max(2,s.interval*(s.ease+0.3)):7;s.ease=Math.min(3.2,s.ease+0.15);s.reps++;}s.interval=Math.round(s.interval*10)/10;s.due=now+s.interval*86400000;s.graduated=true;}stsAnki.cards[key]=s;if(stsAnki.daily.date!==stsAnkiToday())stsAnki.daily={date:stsAnkiToday(),introduced:0};if(!c.state.seen)stsAnki.daily.introduced++;stsAnki.session.done++;stsAnkiSave();renderStsProgress();stsAnkiDraw();}
function initStsPage(){renderStsProgress();renderStsReview();stsSelectDay(stsGameDay);renderStsVideo();document.getElementById("ankiCard").onclick=stsAnkiReveal;document.getElementById("ankiStart").onclick=stsAnkiStart;const more=document.getElementById("ankiMore");if(more)more.onclick=()=>{if(stsAnki.daily.date!==stsAnkiToday())stsAnki.daily={date:stsAnkiToday(),introduced:0,limit:50};stsAnki.daily.limit=(Number(stsAnki.daily.limit)||50)+50;stsAnkiSave();renderStsProgress();stsAnkiStart();};document.getElementById("ankiSpeak").onclick=()=>{if(stsAnkiCurrent)speakTurkish(stsAnkiCurrent.w[0]);};document.getElementById("ankiRatings").onclick=e=>{const b=e.target.closest("[data-anki-rate]");if(b)stsAnkiRate(b.dataset.ankiRate);};document.querySelectorAll("[data-sts-day]").forEach(b=>b.onclick=()=>stsSelectDay(b.dataset.stsDay));document.getElementById("ankiRestart").onclick=()=>{if(confirm("Сбросить расписание и прогресс всех карточек STS?")){localStorage.removeItem(STS_ANKI_KEY);stsAnki=stsAnkiDefault();stsAnkiCurrent=null;stsAnkiQueue=[];renderStsProgress();document.getElementById("ankiFront").textContent="Нажми «Начать повторение»";document.getElementById("ankiBack").textContent="";document.getElementById("ankiBack").classList.remove("visible");document.getElementById("ankiExample").classList.remove("visible");document.getElementById("ankiRatings").classList.add("hidden");document.getElementById("ankiStart").classList.remove("hidden");document.getElementById("ankiStart").textContent="Начать повторение";document.getElementById("ankiCardCounter").textContent="Готово к началу";}};}

updateStreak();renderLessons();renderVocabulary();renderFlashcard();renderStats();



// Reading comprehension: separate short texts and comprehension questions by CEFR level.
const readingTexts = [
 {level:"A1",title:"Benim bir günüm",text:"Merhaba! Benim adım Deniz. Her sabah saat yedide kalkıyorum. Kahvaltıda peynir, ekmek ve zeytin yiyorum. Saat sekizde otobüsle okula gidiyorum. Öğleden sonra eve dönüyorum ve ödevimi yapıyorum. Akşam ailemle yemek yiyorum. Saat onda uyuyorum.",questions:[
  {q:"Deniz saat kaçta kalkıyor?",a:["Saat altıda","Saat yedide","Saat sekizde","Saat onda"],correct:1,why:"Текст: Her sabah saat yedide kalkıyorum — каждое утро встаю в семь."},
  {q:"Deniz okula nasıl gidiyor?",a:["Yürüyerek","Arabasıyla","Otobüsle","Metro ile"],correct:2,why:"Otobüsle — на автобусе."},
  {q:"Deniz akşam ne yapıyor?",a:["Ödev yapıyor","Ailesiyle yemek yiyor","Okula gidiyor","Kahvaltı yapıyor"],correct:1,why:"Akşam ailemle yemek yiyorum — вечером ужинаю с семьёй."}]},
 {level:"A1",title:"Pazarda alışveriş",text:"Bugün cumartesi. Elif annesiyle pazara gidiyor. Bir kilo elma, iki domates ve biraz peynir alıyor. Elmalar kırmızı ve ucuz. Eve dönünce annesiyle öğle yemeği hazırlıyorlar.",questions:[
  {q:"Elif pazara kiminle gidiyor?",a:["Arkadaşıyla","Babasıyla","Annesiyle","Öğretmeniyle"],correct:2,why:"Metin: Elif annesiyle pazara gidiyor — мама идёт с Элиф."},
  {q:"Elif kaç kilo elma alıyor?",a:["Bir kilo","İki kilo","Üç kilo","Yarım kilo"],correct:0,why:"Bir kilo elma — один килограмм яблок."},
  {q:"Elmalar nasıl?",a:["Yeşil ve pahalı","Kırmızı ve ucuz","Küçük ve soğuk","Sarı ve pahalı"],correct:1,why:"В тексте прямо сказано: kırmızı ve ucuz."}]},
 {level:"A2",title:"Yeni şehirde",text:"Mert geçen ay Ankara'ya taşındı. Şimdi küçük ama aydınlık bir dairede yaşıyor. İşe genellikle metro ile gidiyor çünkü sabahları yollar çok kalabalık oluyor. Hafta sonları şehri keşfediyor ve yeni kafeler buluyor. Henüz çok arkadaşı yok, ama komşuları ona yardım ediyor.",questions:[
  {q:"Mert Ankara'ya ne zaman taşındı?",a:["Dün","Geçen ay","Geçen yıl","Bu sabah"],correct:1,why:"Geçen ay — в прошлом месяце."},
  {q:"Mert neden metro ile işe gidiyor?",a:["Arabası yok","Metro ücretsiz","Yollar sabahları kalabalık","İş yeri uzakta değil"],correct:2,why:"Потому что утром дороги очень загружены."},
  {q:"Komşuları Mert'e ne yapıyor?",a:["Yardım ediyor","Kahve satıyor","İşe götürüyor","Ders veriyor"],correct:0,why:"Komşuları ona yardım ediyor — соседи ему помогают."}]},
 {level:"A2",title:"Sağlıklı yaşam",text:"Zeynep daha sağlıklı yaşamak istiyor. Bu yüzden her sabah yarım saat yürüyor ve asansör yerine merdivenleri kullanıyor. Öğle yemeğinde sebze yemeye çalışıyor. Eskiden çok geç yatıyordu, ama şimdi saat on birde uyuyor. Zeynep küçük değişikliklerin kendisini daha enerjik hissettirdiğini söylüyor.",questions:[
  {q:"Zeynep her sabah ne kadar yürüyor?",a:["On dakika","Yarım saat","Bir saat","İki saat"],correct:1,why:"Yarım saat — полчаса."},
  {q:"Zeynep asansör yerine ne kullanıyor?",a:["Otobüs","Merdivenler","Bisiklet","Yürüyen merdiven"],correct:1,why:"Merdivenler — лестница."},
  {q:"Eskiden Zeynep nasıl uyuyordu?",a:["Çok erken yatıyordu","Öğlen uyuyordu","Çok geç yatıyordu","Hiç uyumuyordu"],correct:2,why:"Eskiden çok geç yatıyordu — раньше ложилась очень поздно."}]},
 {level:"B1",title:"Bir dili öğrenmek",text:"Bir yabancı dili öğrenirken yalnızca kelime listelerini ezberlemek yeterli değildir. Öğrenci, öğrendiği kelimeleri farklı durumlarda kullanmaya çalışmalıdır. Kısa metinler okumak, günlük tutmak ve konuşma pratiği yapmak bilgiyi kalıcı hâle getirir. Hata yapmak da sürecin doğal bir parçasıdır; önemli olan hatanın nedenini anlayıp yeniden denemektir.",questions:[
  {q:"Metne göre kelime listelerini ezberlemek neden tek başına yeterli değildir?",a:["Çünkü kelimeler gereksizdir","Çünkü kelimeleri farklı durumlarda kullanmak gerekir","Çünkü metin okumak yasaktır","Çünkü gramer öğrenilmemelidir"],correct:1,why:"Автор советует применять слова в разных ситуациях, а не только заучивать списки."},
  {q:"Bilgiyi kalıcı hâle getiren etkinliklerden biri hangisidir?",a:["Hiç hata yapmamak","Dersleri ertelemek","Günlük tutmak","Sadece sözlüğe bakmak"],correct:2,why:"Günlük tutmak — вести дневник — названо полезной практикой."},
  {q:"Metnin hata yapmakla ilgili ana fikri nedir?",a:["Hatalar öğrenmenin doğal parçasıdır","Hatalar öğrenmeyi imkânsız yapar","Hatalar gizlenmelidir","Hatalar yalnızca başlangıçta olur"],correct:0,why:"Текст говорит, что ошибки естественны, главное — понять причину и попробовать снова."}]}
];
let readingLevel="A1";
renderReading();
function renderReading(){const list=$("#readingList");if(!list)return;const selected=readingTexts.filter(t=>t.level===readingLevel);list.innerHTML=selected.map((t,ti)=>`<article class="reading-card"><div class="reading-card-head"><span class="tag">${t.level} · ЧТЕНИЕ</span><span class="reading-count">${t.questions.length} вопроса</span></div><h2>${escapeHTML(t.title)}</h2><p class="reading-text" lang="tr">${escapeHTML(t.text)}</p><button class="btn btn-primary" data-reading-start="${readingTexts.indexOf(t)}">Ответить на вопросы →</button><div class="reading-quiz hidden" id="readingQuiz${readingTexts.indexOf(t)}"></div></article>`).join("")}
$("#readingLevels")?.addEventListener("click",e=>{const b=e.target.closest("[data-reading-level]");if(!b)return;readingLevel=b.dataset.readingLevel;$$("[data-reading-level]").forEach(x=>x.classList.toggle("selected",x===b));renderReading()});
$("#readingList")?.addEventListener("click",e=>{const start=e.target.closest("[data-reading-start]");const retry=e.target.closest("[data-reading-retry]");if(!start&&!retry)return;const readingId=Number(start?start.dataset.readingStart:retry.dataset.readingRetry);const t=readingTexts[readingId],box=$("#readingQuiz"+readingId);let idx=0,score=0,answered=false;function draw(){if(idx>=t.questions.length){const pct=Math.round(score/t.questions.length*100);box.innerHTML=`<div class="reading-result"><strong>Результат: ${score} из ${t.questions.length} (${pct}%)</strong><p>${pct>=80?"Отлично! Ты понял(а) текст.":"Повтори текст, найди в нём ключевые слова и попробуй снова."}</p><button class="btn btn-secondary" data-reading-retry="${readingId}">Пройти ещё раз</button></div>`;return}const q=t.questions[idx];answered=false;box.innerHTML=`<div class="reading-q-progress">Вопрос ${idx+1} из ${t.questions.length}</div><h3>${escapeHTML(q.q)}</h3><div class="reading-options">${q.a.map((a,i)=>`<button class="reading-option" data-reading-answer="${i}">${escapeHTML(a)}</button>`).join("")}</div><div class="reading-feedback" id="readingFeedback"></div><button class="btn btn-primary hidden" id="readingNext">${idx===t.questions.length-1?"Результат":"Следующий вопрос"} →</button>`}draw();box.classList.remove("hidden");box.onclick=ev=>{if(ev.target.closest("[data-reading-retry]"))return;const ans=ev.target.closest("[data-reading-answer]");if(ans&&!answered){answered=true;const q=t.questions[idx],ok=Number(ans.dataset.readingAnswer)===q.correct;if(ok)score++;box.querySelectorAll("[data-reading-answer]").forEach((x,i)=>{x.disabled=true;if(i===q.correct)x.classList.add("correct")});$("#readingFeedback",box).textContent=(ok?"Верно. ":"Не совсем. ")+q.why;$("#readingNext",box).classList.remove("hidden");}if(ev.target.closest("#readingNext")){idx++;draw()}if(ev.target.closest("[data-reading-retry]")){idx=0;score=0;draw()}};});


// Supabase Auth + local study progress/leaderboard cache.
const USERS_KEY='turkce-local-users-v1', ACTIVE_KEY='turkce-active-user-v1';
let authMode='login',sessionStarted=Date.now(),pageTrail=[],signedInUser=null;
function getUsers(){try{return JSON.parse(localStorage.getItem(USERS_KEY)||'{}')}catch{return {}}}
function setAuthMode(mode){
  authMode=mode;
  $('#loginTab').className='btn '+(mode==='login'?'btn-primary':'btn-secondary');
  $('#registerTab').className='btn '+(mode==='register'?'btn-primary':'btn-secondary');
  $('#confirmWrap').classList.toggle('hidden',mode!=='register');
  $('#usernameWrap').classList.toggle('hidden',mode!=='register');
  $('#authUsername').required=mode==='register';
  $('#authSubmit').textContent=mode==='login'?'Войти →':'Создать аккаунт →';
  $('#authMessage').textContent='';
  $('#authPassword').autocomplete=mode==='login'?'current-password':'new-password';
}
function activeUser(){return signedInUser?.username||localStorage.getItem(ACTIVE_KEY)||''}
function getUserStats(name){const u=getUsers()[name]||{};return {minutes:Math.floor((u.seconds||0)/60),lessons:(u.completed||[]).length,words:(u.known||[]).length,xp:u.xp||0}}
function renderLeaderboard(){const users=getUsers();const names=Object.keys(users);const me=activeUser();if(me&&!users[me])users[me]={created:Date.now(),seconds:0,completed:[],known:[],xp:0};if(me)localStorage.setItem(USERS_KEY,JSON.stringify(users));if(!names.length){$('#leaderboardTable').innerHTML='<p class="muted">Пока нет участников. Создай профиль и начни заниматься!</p>';return}names.sort((a,b)=>{const x=getUserStats(b),y=getUserStats(a);return y.lessons-x.lessons||y.xp-x.xp||y.minutes-x.minutes});$('#leaderboardTable').innerHTML='<table class="leaderboard-table"><thead><tr><th>МЕСТО</th><th>УЧЕНИК</th><th>ВРЕМЯ</th><th>УРОКИ</th><th>СЛОВА</th><th>XP</th></tr></thead><tbody>'+names.map((n,i)=>{const st=getUserStats(n);return `<tr class="${n===me?'leaderboard-me':''}"><td>${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</td><td>${escapeHTML(n)}${n===me?' (ты)':''}</td><td>${st.minutes} мин</td><td>${st.lessons}</td><td>${st.words}</td><td>${st.xp}</td></tr>`}).join('')+'</tbody></table>'}
function saveCurrentUser(){const name=activeUser();if(!name)return;const users=getUsers();users[name]={...(users[name]||{}),seconds:(users[name]?.seconds||0)+Math.max(0,Math.floor((Date.now()-sessionStarted)/1000)),completed:[...state.completed],known:[...state.known],xp:state.xp||0,lastSeen:Date.now()};localStorage.setItem(USERS_KEY,JSON.stringify(users));sessionStarted=Date.now()}
function syncCurrentUser(){const name=activeUser();if(!name)return;const users=getUsers();users[name]={...(users[name]||{}),completed:[...state.completed],known:[...state.known],xp:state.xp||0};localStorage.setItem(USERS_KEY,JSON.stringify(users))}
async function saveProfile(user, username){
  // Keep the username in Auth metadata and mirror it to profiles when table permissions/schema allow it.
  const { error } = await window.supabaseClient.from('profiles').upsert({id:user.id, username}, {onConflict:'id'});
  if(error) console.warn('Профиль Auth создан, но запись в profiles не обновлена:', error.message);
}
function finishSignIn(user, username, showLevelChoice=false){
  signedInUser={id:user.id,email:user.email,username};
  localStorage.setItem(ACTIVE_KEY,username);
  const saved=localStorage.getItem('turkce-user-progress-'+username);
  if(saved){try{state=JSON.parse(saved);renderStats()}catch{}}
  else localStorage.setItem('turkce-user-progress-'+username,localStorage.getItem(STORAGE_KEY)||'{}');
  $('#authGate').classList.add('hidden');
  $('.avatar').textContent=username.slice(0,2).toUpperCase();
  $('#profileMenuName').textContent=username;
  $('#profileMenuEmail').textContent=user.email||'Аккаунт Supabase';
  $('#authMessage').textContent='';
  sessionStarted=Date.now();
  showToast('Добро пожаловать, '+username+'!');
  checkAdminAccess();
  const chosenLevel=localStorage.getItem('turkce-level-chosen-'+username);if(chosenLevel){state.initialLevel=chosenLevel;localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}else{$('#levelOnboarding')?.classList.remove('hidden');}
}
$('#loginTab').addEventListener('click',()=>setAuthMode('login'));
$('#registerTab').addEventListener('click',()=>setAuthMode('register'));
$('#authForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const email=$('#authEmail').value.trim().toLowerCase();
  const pass=$('#authPassword').value;
  const name=$('#authUsername').value.trim();
  const msg=$('#authMessage');
  const submit=$('#authSubmit');
  if(!window.supabaseClient){msg.textContent='Supabase не загрузился. Проверь подключение к интернету и обнови страницу.';return}
  if(authMode==='register'){
    if(name.length<2){msg.textContent='Имя пользователя должно содержать минимум 2 символа.';return}
    if(pass.length<6){msg.textContent='Пароль должен содержать минимум 6 символов.';return}
    if(pass!==$('#authConfirm').value){msg.textContent='Пароли не совпадают.';return}
  }
  submit.disabled=true;msg.textContent='Подожди, выполняется запрос…';
  try{
    if(authMode==='register'){
      const {data,error}=await window.supabaseClient.auth.signUp({email,password:pass,options:{data:{username:name,display_name:name}}});
      if(error)throw error;
      if(!data.session){msg.textContent='Аккаунт создан! Проверь почту и подтверди email, затем войди здесь.';setAuthMode('login');$('#authEmail').value=email;return}
      await saveProfile(data.user,name);
      const users=getUsers();users[name]={...(users[name]||{}),created:Date.now(),seconds:0,completed:[],known:[],xp:0};localStorage.setItem(USERS_KEY,JSON.stringify(users));
      finishSignIn(data.user,name,true);
    }else{
      const {data,error}=await window.supabaseClient.auth.signInWithPassword({email,password:pass});
      if(error)throw error;
      const metaName=data.user.user_metadata?.username||data.user.user_metadata?.display_name;
      let profileName=metaName;
      if(!profileName){
        const {data:profile}=await window.supabaseClient.from('profiles').select('username').eq('id',data.user.id).maybeSingle();
        profileName=profile?.username;
      }
      profileName=profileName||email.split('@')[0];
      await saveProfile(data.user,profileName);
      const users=getUsers();if(!users[profileName])users[profileName]={created:Date.now(),seconds:0,completed:[],known:[],xp:0};localStorage.setItem(USERS_KEY,JSON.stringify(users));
      finishSignIn(data.user,profileName);
    }
  }catch(error){
    console.error('Ошибка авторизации Supabase:',error);
    msg.textContent=error.message==='Invalid login credentials'?'Неверный email или пароль.':error.message||'Не удалось выполнить запрос. Проверь настройки Supabase.';
  }finally{submit.disabled=false;if(msg.textContent==='Подожди, выполняется запрос…')msg.textContent=''}
});

$("#saveInitialLevel")?.addEventListener("click",()=>{const level=$('input[name="initialLevel"]:checked')?.value||"A1";const name=activeUser();state.initialLevel=level;localStorage.setItem(STORAGE_KEY,JSON.stringify(state));if(name){localStorage.setItem("turkce-level-chosen-"+name,level);const users=getUsers();users[name]={...(users[name]||{}),initialLevel:level};localStorage.setItem(USERS_KEY,JSON.stringify(users));}$("#levelOnboarding").classList.add("hidden");const levelEl=$("#headerLevel");if(levelEl)levelEl.textContent=`Уровень ${level}`;showToast(`Твой стартовый уровень: ${level}`);});

// Clickable breadcrumbs and level/experience popover.
$('#studyRoomHome')?.addEventListener('click',()=>navigate('home'));
$('#pageLabel')?.addEventListener('click',()=>navigate($('.page.active')?.id?.replace('page-','')||'home'));
const levelToggle=$('#levelMenuToggle'), levelDropdown=$('#levelDropdown');
levelToggle?.addEventListener('click',()=>{
  const opening=levelDropdown.classList.contains('hidden');
  levelDropdown.classList.toggle('hidden',!opening);
  levelToggle.setAttribute('aria-expanded',String(opening));
  if(opening)renderStats();
});
$('#levelViewProgress')?.addEventListener('click',()=>{
  levelDropdown?.classList.add('hidden');levelToggle?.setAttribute('aria-expanded','false');navigate('progress');
});
document.addEventListener('click',e=>{
  if(levelDropdown&&!e.target.closest('.level-menu-wrap')){
    levelDropdown.classList.add('hidden');levelToggle?.setAttribute('aria-expanded','false');
  }
});

// Profile menu: profile shortcut and safe Supabase sign-out.
const profileToggle=$('#profileMenuToggle'), profileDropdown=$('#profileDropdown');
profileToggle?.addEventListener('click',()=>{
  const opening=profileDropdown.classList.contains('hidden');
  profileDropdown.classList.toggle('hidden',!opening);
  profileToggle.setAttribute('aria-expanded',String(opening));
});
document.addEventListener('click',e=>{
  if(profileDropdown&&!e.target.closest('.profile-menu-wrap')){
    profileDropdown.classList.add('hidden');profileToggle?.setAttribute('aria-expanded','false');
  }
});
$('#profileViewBtn')?.addEventListener('click',()=>{
  profileDropdown?.classList.add('hidden');profileToggle?.setAttribute('aria-expanded','false');navigate('progress');
});
$('#profileLogoutBtn')?.addEventListener('click',async()=>{
  const button=$('#profileLogoutBtn');button.disabled=true;button.textContent='Выходим…';
  try{
    if(window.supabaseClient){const {error}=await window.supabaseClient.auth.signOut();if(error)throw error;}
    saveCurrentUser();
    signedInUser=null;isAdminUser=false;
    localStorage.removeItem(ACTIVE_KEY);
    $('#adminNav')?.classList.add('hidden');
    profileDropdown?.classList.add('hidden');profileToggle?.setAttribute('aria-expanded','false');
    $('#authGate').classList.remove('hidden');
    $('#authForm').reset();setAuthMode('login');
    $('#authMessage').textContent='Ты вышел из аккаунта.';
    showToast('Выход выполнен.');
  }catch(error){console.error('Ошибка выхода:',error);showToast('Не удалось выйти: '+(error.message||'попробуй ещё раз'));}
  finally{button.disabled=false;button.textContent='↪ Выйти из аккаунта';}
});

// Admin panel: visible only when the signed-in account is listed in public.admin_users.
let isAdminUser=false;
async function checkAdminAccess(){
  const nav=$('#adminNav');
  if(!signedInUser||!window.supabaseClient){isAdminUser=false;nav?.classList.add('hidden');return false}
  try{const {data,error}=await window.supabaseClient.rpc('is_admin');if(error)throw error;isAdminUser=data===true;nav?.classList.toggle('hidden',!isAdminUser);return isAdminUser}
  catch(error){isAdminUser=false;nav?.classList.add('hidden');console.warn('Проверка администратора не выполнена:',error.message);return false}
}
async function loadAdminUsers(){
  const status=$('#adminStatus'),target=$('#adminUsersTable');if(!status||!target)return;
  status.textContent='Проверяем права администратора…';target.innerHTML='';
  if(!await checkAdminAccess()){status.textContent='Доступ закрыт. Для этого аккаунта не назначены права администратора.';return}
  status.textContent='Загружаем профили…';
  try{const {data,error}=await window.supabaseClient.from('profiles').select('id, username').order('username',{ascending:true}).limit(200);if(error)throw error;
    if(!data?.length){status.textContent='Профили пока не найдены.';return}
    status.textContent=`Найдено профилей: ${data.length}${data.length===200?' (показаны первые 200)':''}`;
    target.innerHTML='<table class="leaderboard-table"><thead><tr><th>№</th><th>ИМЯ ПОЛЬЗОВАТЕЛЯ</th><th>ID ПРОФИЛЯ</th></tr></thead><tbody>'+data.map((u,i)=>`<tr><td>${i+1}</td><td>${escapeHTML(u.username||'Без имени')}</td><td><code>${escapeHTML(u.id||'')}</code></td></tr>`).join('')+'</tbody></table>';
  }catch(error){status.textContent='Не удалось загрузить список: '+(error.message||'неизвестная ошибка');console.error('Admin panel:',error)}
}
$('#refreshAdmin')?.addEventListener('click',loadAdminUsers);

$('#globalBack').addEventListener('click',()=>{const active=$('.page.active');if(active&&active.id==='page-grammar'&&!$('#lessonDetail').classList.contains('hidden')){$('#lessonDetail').classList.add('hidden');return}if(active&&active.id==='page-flashcards'){if(!$('#flashStudyPanel').classList.contains('hidden')||!$('#flashSelfTest').classList.contains('hidden')){showFlashMode('choose');return}}navigate('home')});
// Track learning time and persist stats to the local leaderboard.
setInterval(()=>{if(activeUser()&&!document.hidden){saveCurrentUser();syncCurrentUser()}},15000);window.addEventListener('beforeunload',saveCurrentUser);
const originalSaveState=saveState;saveState=function(){originalSaveState();syncCurrentUser()};
const oldNavigate=navigate;navigate=function(page){if(activeUser())saveCurrentUser();oldNavigate(page);if(page==='leaderboard')renderLeaderboard();if(page==='admin')loadAdminUsers()};
(async function initAuth(){
  setAuthMode('login');
  $('#authGate').classList.remove('hidden');
  try{
    const {data,error}=await window.supabaseClient.auth.getSession();
    if(error)throw error;
    const user=data.session?.user;
    if(user){
      let username=user.user_metadata?.username||user.user_metadata?.display_name;
      if(!username){const {data:profile}=await window.supabaseClient.from('profiles').select('username').eq('id',user.id).maybeSingle();username=profile?.username}
      username=username||user.email?.split('@')[0]||'Ученик';
      finishSignIn(user,username);
    }
  }catch(error){console.error('Не удалось восстановить сессию Supabase:',error.message)}
})();

// AI Turkish tutor: the API key stays on the Supabase Edge Function, never in browser code.
const aiTutorState = { level: 'A1', messages: [], busy: false };
const aiLevelNames = {A1:'Начинающий',A2:'Базовый',B1:'Средний',B2:'Выше среднего',C1:'Продвинутый',C2:'Свободное владение'};
function aiTutorStorageKey(){return `turkce-ai-level-${signedInUser?.id||'guest'}`}
function loadAiTutorLevel(){try{const saved=localStorage.getItem(aiTutorStorageKey());if(saved&&aiLevelNames[saved])aiTutorState.level=saved}catch{};$$('[data-ai-level]').forEach(b=>b.classList.toggle('selected',b.dataset.aiLevel===aiTutorState.level))}
function setAiTutorLevel(level){if(!aiLevelNames[level])return;aiTutorState.level=level;try{localStorage.setItem(aiTutorStorageKey(),level)}catch{};$$('[data-ai-level]').forEach(b=>b.classList.toggle('selected',b.dataset.aiLevel===level));$('#aiChatLevelLabel').textContent=`Уровень ${level} · ${aiLevelNames[level]}`}
function renderAiMessages(){const box=$('#aiChatMessages');if(!box)return;box.innerHTML=aiTutorState.messages.map(m=>`<div class="ai-message ${m.role==='user'?'user':'assistant'}"><div class="ai-message-who">${m.role==='user'?'Ты':'AI-репетитор'}</div><div class="ai-message-text">${escapeHTML(m.content).replace(/\n/g,'<br>')}</div></div>`).join('');box.scrollTop=box.scrollHeight}
function addAiMessage(role,content){aiTutorState.messages.push({role,content});renderAiMessages()}
function startAiChat(){
  loadAiTutorLevel();
  $('#aiTutorSetup').classList.add('hidden');$('#aiChatPanel').classList.remove('hidden');
  $('#aiChatLevelLabel').textContent=`Уровень ${aiTutorState.level} · ${aiLevelNames[aiTutorState.level]}`;
  if(!aiTutorState.messages.length){addAiMessage('assistant',`Merhaba! 👋 Я твой AI-репетитор по турецкому.\n\nТвой уровень: ${aiTutorState.level} — ${aiLevelNames[aiTutorState.level]}. Будем общаться на турецком, а если будет трудно, я объясню по-русски. Я мягко исправлю ошибки и покажу более естественный вариант.\n\nHadi başlayalım! Как тебя зовут?`)}
  $('#aiChatInput').focus();
}
$$('[data-ai-level]').forEach(b=>b.addEventListener('click',()=>setAiTutorLevel(b.dataset.aiLevel)));
$('#aiStartChat')?.addEventListener('click',startAiChat);
$('#aiChangeLevel')?.addEventListener('click',()=>{$('#aiChatPanel').classList.add('hidden');$('#aiTutorSetup').classList.remove('hidden');loadAiTutorLevel()});
$('#aiQuickPrompts')?.addEventListener('click',e=>{const b=e.target.closest('[data-ai-prompt]');if(!b||aiTutorState.busy)return;$('#aiChatInput').value=b.dataset.aiPrompt;$('#aiChatInput').focus()});
$('#aiChatForm')?.addEventListener('submit',async e=>{
  e.preventDefault();const input=$('#aiChatInput');const message=input.value.trim();if(!message||aiTutorState.busy)return;
  if(!signedInUser||!window.supabaseClient){showToast('Сначала войди в аккаунт.');return}
  aiTutorState.messages.push({role:'user',content:message});input.value='';renderAiMessages();aiTutorState.busy=true;$('#aiSendButton').disabled=true;$('#aiSendButton').textContent='Думаю…';
  const pending=document.createElement('div');pending.className='ai-typing';pending.id='aiTyping';pending.textContent='Репетитор печатает…';$('#aiChatMessages').append(pending);$('#aiChatMessages').scrollTop=$('#aiChatMessages').scrollHeight;
  try{
    const {data,error}=await window.supabaseClient.functions.invoke('tutor-chat',{body:{level:aiTutorState.level,messages:aiTutorState.messages.slice(-20)}});
    if(error)throw error;const answer=data?.reply;if(typeof answer!=='string'||!answer.trim())throw new Error('ИИ вернул пустой ответ.');aiTutorState.messages.push({role:'assistant',content:answer.trim()});renderAiMessages();
  }catch(err){console.error('AI tutor error:',err);addAiMessage('assistant','Не удалось подключиться к AI-репетитору. Проверь, что Edge Function `tutor-chat` опубликована в Supabase и добавлен секрет OPENAI_API_KEY. Если ты только что её настроил, обнови страницу и попробуй ещё раз.');}
  finally{aiTutorState.busy=false;$('#aiSendButton').disabled=false;$('#aiSendButton').textContent='Отправить ↑';input.focus()}
});
const previousNavigateForAi = navigate;
navigate = function(page){previousNavigateForAi(page);if(page==='ai-tutor'){loadAiTutorLevel();if(aiTutorState.messages.length)startAiChat()}};

// ===== Пособие «Турецкая грамматика: A2 · B1 · B2»: урок, упражнение и мини-тест по примерам самого урока =====
const GUIDE_LEVEL_NAMES = {A2: "A2 · Базовый", B1: "B1 · Средний", B2: "B2 · Выше среднего"};
// Суффиксы в названии темы (например, -(y)AcAK) не разрываются при переносе строки.
function guideTitleHTML(title){return escapeHTML(title).replace(/(^|[\s(«])(-[^\s,«»]+)/g,'$1<span class="guide-nowrap">$2</span>')}
function guideShuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function guidePlural(n,forms){const m10=n%10,m100=n%100;return forms[m10===1&&m100!==11?0:m10>=2&&m10<=4&&(m100<10||m100>=20)?1:2]}
function guideNeighbors(l){const g=lessons.filter(x=>x.guide);const i=g.findIndex(x=>x.id===l.id);return {prev:g[i-1]||null,next:g[i+1]||null}}
// Вопросы строятся из примеров урока: «что означает» (турецкий → перевод) и «как сказать по-турецки» (перевод → турецкий).
function buildGuideQuestions(l){
  const ex=(l.examples||[]).filter(e=>e[0]&&e[1]);
  if(ex.length<3)return [];
  const pool=lessons.filter(x=>x.guide&&x.id!==l.id&&x.level===l.level).flatMap(x=>x.examples||[]);
  return guideShuffle(ex).slice(0,5).map(([tr,ru],i)=>{
    const toRu=i%2===0,right=toRu?ru:tr,wrong=[];
    for(const e of guideShuffle(ex.filter(x=>x[0]!==tr)).concat(guideShuffle(pool))){const v=toRu?e[1]:e[0];if(v!==right&&!wrong.includes(v))wrong.push(v);if(wrong.length===3)break}
    const options=guideShuffle([right,...wrong]);
    return {q:toRu?`Что означает: «${tr}»?`:`Как сказать по-турецки: «${ru}»?`,a:options,correct:options.indexOf(right),why:`${tr} — ${ru}`};
  });
}
function pickGuideSentence(l){
  const c=(l.examples||[]).filter(([tr])=>!/[—«»"\/…]|\.\.\./.test(tr)).map(([tr,ru])=>{const w=tr.split(/\s+/).filter(Boolean);return {tr:w.join(" "),ru,words:w}}).filter(x=>x.words.length>=3&&x.words.length<=9);
  return c.length?c[Math.floor(Math.random()*c.length)]:null;
}
function guideChecksKey(){return "turkce-guide-checks-"+(activeUser()||"guest")}
function loadGuideChecks(){try{return JSON.parse(localStorage.getItem(guideChecksKey()))||{}}catch{return {}}}
function openGuideLesson(l){
  const id=l.id,detail=$("#lessonDetail"),done=state.completed.includes(id);
  const questions=buildGuideQuestions(l),task=pickGuideSentence(l),{prev,next}=guideNeighbors(l);
  const hasQuiz=questions.length>0;let step=1,practice="";
  if(task||hasQuiz){
    practice='<div class="lesson-practice guide-practice">';
    if(task)practice+=`<span class="tag">ШАГ ${step++} · СОСТАВЬ ПРЕДЛОЖЕНИЕ</span><h3>Собери фразу из примера урока</h3><p>Переведи: <strong>${escapeHTML(task.ru)}</strong> Нажимай слова в правильном порядке.</p><div class="sentence-builder" id="lessonSentenceBuilder"><div class="sentence-answer" id="sentenceAnswer"><span class="muted">Твоё предложение появится здесь…</span></div><div class="word-bank">${guideShuffle(task.words).map((w,i)=>`<button class="word-chip" data-sentence-word="${i}">${escapeHTML(w)}</button>`).join("")}</div><button class="btn btn-secondary" id="sentenceUndo">Убрать последнее</button> <button class="btn btn-primary" id="sentenceCheck">Проверить предложение</button><div class="builder-feedback hidden" id="sentenceFeedback"></div></div>`;
    if(hasQuiz)practice+=`<span class="tag">ШАГ ${step++} · МИНИ-ТЕСТ</span><h3>Проверка по теме · ${questions.length} ${guidePlural(questions.length,["вопрос","вопроса","вопросов"])}</h3><p class="muted">Вопросы составлены по примерам этого урока. Для зачёта нужно 80%.</p><button class="btn btn-primary" id="startLessonQuiz">Начать мини-тест →</button><div id="lessonQuizArea"></div>`;
    practice+='</div>';
  }
  const navBtn=(x,label)=>x?`<button class="btn btn-secondary" data-guide-open="${x.id}">${label}</button>`:'<span></span>';
  detail.classList.remove("hidden");
  detail.innerHTML=`<button class="close-lesson" id="closeLesson">Закрыть ×</button><span class="tag">${escapeHTML(l.code)} · ${escapeHTML(GUIDE_LEVEL_NAMES[l.level]||l.level)} · ${l.duration}</span><h2>${guideTitleHTML(l.title)}</h2><div class="guide-body">${l.content}</div>${practice}<div class="guide-lesson-nav">${navBtn(prev,`← ${escapeHTML(prev?.code||"")}`)}<button class="btn ${done?"btn-secondary":"btn-primary"}" id="completeLesson" data-id="${id}">${done?"✓ Урок завершён":"Отметить урок завершённым →"}</button>${navBtn(next,`${escapeHTML(next?.code||"")} →`)}</div>`;
  const checks=loadGuideChecks();detail.querySelectorAll("[data-guide-check]").forEach(cb=>{cb.checked=!!checks[cb.dataset.guideCheck]});
  if(task){
    let chosen=[];const answerBox=$("#sentenceAnswer",detail),chips=()=>[...detail.querySelectorAll("[data-sentence-word]")];
    const syncChips=()=>{chips().forEach(x=>{x.disabled=false});chosen.forEach(w=>{const f=chips().find(x=>x.textContent===w&&!x.disabled);if(f)f.disabled=true})};
    const update=()=>{answerBox.innerHTML=chosen.length?chosen.map((w,i)=>`<button class="answer-chip" data-remove-sentence="${i}">${escapeHTML(w)} ×</button>`).join(""):'<span class="muted">Твоё предложение появится здесь…</span>';answerBox.querySelectorAll("[data-remove-sentence]").forEach(b=>b.addEventListener("click",()=>{chosen.splice(Number(b.dataset.removeSentence),1);syncChips();update()}))};
    chips().forEach(b=>b.addEventListener("click",()=>{if(b.disabled)return;chosen.push(b.textContent);b.disabled=true;update();$("#sentenceFeedback").classList.add("hidden")}));
    $("#sentenceUndo").addEventListener("click",()=>{chosen.pop();syncChips();update()});
    $("#sentenceCheck").addEventListener("click",()=>{const fb=$("#sentenceFeedback");const ok=chosen.join(" ").toLocaleLowerCase("tr")===task.tr.toLocaleLowerCase("tr");fb.classList.remove("hidden");fb.innerHTML=`<strong>${ok?"Верно! Harika!":"Попробуй ещё раз."}</strong><p>Правильный вариант: <strong>${escapeHTML(task.tr)}</strong> — ${escapeHTML(task.ru)}</p>`;if(ok){showToast("Отлично! Предложение составлено правильно.");speakTurkish(task.tr)}});
  }
  $("#closeLesson").addEventListener("click",()=>detail.classList.add("hidden"));
  $("#startLessonQuiz")?.addEventListener("click",()=>runGuideQuiz(l));
  $("#completeLesson").addEventListener("click",()=>{
    if(state.completed.includes(id)){showToast("Этот урок уже завершён.");return}
    if(hasQuiz&&!lessonQuizPassed[id]){showToast("Сначала сдай мини-тест по теме минимум на 80%.");$("#startLessonQuiz")?.scrollIntoView({behavior:"smooth",block:"center"});return}
    state.completed.push(id);saveState();renderLessons();
    showToast(next&&next.requires===id?`Урок завершён! Открыта тема ${next.code}.`:"Урок завершён!");
    openGuideLesson(l);
  });
  detail.scrollIntoView({behavior:"smooth",block:"start"});
}
function runGuideQuiz(l){
  const area=$("#lessonQuizArea");if(!area)return;
  const qs=buildGuideQuestions(l),id=l.id;let idx=0,score=0,answered=false;
  function draw(){
    if(idx>=qs.length){const pct=Math.round(score/qs.length*100);lessonQuizPassed[id]=pct>=80;area.innerHTML=`<div class="lesson-quiz-result"><strong>${score} из ${qs.length} · ${pct}%</strong><p>${pct>=80?"Мини-тест сдан. Теперь урок можно отметить завершённым.":"Для зачёта нужно 80%. Повтори примеры урока и попробуй снова."}</p><button class="btn btn-secondary" id="retryLessonMini">Пройти ещё раз</button></div>`;$("#retryLessonMini").addEventListener("click",()=>runGuideQuiz(l));return}
    const q=qs[idx];answered=false;
    area.innerHTML=`<div class="lesson-mini-question"><div class="reading-q-progress">Вопрос ${idx+1} из ${qs.length}</div><h4>${escapeHTML(q.q)}</h4>${q.a.map((a,i)=>`<button class="exercise-option" data-mini-answer="${i}">${escapeHTML(a)}</button>`).join("")}<div class="exercise-feedback" id="miniFeedback"></div><button class="btn btn-primary hidden" id="miniNext">${idx===qs.length-1?"Результат":"Следующий вопрос"} →</button></div>`;
  }
  draw();
  area.onclick=e=>{
    const b=e.target.closest("[data-mini-answer]");
    if(b&&!answered){answered=true;const q=qs[idx],ok=Number(b.dataset.miniAnswer)===q.correct;if(ok)score++;area.querySelectorAll("[data-mini-answer]").forEach(x=>{x.disabled=true;if(Number(x.dataset.miniAnswer)===q.correct)x.classList.add("correct")});if(!ok)b.classList.add("wrong");$("#miniFeedback").textContent=(ok?"Верно. ":"Разбор: ")+q.why;$("#miniNext").classList.remove("hidden")}
    if(e.target.closest("#miniNext")){idx++;draw()}
  };
}
$("#lessonDetail").addEventListener("click",e=>{const s=e.target.closest("[data-guide-speak]");if(s){speakTurkish(s.dataset.guideSpeak);return}const o=e.target.closest("[data-guide-open]");if(o)openLesson(Number(o.dataset.guideOpen))});
$("#lessonDetail").addEventListener("change",e=>{const cb=e.target.closest("[data-guide-check]");if(!cb)return;const checks=loadGuideChecks();if(cb.checked)checks[cb.dataset.guideCheck]=true;else delete checks[cb.dataset.guideCheck];try{localStorage.setItem(guideChecksKey(),JSON.stringify(checks))}catch{}});
const previousNavigateForGuide = navigate;
navigate = function(page){previousNavigateForGuide(page);if(page==='grammar')renderLessons()};


// Keyboard navigation for STS, flashcards and multiple-choice quizzes.
let stsKeyboardArea = "cards";
document.addEventListener("pointerdown", e => {
  if (e.target.closest("#stsGame")) stsKeyboardArea = "game";
  else if (e.target.closest("#ankiCard, #ankiRatings, #ankiSpeak, #ankiStart")) stsKeyboardArea = "cards";
});
document.addEventListener("focusin", e => {
  if (e.target.closest("#stsGame")) stsKeyboardArea = "game";
  else if (e.target.closest("#ankiCard, #ankiRatings, #ankiSpeak, #ankiStart")) stsKeyboardArea = "cards";
});

document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const target = e.target;
  const typing = target && (target.matches("input, textarea, select") || target.isContentEditable);
  const key = e.key;
  const pageSts = document.getElementById("page-sts");
  const pageFlash = document.getElementById("page-flashcards");
  const pageQuiz = document.getElementById("page-quiz");

  // Не перехватываем ввод текста; Enter в поле тренажёра проверяется его собственным обработчиком.
  if (typing) return;

  if (pageSts && pageSts.classList.contains("active")) {
    const game = document.getElementById("stsGame");
    const gameActive = stsKeyboardArea === "game" || (game && game.contains(document.activeElement));
    if (!gameActive) {
      if (key === " " || key === "Spacebar") { e.preventDefault(); stsAnkiReveal(); return; }
      if (/^[1-4]$/.test(key) && stsAnkiRevealed) { e.preventDefault(); stsAnkiRate(["again","hard","good","easy"][Number(key)-1]); return; }
      if (key.toLowerCase() === "s" && stsAnkiCurrent) { e.preventDefault(); speakTurkish(stsAnkiCurrent.w[0]); return; }
      if (key === "Enter" && !stsAnkiCurrent) { e.preventDefault(); document.getElementById("ankiStart")?.click(); return; }
    }
    if (gameActive) {
      if (key === "Enter") { e.preventDefault(); const next=document.getElementById("stsGameNext"); if(stsAnswered&&next&&!next.disabled)next.click(); return; }
      if (stsGameMode === "meaning" && /^[1-4]$/.test(key)) { e.preventDefault(); const choice=[...document.querySelectorAll("#stsGameOptions .sts-option")][Number(key)-1]; if(choice&&!stsAnswered&&!choice.disabled)choice.click(); return; }
    }
  }

  if (pageFlash && pageFlash.classList.contains("active")) {
    const selfTest = document.getElementById("flashSelfTest");
    const selfTestOpen = selfTest && !selfTest.classList.contains("hidden");
    if (selfTestOpen) {
      if (key === "Enter") {
        e.preventDefault();
        const check = document.getElementById("selfTestCheck");
        const next = document.getElementById("selfTestNext");
        if (next && !next.classList.contains("hidden") && selfTestChecked) next.click();
        else if (check && !check.classList.contains("hidden")) check.click();
      }
      return;
    }
    if (key === "Enter" || key === "ArrowRight") {
      e.preventDefault(); document.getElementById("flashcardNext")?.click(); return;
    }
    if (key === "ArrowLeft") {
      e.preventDefault(); document.getElementById("flashcardPrev")?.click(); return;
    }
    if (key === " " || key === "Spacebar") {
      e.preventDefault(); document.getElementById("flashcard")?.click(); return;
    }
    if (key.toLowerCase() === "s") {
      e.preventDefault(); document.getElementById("flashcardSpeak")?.click(); return;
    }
    if (key.toLowerCase() === "k") {
      e.preventDefault();
      const set = flashWords();
      if (set.length) {
        const word = set[flashIndex % set.length];
        if (!state.known.includes(word.i)) { state.known.push(word.i); saveState(); renderVocabulary(); }
        flashIndex = (flashIndex + 1) % set.length; renderFlashcard();
      }
      return;
    }
  }

  if (pageQuiz && pageQuiz.classList.contains("active")) {
    const quizBox = document.getElementById("quizPlay");
    if (quizBox && !quizBox.classList.contains("hidden")) {
      if (/^[1-4]$/.test(key)) {
        const option = quizBox.querySelectorAll("[data-answer]")[Number(key) - 1];
        if (option && !option.disabled) { e.preventDefault(); option.click(); }
        return;
      }
      if (key === "Enter") {
        const next = document.getElementById("nextQuestion");
        if (next) { e.preventDefault(); next.click(); }
      }
    }
  }
});
