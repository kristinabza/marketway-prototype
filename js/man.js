(() => {
  const box = document.getElementById('s');
  const man = document.createElement('div');
  man.id = 'man';
  man.setAttribute('aria-hidden', 'true');

  // 0: держит планшет, 1: палец снизу, 2: палец выше
  const f = ['832k6jem', 'z2ep7q2r', 'p6zc66vn'].map(n => {
    const im = new Image();
    im.alt = '';
    im.src = 'assets/img/' + n + '.png';
    man.append(im);
    return im;
  });
  box.prepend(man);

  let cur = 0;
  f[0].fetchPriority = 'high';
  f[0].classList.add('on'); // виден сразу, до первого свайпа
  const show = i => {
    if (i === cur) return;
    f[cur].classList.remove('on');
    f[cur = i].classList.add('on');
  };

  // слой повторяет background-size:cover, чтобы фигура не съезжала при любой ширине
  new ResizeObserver(() => {
    const W = box.clientWidth,
      H = box.clientHeight,
      k = Math.max(W / 1120, H / 895);
    Object.assign(man.style, {
      width: 1120 * k + 'px',
      height: 895 * k + 'px',
      left: (W - 1120 * k) / 2 + 'px',
      top: (H - 895 * k) / 2 + 'px'
    })
  }).observe(box);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  // один свайп: палец снизу → вверх → обратно к планшету; паузы разной длины
  const wait = ms => new Promise(r => setTimeout(r, ms)),
    rnd = (a, b) => a + Math.random() * (b - a);
  const swipe = async () => {
    show(1);
    await wait(rnd(100, 200));
    show(2);
    await wait(rnd(500, 500));
    show(0)
  };
  (async () => {
    await wait(2500);
    for (;;) {
      if (!document.hidden && f.every(im => im.complete && im.naturalWidth)) {
        await swipe();
        if (Math.random() < .35) {
          await wait(rnd(600, 900));
          await swipe()
        }
      }
      await wait(rnd(4000, 8000))
    }
  })()
})();
