'use strict';
/* сайт не открывается внутри чужих фреймов: защита от подмены кликов (clickjacking) */
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location.replace(window.location.href); } catch (e) {}
}
/* если в системе включено «уменьшить движение», анимации выключаются */
const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const F = [
  {id:'if', name:'Исторический факультет', animal:'Орлёнок', ear:'if',
   say:'Я помню, с чего всё начиналось, и люблю докапываться до причин.',
   learn:'История России и мира, обществознание, право, работа с источниками и архивами.',
   become:'Учитель истории и обществознания, сотрудник музея или архива, экскурсовод, исследователь.',
   fit:['любишь разбираться, почему всё сложилось именно так','споришь с аргументами, а не на эмоциях','много читаешь'],
   fact:'Факультет даёт фундаментальную гуманитарную подготовку, с которой работают не только в школе.'},
  {id:'fmf', name:'Физико-математический факультет', animal:'Совушка', ear:'fmf',
   say:'Мне нравятся задачи, у которых есть точный ответ. И те, у которых его пока нет.',
   learn:'Математика, физика, информатика, программирование и методика их преподавания.',
   become:'Учитель математики, физики или информатики, педагог технических кружков, аналитик.',
   fit:['получаешь удовольствие от решённой задачи','хочешь понимать, как устроена техника','любишь логику и порядок'],
   fact:'Факультет основан в 1924 году.'},
  {id:'egf', name:'Естественно-географический факультет', animal:'Овечка', ear:'egf',
   say:'Я знаю каждый луг и каждую травинку. Пойдём, покажу.',
   learn:'Биология, химия, география, экология, полевые практики.',
   become:'Учитель биологии, химии или географии, эколог, сотрудник заповедника или музея природы.',
   fit:['любишь природу и походы','тебе интересны опыты','хочешь знать, как устроено живое'],
   fact:'На факультете три музея (анатомический, геологический и зоологический), гербарий и ботанический сад.'},
  {id:'fiya', name:'Факультет иностранных языков', animal:'Львёнок', ear:'fiya',
   say:'Я говорю на нескольких языках и везде чувствую себя как дома.',
   learn:'Два иностранных языка, перевод, латинский язык, публичные выступления.',
   become:'Учитель иностранных языков, переводчик, преподаватель языковой школы.',
   fit:['языки даются тебе легко','хочешь общаться с людьми из разных стран','любишь фильмы и книги в оригинале'],
   fact:'Студенты осваивают два иностранных языка на рабочем уровне.'},
  {id:'ffk', name:'Факультет физической культуры', animal:'Тигрёнок', ear:'ffk',
   say:'Я не могу долго сидеть на месте. Движение помогает мне думать.',
   learn:'Теория и методика спорта, анатомия и физиология, разные виды спорта.',
   become:'Учитель физкультуры, тренер, инструктор, организатор спортивных событий.',
   fit:['не представляешь жизнь без спорта','любишь тренировать других','ценишь командный дух'],
   fact:'Создан в 1947 году, один из первых восьми факультетов физической культуры в СССР.'},
  {id:'pf', name:'Педагогический факультет', animal:'Котёнок', ear:'pf',
   say:'Я умею слушать малышей и знаю сто игр на любой случай.',
   learn:'Начальное и дошкольное образование, детская психология, методики обучения младших школьников.',
   become:'Учитель начальных классов, воспитатель, педагог дополнительного образования.',
   fit:['тебе хорошо с маленькими детьми','любишь придумывать игры и праздники','умеешь объяснять просто'],
   fact:'На факультете сильное студенческое самоуправление.'},
  {id:'frf', name:'Факультет русской филологии и культуры', animal:'Ёжик', ear:'frf',
   say:'Я собираю слова, как ёжик грибы, и для каждого случая нахожу самое точное.',
   learn:'Русский язык, литература, культура. Дополнительно: редактирование, реклама и PR, журналистика.',
   become:'Учитель русского языка и литературы, редактор, журналист, специалист по PR.',
   fit:['много читаешь','любишь писать тексты','замечаешь ошибки в чужих сообщениях'],
   fact:'Кроме педагогики здесь есть специализации по издательскому делу, рекламе и журналистике.'},
  {id:'df', name:'Дефектологический факультет', animal:'Пчёлка', ear:'df',
   say:'Я трудолюбивая и терпеливая. Иду рядом с теми, кому труднее, и никогда не тороплю.',
   learn:'Логопедия, специальная психология, работа с детьми с особыми образовательными потребностями.',
   become:'Логопед, дефектолог, специальный психолог, тьютор.',
   fit:['хочешь помогать тем, кому сложнее','у тебя много терпения','радуешься чужим маленьким победам'],
   fact:'Стал самостоятельным факультетом в 2002 году.'},
  {id:'fsu', name:'Факультет социального управления', animal:'Корги', ear:'fsu',
   say:'Корги — пастушья собака. Я понимаю, как устроена команда, и умею собрать всех вместе.',
   learn:'Психология, социальная педагогика, управление, работа с молодёжью.',
   become:'Психолог, социальный педагог, менеджер, организатор молодёжных проектов.',
   fit:['тебе интересно, почему люди ведут себя так, а не иначе','любишь организовывать события','к тебе приходят за советом'],
   fact:'Около 1200 студентов. Практика проходит в школах, лагерях, социально-психологических центрах, на предприятиях и в органах власти.'}
];

function mascot(id, i) {
  return '<img class="m" style="--i:' + (i || 0) + '" src="img/' + id + '.webp" alt="" width="440" height="440" decoding="async">';
}
const $ = id => document.getElementById(id);
const byId = id => F.find(f => f.id === id);
function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

/* зверята на главной и в подвале */
$('peek').innerHTML = F.map((f, i) => mascot(f.ear, i)).join('');

/* три опроса */
/* Опрос 1 устроен как ДДО (классификация Е. А. Климова): 20 пар занятий, каждый из 5 типов встречается 8 раз.
   Опрос 2 устроен как «Карта интересов»: области интересов, шкала от «очень нравится» (+2) до «очень не нравится» (−2).
   Формулировки авторские: тексты из официальных бланков можно вставить вместо них, ключи останутся теми же. */
const TYPES = {
  P:{name:'Человек — природа', about:'Растения, животные, природные явления. Наблюдать, выращивать, исследовать.', f:{egf:1, ffk:.3}},
  T:{name:'Человек — техника', about:'Машины, приборы, программы. Собирать, настраивать, проектировать.', f:{fmf:1}},
  H:{name:'Человек — человек', about:'Общение, обучение, помощь. Объяснять, поддерживать, организовывать.', f:{pf:1, fsu:1, df:1, ffk:.7, fiya:.3, if:.3}},
  Z:{name:'Человек — знаковая система', about:'Числа, тексты, языки, схемы. Считать, анализировать, переводить.', f:{fmf:.8, fiya:.8, if:.7, frf:.6}},
  A:{name:'Человек — художественный образ', about:'Слово, музыка, изображение, сцена. Сочинять, оформлять, выступать.', f:{frf:1, fiya:.3, pf:.3}}
};
const DDO = [
  ['P','Ухаживать за животными в приюте','T','Собирать и настраивать роботов'],
  ['P','Выращивать растения в теплице','H','Объяснять новую тему ученикам'],
  ['P','Наблюдать за птицами в заповеднике','Z','Решать сложные математические задачи'],
  ['P','Делать анализ воды из реки и озера','A','Писать рассказы или стихи'],
  ['T','Ремонтировать велосипеды и бытовую технику','H','Помогать человеку разобраться в трудной ситуации'],
  ['T','Паять электронные схемы','Z','Составлять таблицы и вести учёт данных'],
  ['T','Настраивать звук и свет на концерте','A','Рисовать иллюстрации к книгам'],
  ['H','Организовывать праздник для класса','Z','Переводить текст с иностранного языка'],
  ['H','Вести тренировку для группы ребят','A','Играть роль в спектакле'],
  ['Z','Работать со старинными документами в архиве','A','Снимать и монтировать видео'],
  ['P','Работать в ботаническом саду','T','Проектировать модели в 3D-программе'],
  ['P','Лечить животных в ветеринарной клинике','H','Работать вожатым в детском лагере'],
  ['P','Изучать горные породы в экспедиции','Z','Писать компьютерные программы'],
  ['P','Ухаживать за садом и парком','A','Петь или играть в музыкальной группе'],
  ['T','Управлять сложным оборудованием на производстве','H','Консультировать людей и давать советы'],
  ['T','Испытывать новые приборы','Z','Проверять тексты на ошибки'],
  ['T','Собирать модели и макеты техники','A','Придумывать дизайн одежды или комнаты'],
  ['H','Заниматься с ребёнком, которому трудно учиться','Z','Анализировать статистику и делать выводы'],
  ['H','Проводить экскурсии по городу','A','Вести блог о книгах и фильмах'],
  ['Z','Разбираться в картах и схемах','A','Оформлять стенгазету или пост для соцсети']
];
const AREAS = [
  ['История', ['if'], ['Читать об исторических событиях','Смотреть документальные фильмы о прошлом','Ходить в исторические музеи']],
  ['Общество и право', ['if','fsu'], ['Обсуждать новости и устройство общества','Разбираться в законах и правах человека','Участвовать в дебатах']],
  ['Математика', ['fmf'], ['Решать олимпиадные задачи','Искать закономерности в числах','Разбираться в доказательствах']],
  ['Физика и техника', ['fmf'], ['Ставить опыты по физике','Разбираться, как работают приборы','Собирать электронные конструкторы']],
  ['Информатика', ['fmf'], ['Писать программы','Разбираться в устройстве компьютера','Создавать сайты или игры']],
  ['Биология и химия', ['egf'], ['Изучать, как устроены живые организмы','Проводить химические опыты','Наблюдать за животными и растениями']],
  ['География и экология', ['egf'], ['Изучать карты, страны и регионы','Участвовать в экологических акциях','Ходить в походы']],
  ['Иностранные языки', ['fiya'], ['Учить иностранные слова','Смотреть фильмы на языке оригинала','Переписываться с людьми из других стран']],
  ['Литература и журналистика', ['frf'], ['Читать художественные книги','Писать тексты, сочинения, посты','Брать интервью и готовить статьи']],
  ['Спорт', ['ffk'], ['Заниматься спортом','Смотреть соревнования и разбирать тактику','Помогать другим осваивать упражнения']],
  ['Работа с детьми', ['pf'], ['Играть и заниматься с младшими детьми','Придумывать праздники и поделки','Помогать младшим с уроками']],
  ['Психология и помощь', ['df','fsu'], ['Читать о психологии и поведении людей','Поддерживать друга в трудной ситуации','Помогать людям с особенностями здоровья']],
  ['Организация и управление', ['fsu'], ['Организовывать мероприятия','Руководить командой в проекте','Участвовать в школьном самоуправлении']]
];
const SURVEYS = [
  {id:'s1', kind:'pair', title:'Какой тип профессий тебе ближе', about:'Выбирай из каждой пары занятие, которое нравится больше. Представь, что любому из них можно научиться',
   time:'4 минуты', w:.35, q: DDO.map(d => [[d[0], d[2]], 'Что ты выберешь?', [d[1], d[3]]])},
  {id:'s2', kind:'scale', title:'Карта интересов', about:'Отметь, насколько тебе нравится каждое занятие', time:'6 минут', w:.4,
   opts:[['Очень нравится',2],['Нравится',1],['Не знаю',0],['Не нравится',-1],['Совсем не нравится',-2]],
   q: [].concat(...AREAS.map((a, ai) => a[2].map(t => [a[1], t, ai])))},
  {id:'s3', kind:'scale', title:'Что мне важно в работе', about:'Отметь, что для тебя ценно в будущей профессии', time:'2 минуты', w:.25,
   opts:[['Очень важно',2],['Было бы неплохо',1],['Не важно',0]], q:[
    [['df','fsu','pf'],'Мне важно помогать людям, которым трудно'],
    [['pf','df'],'Мне важно видеть, как дети растут и учатся новому'],
    [['if','egf','fmf'],'Мне важно постоянно узнавать новое и исследовать'],
    [['fmf','egf'],'Мне важно работать с точными данными и получать ясный результат'],
    [['ffk','egf'],'Мне важно много двигаться, а не сидеть за столом'],
    [['frf','fiya','pf'],'Мне важно творить: писать, придумывать, выступать'],
    [['fiya','fsu'],'Мне важно общаться с разными людьми и культурами'],
    [['fsu','ffk'],'Мне важно вести команду и отвечать за результат'],
    [['if','frf'],'Мне важно сохранять и передавать знания, традиции, культуру']]}
];
/* сохранённые ответы проверяются: принимаются только массивы нужной длины с допустимыми баллами */
function cleanAnswers(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  SURVEYS.forEach(s => {
    const a = raw[s.id], ok = s.kind === 'pair' ? [0, 1] : s.opts.map(o => o[1]);
    if (Array.isArray(a) && a.length === s.q.length && a.every(v => ok.indexOf(v) > -1)) out[s.id] = a.slice();
  });
  return out;
}
let ANS = cleanAnswers(store('ns-surveys2'));
const done = s => Array.isArray(ANS[s.id]) && ANS[s.id].length === s.q.length;
const left = () => SURVEYS.filter(s => !done(s));
const leftText = n => n === 1 ? 'Остался 1 опрос' : 'Осталось ' + n + ' опроса';
/* профиль по Климову: сколько раз выбран каждый тип (из 8) */
function ddoProfile() {
  const c = {P:0, T:0, H:0, Z:0, A:0};
  if (done(SURVEYS[0])) ANS.s1.forEach((a, i) => { c[DDO[i][a ? 2 : 0]]++; });
  return Object.keys(c).map(k => ({k, n:c[k], t:TYPES[k]})).sort((x, y) => y.n - x.n);
}
/* области интересов: сумма баллов от −6 до +6 */
function areaProfile() {
  if (!done(SURVEYS[1])) return [];
  return AREAS.map((a, ai) => ({name:a[0], v:a[2].reduce((s, t, j) => s + ANS.s2[ai * 3 + j], 0)})).sort((x, y) => y.v - x.v);
}
function calc() {
  const res = F.map(f => ({f, v:0, why:[]})), R = id => res.find(r => r.f.id === id);
  // 1. ДДО
  if (done(SURVEYS[0])) {
    const prof = ddoProfile(), s = {}; prof.forEach(p => s[p.k] = p.n / 8);
    res.forEach(r => {
      let num = 0, den = 0;
      Object.keys(TYPES).forEach(k => { const w = TYPES[k].f[r.f.id] || 0; num += w * s[k]; den += w; });
      if (den) r.v += SURVEYS[0].w * num / den;
    });
    prof.filter(p => p.n >= 5).forEach(p => Object.keys(p.t.f).forEach(id => { if (p.t.f[id] >= .6) R(id).why.push('Тебе близок тип профессий «' + p.t.name + '»'); }));
  }
  // 2–3. шкалы: учитываются только положительные ответы
  SURVEYS.slice(1).forEach(s => {
    if (!done(s)) return;
    const got = {}, max = {};
    s.q.forEach((q, i) => q[0].forEach(id => {
      max[id] = (max[id] || 0) + 2; got[id] = (got[id] || 0) + Math.max(0, ANS[s.id][i]);
      if (ANS[s.id][i] === 2) R(id).why.push(q[1]);
    }));
    res.forEach(r => { if (max[r.f.id]) r.v += s.w * got[r.f.id] / max[r.f.id]; });
  });
  return res.sort((a, b) => b.v - a.v);
}
function marks() {
  const m = {}; if (left().length) return m;
  calc().forEach((r, i) => { if (i < 3 && r.v >= .3) m[r.f.id] = {rank:i, why:r.why, label: i ? 'Подходит' : 'Ближе всего'}; });
  return m;
}
const chip = k => k ? '<span class="chip' + (k.rank ? ' soft' : '') + '">' + k.label + '</span>' : '';
const order = () => left().length ? F.slice() : calc().map(r => r.f);

/* факультеты */
function renderFaculties() {
  const m = marks(), n = left().length;
  $('fgrid').innerHTML = order().map((f, i) =>
    '<a class="fcard' + (m[f.id] ? ' fit' : '') + '" href="#f-' + f.id + '">' + mascot(f.ear, i) + chip(m[f.id]) +
    '<span class="ftext"><span class="fname">' + f.name + '</span><span class="fanimal">' + f.animal + '</span></span></a>').join('');
  $('fhint').innerHTML = n ? 'Пройди <a href="#izuchi">три опроса</a>, и сайт отметит факультеты, которые тебе ближе.'
    : Object.keys(m).length ? 'Первыми идут факультеты, которые ближе всего к твоим ответам. Они отмечены.'
    : 'По твоим ответам ни один факультет не выделился, поэтому отметок нет.';
}
function showFaculty(id) {
  const f = byId(id), o = order(), n = o[(o.indexOf(f) + 1) % o.length], k = marks()[id];
  $('detail').innerHTML =
    '<div class="detail-head">' + mascot(f.ear) + '<div>' + chip(k) + '<h2>' + f.name + '</h2><p class="say">«' + f.say + '»</p><p class="note">' + f.animal + '</p></div></div>' +
    (k && k.why.length ? '<div class="why"><h4>Почему тебе может подойти</h4><ul>' + k.why.slice(0, 4).map(x => '<li>' + x + '</li>').join('') + '</ul></div>' : '') +
    '<div class="detail-grid">' +
    '<div><h4>Чему здесь учат</h4><p>' + f.learn + '</p></div>' +
    '<div><h4>Кем ты станешь</h4><p>' + f.become + '</p></div>' +
    '<div><h4>Тебе сюда, если ты</h4><ul>' + f.fit.map(x => '<li>' + x + '</li>').join('') + '</ul></div>' +
    '<div><h4>Знаешь ли ты</h4><p>' + f.fact + '</p></div></div>' +
    '<p class="note">Какие ЕГЭ нужны, зависит от профиля. Точный список публикует приёмная комиссия на <a href="https://yspu.org" target="_blank" rel="noopener">yspu.org</a>.</p>';
  $('fnext').href = '#f-' + n.id; $('fnextName').textContent = n.name;
}

/* результаты */
function profiles() {
  const p = ddoProfile(), a = areaProfile().filter(x => x.v > 0).slice(0, 4);
  return '<div class="profiles"><div class="prof"><h3>Тип профессий</h3><p class="note">Сколько раз из 8 ты выбрал занятия каждого типа</p>' +
    p.map((x, i) => '<div class="prow' + (i === 0 ? ' lead' : '') + '"><div class="ptop"><span>' + x.t.name + '</span><span class="pn">' + x.n + ' из 8</span></div><span class="bar"><i style="width:' + (x.n / 8 * 100) + '%"></i></span>' +
      (i === 0 ? '<p class="note">' + x.t.about + '</p>' : '') + '</div>').join('') + '</div>' +
    '<div class="prof"><h3>Самые сильные интересы</h3><p class="note">Области, где больше всего ответов «нравится»</p>' +
    (a.length ? a.map(x => '<div class="prow"><div class="ptop"><span>' + x.name + '</span><span class="pn">+' + x.v + '</span></div><span class="bar"><i style="width:' + (x.v / 6 * 100) + '%"></i></span></div>').join('')
              : '<p>Ярко выраженных интересов пока не видно. Это нормально: попробуй разные занятия и вернись к опросу позже.</p>') + '</div></div>';
}
function renderResults() {
  const n = left().length;
  if (n) {
    $('resLead').textContent = 'Результаты появятся, когда пройдёшь все три опроса. ' + leftText(n) + '.';
    $('resBody').innerHTML = '<div class="ractions"><a class="btn" href="#izuchi">Перейти к опросам</a></div>';
    return;
  }
  const c = calc(), m = marks(), top = c.filter(r => m[r.f.id]);
  $('resLead').textContent = top.length
    ? 'Эти факультеты ближе всего к твоему типу профессий, интересам и ценностям. Это подсказка, решение остаётся за тобой.'
    : 'Ни один факультет не набрал заметного совпадения. Так бывает, если почти везде выбран ответ «не моё». Загляни к факультетам напрямую или пройди опросы ещё раз.';
  const g = savedGrade();
  $('resBody').innerHTML = '<div class="grade"><p>В каком ты классе?</p><div class="grade-row">' +
    GRADES.map(x => '<button type="button" class="gchip' + (g === x ? ' on' : '') + '" data-grade="' + x + '">' + x + '</button>').join('') +
    '</div><p class="note">Это нужно для отчёта по нашему проекту. Имя и контакты мы не собираем.</p></div>' +
    (top.length ? '<div class="rtop">' + top.map(r =>
      '<a class="rcard" href="#f-' + r.f.id + '">' + mascot(r.f.ear) + '<div class="rbody">' + chip(m[r.f.id]) + '<h3>' + r.f.name + '</h3><p class="say">«' + r.f.say + '»</p>' +
      (r.why.length ? '<ul class="whyl">' + r.why.slice(0, 3).map(x => '<li>' + x + '</li>').join('') + '</ul>' : '') + '</div></a>').join('') + '</div>' : '') +
    profiles() +
    '<h3 class="rank-h">Все факультеты по совпадению</h3><div class="rank">' + c.map(r =>
      '<a class="rrow" href="#f-' + r.f.id + '"><span class="rname">' + r.f.name + '</span><span class="bar"><i style="width:' + Math.round(r.v * 100) + '%"></i></span></a>').join('') + '</div>' +
    '<div class="ractions"><a class="btn" href="#fakultety">Смотреть факультеты</a><a class="btn quiet" href="#izuchi">Пройти опросы заново</a></div>';
}

/* страница опросов */
let cur = null, idx = 0, tmp = [];
/* защита от гонок: отложенный ответ можно отменить, а сразу после показа вопроса клики игнорируются (двойной тап) */
let picking = false, pickTimer = 0, quizReady = 0;
function cancelPick() { clearTimeout(pickTimer); picking = false; }
function quizShown() {
  quizReady = performance.now() + 280;
  const q = $('quiz').querySelector('.qtext');
  if (q) { q.setAttribute('tabindex', '-1'); try { q.focus({preventScroll: true}); } catch (e) {} }
}
function renderSurveys() {
  const l = left(), n = SURVEYS.length - l.length;
  cancelPick(); $('qStatus').textContent = '';
  cur = null; $('quiz').hidden = true; $('surveys').hidden = false;
  $('surveys').innerHTML = '<p class="sprog">Пройдено ' + n + ' из ' + SURVEYS.length + '</p><div class="bar"><i style="width:' + (n / SURVEYS.length * 100) + '%"></i></div><div class="slist">' +
    SURVEYS.map((s, i) => '<div class="scard"><span class="num">' + (i + 1) + '</span><div class="sbody"><h3>' + s.title + '</h3><p>' + s.about + '. ' + s.q.length + (s.kind === 'pair' ? ' пар' : ' вопросов') + ', ' + s.time + '.</p></div><div class="act">' +
      (done(s) ? '<span class="chip soft">Пройден</span><button class="link" type="button" data-start="' + s.id + '">Пройти заново</button>'
               : '<button class="btn' + (s === l[0] ? '' : ' quiet') + '" type="button" data-start="' + s.id + '">Начать</button>') + '</div></div>').join('') + '</div>' +
    (l.length ? '' : '<div class="sdone"><a class="btn" href="#rezultat">Посмотреть результаты</a><button class="link" type="button" id="resetAll">Сбросить все ответы</button></div>');
}
let barW = 0;
function renderQ(dir) {
  const q = cur.q[idx], pair = cur.kind === 'pair', w = idx / cur.q.length * 100, from = idx ? barW : 0;
  $('quiz').dataset.dir = dir || 'fwd';
  $('quiz').innerHTML =
    '<div class="qhead"><span>' + cur.title + '</span><span class="qcount">' + (idx + 1) + ' из ' + cur.q.length + '</span></div>' +
    '<div class="bar"><i style="width:' + from + '%"></i></div>' +
    '<p class="qtext' + (pair ? ' small' : '') + '">' + q[1] + '</p>' +
    (pair ? '<div class="opts pair">' + q[2].map((t, i) => '<button class="opt" type="button" data-s="' + i + '">' + t + '</button>').join('') + '</div>'
          : '<div class="opts n' + cur.opts.length + '">' + cur.opts.map(o => '<button class="opt" type="button" data-s="' + o[1] + '">' + o[0] + '</button>').join('') + '</div>') +
    '<div class="qlinks">' + (idx ? '<button class="link" type="button" id="qback">Назад</button>' : '') + '<button class="link" type="button" id="toList">К списку опросов</button></div>';
  barW = w;
  $('qStatus').textContent = 'Вопрос ' + (idx + 1) + ' из ' + cur.q.length;
  quizShown();
  requestAnimationFrame(() => requestAnimationFrame(() => { const b = $('quiz').querySelector('.bar i'); if (b) b.style.width = w + '%'; }));
}
function startSurvey(id) {
  const s = SURVEYS.find(x => x.id === id);
  if (!s) return;
  cancelPick();
  cur = s; idx = 0; tmp = [];
  $('surveys').hidden = true; $('quiz').hidden = false; renderQ();
  const r = $('quiz').getBoundingClientRect();
  if (r.top < 70 || r.top > innerHeight * .45) window.scrollTo({top: scrollY + r.top - 84, behavior: REDUCED ? 'auto' : 'smooth'});
}
function refresh() {
  const n = left().length, cta = $('heroCta');
  renderFaculties(); renderResults();
  $('navRes').hidden = !!n;
  cta.textContent = !n ? 'Мои результаты' : n < SURVEYS.length ? 'Продолжить опросы' : 'Начать с себя';
  cta.setAttribute('href', n ? '#izuchi' : '#rezultat');
}
$('surveys').addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.start) startSurvey(t.dataset.start);
  else if (t.id === 'resetAll') {
    if (t.dataset.sure) { ANS = {}; store('ns-surveys2', ANS); refresh(); renderSurveys(); }
    else { t.dataset.sure = '1'; t.textContent = 'Точно сбросить? Нажми ещё раз'; }
  }
});
$('quiz').addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t || performance.now() < quizReady) return;
  if (t.id === 'toList') return renderSurveys();   /* отменяет и отложенный ответ */
  if (t.classList.contains('opt')) {
    if (picking || !cur) return;
    const s = cur, v = +t.dataset.s;
    picking = true; t.classList.add('picked');
    pickTimer = setTimeout(() => { picking = false; if (cur === s) answer(v); }, REDUCED ? 0 : 170);
  } else if (picking) return;
  else if (t.dataset.start) startSurvey(t.dataset.start);
  else if (t.id === 'qback' && idx > 0) { tmp.pop(); idx--; renderQ('back'); }
});
function answer(v) {
    tmp.push(v); idx++;
    if (idx < cur.q.length) return renderQ();
    ANS[cur.id] = tmp; store('ns-surveys2', ANS); refresh();
    const l = left();
    if (!l.length) { sendResult(); renderSurveys(); location.hash = 'rezultat'; setTimeout(celebrate, 350); return; }
    $('quiz').innerHTML = '<div class="qhead"><span>' + cur.title + '</span><span>Пройден</span></div><div class="bar"><i style="width:100%"></i></div>' +
      '<p class="qtext">Готово. ' + leftText(l.length) + '.</p>' +
      '<div class="qlinks"><button class="btn" type="button" data-start="' + l[0].id + '">Дальше: ' + l[0].title + '</button><button class="link" type="button" id="toList">К списку опросов</button></div>';
    $('quiz').dataset.dir = 'done';
    $('qStatus').textContent = 'Опрос пройден';
    quizShown();
}

/* отправка анонимных результатов в таблицу (работает, когда в config.js указан адрес) */
const ENDPOINT = (window.NS_CONFIG && window.NS_CONFIG.endpoint) || '';
const GRADES = ['8 класс', '9 класс', '10 класс', '11 класс', 'Другое'];
const POLLS = ['да', 'немного', 'нет'];
let idCache = '';
function myId() {
  if (idCache) return idCache;
  let id = store('ns-id');
  if (typeof id !== 'string' || !/^u[0-9a-z]{6,24}$/.test(id)) {
    const r = new Uint32Array(2);
    try { crypto.getRandomValues(r); } catch (e) { r[0] = Math.random() * 4294967296; r[1] = Math.random() * 4294967296; }
    id = 'u' + Date.now().toString(36) + r[0].toString(36) + r[1].toString(36).slice(0, 4);
    store('ns-id', id);
  }
  return (idCache = id);
}
function savedGrade() { const g = store('ns-grade'); return GRADES.indexOf(g) > -1 ? g : ''; }
/* Очередь отправки. Каждая запись ждёт ответа скрипта таблицы: при «busy», «limit» или обрыве сети
   повторяется с паузой, а если вкладку закрыли — досылается при следующем открытии сайта.
   В очереди не больше одной записи каждого вида: новый ответ заменяет старый. */
const QKEY = 'ns-queue', RETRY = [3000, 8000, 20000, 45000];
let qMem = null, qBusy = false, qTry = 0, qTimer = 0;
function queue() {
  if (qMem) return qMem;
  const raw = store(QKEY);
  qMem = Array.isArray(raw) ? raw.filter(x => x && typeof x === 'object' && ['result', 'grade', 'poll'].indexOf(x.k) > -1 && x.d && typeof x.d === 'object').slice(0, 3) : [];
  return qMem;
}
function saveQueue() { store(QKEY, qMem); }
function send(d) {
  if (!ENDPOINT) return;
  d.id = myId();
  const k = d.kind === 'result' ? 'result' : d.grade ? 'grade' : 'poll';
  qMem = queue().filter(x => x.k !== k);
  qMem.push({k, d});
  saveQueue();
  qTry = 0;
  flush(k === 'result' && !REDUCED ? Math.random() * 2500 : 0);
}
function flush(delay) {
  clearTimeout(qTimer);
  if (delay) { qTimer = setTimeout(flush, delay); return; }
  if (qBusy || !ENDPOINT || !queue().length) return;
  qBusy = true;
  const item = qMem[0];
  item.d.id = myId();
  let ctl = null, abort = 0;
  try { ctl = new AbortController(); abort = setTimeout(() => ctl.abort(), 30000); } catch (e) {}
  fetch(ENDPOINT, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(item.d), signal: ctl ? ctl.signal : undefined})
    .then(r => r.text())
    .then(t => t.trim(), () => 'net')
    .then(t => {
      clearTimeout(abort); qBusy = false;
      const retry = t === 'busy' || t === 'limit' || t === 'error' || t === 'net';
      if (!retry) {                       /* ok, а также окончательные отказы (bad, full) — больше не слать */
        qMem = queue().filter(x => x !== item); saveQueue(); qTry = 0;
        if (qMem.length) flush(400);
      } else if (qTry < RETRY.length) {
        flush(RETRY[qTry++] * (0.7 + Math.random() * 0.6));
      }                                   /* иначе запись остаётся в очереди до следующего открытия сайта */
    });
}
function sendResult() {
  const c = calc(), m = marks(), p = ddoProfile();
  send({kind:'result', grade: savedGrade(), device: innerWidth < 760 ? 'телефон' : 'компьютер',
    top: c.filter(r => m[r.f.id]).map(r => r.f.name),
    leadType: p[0].t.name,
    profile: p.map(x => x.t.name.replace('Человек — ', '') + ' ' + x.n).join(', '),
    interests: areaProfile().filter(x => x.v > 0).slice(0, 4).map(x => x.name + ' +' + x.v).join(', '),
    scores: c.map(r => r.f.name.replace(' факультет', '').replace('Факультет ', '') + ' ' + Math.round(r.v * 100)).join(', '),
    answers: ANS});
}
$('resBody').addEventListener('click', e => {
  const b = e.target.closest('[data-grade]'); if (!b) return;
  if (GRADES.indexOf(b.dataset.grade) < 0) return;
  store('ns-grade', b.dataset.grade); send({grade: b.dataset.grade});
  document.querySelectorAll('[data-grade]').forEach(x => x.classList.toggle('on', x === b));
});

/* меню на телефоне */
/* открывается и закрывается с анимацией: при закрытии класс closing держит меню на экране, пока оно уезжает */
const topBar = document.querySelector('.top');
let menuTimer = 0;
const menuOpen = () => topBar.classList.contains('open') && !topBar.classList.contains('closing');
function setMenu(open) {
  clearTimeout(menuTimer);
  if (open) {
    topBar.classList.remove('closing'); topBar.classList.add('open');
    $('menuBtn').setAttribute('aria-expanded', 'true');
    return;
  }
  if (!menuOpen()) return;
  $('menuBtn').setAttribute('aria-expanded', 'false');
  topBar.classList.add('closing');
  menuTimer = setTimeout(() => topBar.classList.remove('open', 'closing'), REDUCED ? 0 : 230);
}
$('menuBtn').addEventListener('click', () => setMenu(!menuOpen()));
window.addEventListener('hashchange', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen()) { setMenu(false); $('menuBtn').focus(); } });
document.addEventListener('click', e => { if (menuOpen() && !e.target.closest('.top-in')) setMenu(false); });

/* страницы */
const PAGES = ['glavnaya', 'izuchi', 'rezultat', 'fakultety', 'trevozhno', 'o-proekte'];
function route() {
  let h = (location.hash || '').slice(1), p = 'glavnaya';
  if (h.indexOf('f-') === 0 && byId(h.slice(2))) { p = 'f'; showFaculty(h.slice(2)); }
  else if (PAGES.indexOf(h) > -1) p = h;
  document.querySelectorAll('.page').forEach(el => { el.hidden = el.dataset.page !== p; });
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (p === 'f' ? 'fakultety' : p)));
  /* наверх мгновенно: плавная прокрутка через всю страницу тормозит на слабых телефонах */
  const de = document.documentElement;
  de.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); de.style.scrollBehavior = '';
}
window.addEventListener('hashchange', () => {
  cancelPick();
  route();
  /* для клавиатуры и скринридера: фокус на заголовок новой страницы */
  const page = document.querySelector('.page:not([hidden])'), hd = page && page.querySelector('h2');
  if (hd) { hd.setAttribute('tabindex', '-1'); try { hd.focus({preventScroll: true}); } catch (e) {} }
});
refresh(); renderSurveys(); route();
/* досылаем то, что не ушло в прошлый раз */
flush(1500);
window.addEventListener('online', () => { qTry = 0; flush(1000); });

/* дыхание */
let timer = null;
$('breathBtn').addEventListener('click', () => {
  const box = $('breath'), txt = $('breathTxt'), btn = $('breathBtn');
  if (timer) { clearTimeout(timer); timer = null; box.className = 'breath'; txt.textContent = 'Готов?'; btn.textContent = 'Начать'; return; }
  btn.textContent = 'Остановить';
  let n = 0;
  (function cycle() {
    if (n++ >= 6) { timer = null; box.className = 'breath'; txt.textContent = 'Молодец'; btn.textContent = 'Ещё раз'; return; }
    box.className = 'breath in'; txt.textContent = 'Вдох';
    timer = setTimeout(() => { box.className = 'breath out'; txt.textContent = 'Выдох'; timer = setTimeout(cycle, 6000); }, 4000);
  })();
});

/* опрос */
(() => { const v = store('ns-poll'); if (POLLS.indexOf(v) > -1) document.querySelectorAll('#poll [data-v]').forEach(x => x.classList.toggle('on', x.dataset.v === v)); })();
$('poll').addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  if (POLLS.indexOf(b.dataset.v) < 0) return;
  store('ns-poll', b.dataset.v); send({poll: b.dataset.v});
  document.querySelectorAll('#poll [data-v]').forEach(x => x.classList.toggle('on', x === b));
  $('pollMsg').hidden = false;
});


/* ===== анимации ===== */

/* блоки плавно появляются при прокрутке */
const RV_SEL = '.sec-head>*, .steps li, .door, .fcard, .rcard, .prof, .rrow, .scard, .faq details, .about-grid>div, .breath-box, .help, .poll, .detail-head, .detail-grid>div, .why, .grade, .ractions, .rank-h';
/* Скорость прокрутки: при быстром листании блоки появляются сразу короткой вспышкой, без очереди,
   а то, что пролетело выше экрана, показывается мгновенно, чтобы не оставалось пустых мест. */
let scrollY0 = window.scrollY, scrollT0 = performance.now(), scrollSpeed = 0;
window.addEventListener('scroll', () => {
  const t = performance.now(), dt = t - scrollT0;
  /* после паузы первое событие делим на время кадра, а не на всю паузу, иначе скорость занижена */
  if (dt > 0) scrollSpeed = dt > 100 ? Math.abs(window.scrollY - scrollY0) / 16 : scrollSpeed * .5 + Math.abs(window.scrollY - scrollY0) / dt * .5;
  scrollY0 = window.scrollY; scrollT0 = t;
}, {passive: true});
const curSpeed = () => performance.now() - scrollT0 < 150 ? scrollSpeed : 0;   /* px/мс; 0 — страница стоит */
const rvObserver = ('IntersectionObserver' in window && !REDUCED) ? new IntersectionObserver(list => {
  /* > 3000 px/с — сразу без анимации (глаз её не увидит), > 1200 px/с — короткая вспышка, иначе — полная анимация */
  const sp = curSpeed(), mode = sp > 3 ? 'instant' : sp > 1.2 ? 'quick' : 'calm', cap = sp > .4 ? 2 : 5;
  /* очередь (лесенка) только для блоков, въехавших одновременно; одиночный блок появляется сразу */
  let k = 0;
  list.slice().sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach(en => {
    const el = en.target, r = en.boundingClientRect;
    if (en.isIntersecting) { el.style.setProperty('--d', Math.min(k++, cap)); el.classList.add('in', mode); }
    else if (r.bottom <= 0 && r.height) el.classList.add('in', 'instant');   /* уже над экраном */
    else return;
    rvObserver.unobserve(el);
  });
}, {rootMargin: '0px 0px 20% 0px', threshold: 0}) : null;
function reveal() {
  if (!rvObserver) return;
  document.querySelectorAll('main').forEach(root => root.querySelectorAll(RV_SEL).forEach(el => {
    if (el.dataset.rv) return;
    el.dataset.rv = '1';
    el.classList.add('rv');
    rvObserver.observe(el);
  }));
}
let rvQueued = false;
new MutationObserver(() => {
  if (rvQueued) return;
  rvQueued = true;
  requestAnimationFrame(() => { rvQueued = false; reveal(); });
}).observe(document.querySelector('main'), {childList: true, subtree: true});
reveal();

/* зверята на главной подпрыгивают, если навести или нажать */
document.getElementById('peek').addEventListener('pointerover', e => {
  const m = e.target.closest('.m');
  if (!m || REDUCED || m.classList.contains('hop')) return;
  m.classList.add('hop');
  m.addEventListener('animationend', () => m.classList.remove('hop'), {once: true});
});

/* конфетти, когда пройдены все три опроса */
function celebrate() {
  if (REDUCED) return;
  const c = document.createElement('canvas'), x = c.getContext && c.getContext('2d');
  if (!x) return;
  c.className = 'confetti'; c.setAttribute('aria-hidden', 'true');
  const W = innerWidth, H = innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = W * dpr; c.height = H * dpr; x.scale(dpr, dpr);
  document.body.appendChild(c);
  const colors = ['#4F5DF5', '#8EA0FF', '#FFC94D', '#FF8FA3', '#5CD6A9', '#A9C6FF'], P = [], n = W < 760 ? 90 : 150;
  for (let i = 0; i < n; i++) {
    const l = i % 2 === 0;
    P.push({x: l ? -10 : W + 10, y: H * (.6 + Math.random() * .25), vx: (l ? 1 : -1) * (3 + Math.random() * (W < 760 ? 5 : 9)),
      vy: -(9 + Math.random() * 9), g: .26 + Math.random() * .1, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, c: colors[i % colors.length], o: 1});
  }
  const t0 = performance.now();
  (function frame(t) {
    const el = t - t0; let alive = 0;
    x.clearRect(0, 0, W, H);
    P.forEach(p => {
      p.vx *= .99; p.vy = Math.min(p.vy + p.g, 7); p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (el > 2200) p.o = Math.max(0, p.o - .025);
      if (p.y > H + 20 || p.o <= 0) return;
      alive++;
      x.save(); x.globalAlpha = p.o; x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c;
      x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 1.7)) + 1); x.restore();
    });
    if (alive && el < 5000) requestAnimationFrame(frame); else c.remove();
  })(t0);
}
