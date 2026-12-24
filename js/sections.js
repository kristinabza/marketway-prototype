// Этапы, мобильный аккордеон, калькулятор и форма. Всё внутри IIFE, чтобы имена не попадали в глобальную область
(() => {
// Фото этапов: впишите пути, например 'assets/img/step-1.jpg'
const STEP_PHOTOS = ['assets/img/step-1.jpg', 'assets/img/step-2.jpg', 'assets/img/step-3.jpg', 'assets/img/step-4.jpg', 'assets/img/step-5.jpg'];

const Q = q => [...document.querySelectorAll(q)],
  $ = i => document.getElementById(i);
const S = [
  ['Выкуп', 'Находим и выкупаем', 'Проверяем поставщика, согласуем образец и оплачиваем партию.'],
  ['Приёмка', 'Принимаем в Гуанчжоу', 'Считаем места, взвешиваем, присылаем фото и видео.'],
  ['Проверка', 'Проверяем и маркируем', 'Ищем брак, клеим коды и этикетки.'],
  ['Доставка', 'Везём и оформляем', 'Выбираем маршрут, готовим документы, проходим таможню.'],
  ['Склад', 'Сдаём на маркетплейс', 'Доставляем на склад площадки. Товар готов к продаже.']
], G = ['Подтверждение оплаты и образец товара', 'Фото, видео и точный вес партии', 'Отчёт о браке и готовую маркировку', 'Документы на ввоз и статус груза', 'Товар на складе, готовый к продаже'];
let cur = -1;
const trk = document.querySelector('.trk'),
  stops = document.querySelector('.stops');

function step(i) {
  if (i == cur) return;
  cur = i;
  $('sn').textContent = i + 1;
  $('st').textContent = S[i][1];
  $('sd').textContent = S[i][2];
  $('sg').textContent = G[i];
  if (STEP_PHOTOS[i]) {
    const m = new Image();
    m.src = STEP_PHOTOS[i];
    m.alt = S[i][1];
    $('sp').replaceChildren(m)
  } else $('sp').textContent = 'Фото этапа ' + (i + 1);
  Q('.pc [data-s]').forEach(e => e.classList.toggle('ok', +e.dataset.s <= i));
  document.querySelector('.belt').style.setProperty('--p', i / 4);
  Q('.stops button').forEach((b, j) => b.setAttribute('aria-pressed', i == j))
}
const wide = () => innerWidth > 900,
  len = () => trk.offsetHeight - trk.firstElementChild.offsetHeight;
S.forEach((a, i) => {
  const b = document.createElement('button');
  b.textContent = a[0];
  b.onclick = () => wide() ? scrollTo(0, trk.getBoundingClientRect().top + scrollY - 80 + len() * (i + .5) / 5) : step(i);
  stops.append(b)
});
step(0);
// на мобилке этапы — аккордеон: открыт один этап, остальные свёрнуты
const stepsM = document.querySelector('.steps-m');
if (stepsM) {
  const open = li => Q('.steps-m .stp').forEach(x => {
    x.classList.toggle('open', x == li);
    x.querySelector('.stp-h').setAttribute('aria-expanded', x == li)
  });
  S.forEach((a, i) => {
    const li = document.createElement('li');
    li.className = 'stage dark stp';
    li.innerHTML = '<button class="stp-h" type="button" aria-expanded="false" aria-controls="stp' + i + '"><span class="stp-n num"></span><span class="stp-t"></span><span class="stp-x" aria-hidden="true"></span></button><div class="stp-b" id="stp' + i + '"><div><p></p><div class="get"><small>Вы получаете</small><b></b></div><div class="gray"></div></div></div>';
    li.querySelector('.stp-n').textContent = i + 1;
    li.querySelector('.stp-t').textContent = a[1];
    li.querySelector('p').textContent = a[2];
    li.querySelector('.get b').textContent = G[i];
    const ph = li.querySelector('.gray');
    if (STEP_PHOTOS[i]) {
      const m = new Image();
      m.src = STEP_PHOTOS[i];
      m.alt = a[1];
      m.loading = 'lazy';
      ph.append(m)
    } else ph.textContent = 'Фото этапа ' + (i + 1);
    li.querySelector('.stp-h').onclick = () => open(li.classList.contains('open') ? null : li);
    stepsM.append(li)
  });
  open(stepsM.firstElementChild) // по умолчанию открыт первый этап
}

function onScroll() {
  if (wide() && len() > 0) step(Math.max(0, Math.min(4, Math.floor((80 - trk.getBoundingClientRect().top) / len() * 5))));
  let id = '';
  Q('.sec').forEach(e => {
    if (e.getBoundingClientRect().top < 200) id = e.id
  });
  Q('nav a').forEach(a => a.classList.toggle('cur', a.hash == '#' + id))
}
addEventListener('scroll', onScroll, {
  passive: true
});
onScroll();
const boxes = Q('.opt input'),
  chips = Q('.chips input'),
  crate = document.querySelector('.stks'),
  presets = Q('.preset'),
  go = $('go');
const st = boxes.map(b => {
  const e = document.createElement('span');
  e.className = 'stk';
  e.textContent = b.value;
  crate.append(e);
  return e
});
// готовые наборы: пресет подсвечен, только если набор отмечен целиком
const SETS = {
    all: ['Выкуп', 'Проверка', 'Маркировка', 'Доставка', 'Импорт'],
    logi: ['Доставка', 'Импорт']
  },
  same = (a, b) => a.length == b.length && a.every(x => b.includes(x));
// чипы в форме: по умолчанию пустые, повторяют выбор услуг, только если его меняли в блоке выше
let touched = false;
const syncChips = () => chips.forEach(c => c.checked = touched && boxes.some(b => b.checked && b.value == c.value));

function need() {
  const on = boxes.filter(b => b.checked).map(b => b.value);
  boxes.forEach((b, i) => st[i].classList.toggle('no', !b.checked));
  syncChips();
  $('pickN').textContent = on.length + ' из ' + boxes.length;
  $('pickName').textContent = !on.length ? 'Ничего не выбрано' : same(on, SETS.all) ? 'Полный цикл под ключ' : same(on, SETS.logi) ? 'Только логистика и таможня' : 'Своя сборка';
  presets.forEach(p => p.setAttribute('aria-pressed', same(on, SETS[p.dataset.set])));
  go.disabled = !on.length
}
need();
presets.forEach(p => p.onclick = () => {
  touched = true;
  boxes.forEach(b => b.checked = SETS[p.dataset.set].includes(b.value));
  need();
  fill()
});
go.onclick = () => {
  touched = true;
  need();
  $('start').scrollIntoView()
};
const val = n => document.querySelector('[name=' + n + ']:checked').value;

function calc() {
  $('kg').textContent = $('w').value;
  const k = {
    'товары для дома': 0,
    'электронику': .5,
    'одежду': .2
  } [$('cat').value];
  [3, 5].forEach(r => {
    $('o' + r).textContent = '$' + Math.round($('w').value * (r + k)).toLocaleString('ru');
    $('k' + r).textContent = '≈ $' + (r + k).toLocaleString('ru') + ' за кг'
  })
}
let used = false;
const fill = () => {
  $('need').value = used ? $('cat').value + ', ' + $('w').value + ' кг, ' + (val('m') == 3 ? 'белая' : 'ускоренная') + ' доставка' : '';
  $('need').parentElement.hidden = !used
};
$('calc').oninput = () => {
  used = true;
  calc();
  fill()
};
boxes.forEach(b => b.onchange = () => {
  touched = true;
  need();
  fill()
});
calc();
$('send').onclick = () => {
  used = true;
  fill()
};
Q('.case').forEach(c => c.onclick = () => Q('.case').forEach(x => x.classList.toggle('on', x == c)));
const pk = document.querySelector('.pack'),
  f1 = $('f1'),
  f2 = $('f2');
f1.oninput = f2.oninput = () => {
  pk.classList.remove('sent');
  pk.classList.toggle('has', f1.value.trim().length > 2 || f2.value.trim().length > 0);
  pk.classList.toggle('shut', f2.checkValidity())
};
pk.addEventListener('animationend', e => e.target == pk && pk.classList.remove('back'));
let back;
document.querySelector('form').onsubmit = e => {
  e.preventDefault();
  clearTimeout(back);
  pk.classList.remove('back');
  pk.classList.add('has', 'shut', 'sent');
  // e.target.querySelector('[role=status]').textContent = 'Это прототип: заявка не отправлена.'
  back = setTimeout(() => {
    pk.classList.remove('has', 'shut', 'sent');
    pk.classList.add('back')
  }, 2000)
};
})();
