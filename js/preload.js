// Прелоудер: ждёт шрифты и все картинки страницы, потом открывает её и запускает анимации
(() => {
  const pre = document.getElementById('pre'),
    root = document.documentElement;
  if (!pre) {
    root.classList.remove('loading');
    return;
  }
  const pct = document.getElementById('prePct'),
    reduce = matchMedia('(prefers-reduced-motion:reduce)').matches,
    wait = ms => new Promise(r => setTimeout(r, ms)),
    t0 = performance.now(),
    MIN = reduce ? 0 : 600,
    MAX = 8000;
  // картинки из разметки и скриптов: фото этапов грузятся только при переключении, поэтому греем их заранее
  const urls = new Set([...document.images].map(i => i.currentSrc || i.src).filter(Boolean));
  if (typeof STEP_PHOTOS !== 'undefined') STEP_PHOTOS.forEach(u => urls.add(new URL(u, location.href).href));
  const total = urls.size + 2; // картинки + шрифты + window load
  let done = 0,
    over = false;
  const tick = () => {
    if (over) return;
    const p = Math.min(1, ++done / total);
    pre.style.setProperty('--l', p);
    if (pct) pct.textContent = Math.round(p * 100) + '%';
  };
  const img = u => new Promise(r => {
    const i = new Image();
    i.onload = i.onerror = r;
    i.src = u;
  });
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve(),
    load = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => addEventListener('load', r, {
      once: true
    }));
  const jobs = [...urls].map(u => img(u).then(tick));
  jobs.push(fonts.then(tick), load.then(tick));
  Promise.race([
      Promise.all(jobs),
      wait(MAX) // не ждём бесконечно, если картинка или шрифт не грузится
    ])
    .then(() => wait(Math.max(0, MIN - (performance.now() - t0))))
    .finally(() => {
      over = true;
      pre.style.setProperty('--l', 1);
      if (pct) pct.textContent = '100%';
      root.classList.remove('loading');
      pre.setAttribute('aria-hidden', 'true');
      pre.classList.add('done');
      dispatchEvent(new Event('app:ready'));
      setTimeout(() => pre.remove(), 600);
    });
})();