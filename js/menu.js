// Мобильное меню в шапке: бургер открывает выпадающий список ссылок
(() => {
  const nav = document.querySelector('nav'),
    burger = document.querySelector('.burger');
  if (!nav || !burger) return;
  const set = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
  };
  burger.onclick = () => set(!nav.classList.contains('open'));
  nav.querySelectorAll('.links a').forEach(a => a.onclick = () => set(false));
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) set(false)
  });
  document.addEventListener('keydown', e => {
    if (e.key == 'Escape' && nav.classList.contains('open')) {
      set(false);
      burger.focus()
    }
  });
  matchMedia('(max-width:900px)').addEventListener('change', e => e.matches || set(false))
})();
