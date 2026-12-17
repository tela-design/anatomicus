// Scroll reveals, header states, menu, sticky bar. Every page works without this file.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const all = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const isApp = document.body.classList.contains('is-app');

/* Reveals: start states only exist under html.is-ready, so a failed script hides nothing. */
const reveals = all('[data-reveal]');
if (!reduced && !isApp && 'IntersectionObserver' in window) {
  root.classList.add('is-ready');
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -10% 0px' });
  reveals.forEach((el) => io.observe(el));
  addEventListener('scroll', () => {
    if (innerHeight + scrollY >= root.scrollHeight - 4) reveals.forEach((el) => el.classList.add('is-in'));
  }, { passive: true });
}

/* The slat wave runs only while it can be seen. */
all('[data-idle]').forEach((el) => {
  let visible = true;
  const sync = () => el.classList.toggle('is-paused', !visible || document.hidden);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(el);
  document.addEventListener('visibilitychange', sync);
});

/* Header: solid after 40 px, out of the way while reading down. */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header && !isApp) {
  let last = scrollY;
  let queued = false;
  const update = () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const busy = header.contains(document.activeElement) || !!header.querySelector('details[open]');
    if (!reduced && !busy && y > 480 && y > last + 8) header.classList.add('is-hidden');
    else if (y < last - 8 || y <= 480 || busy) header.classList.remove('is-hidden');
    last = y;
    queued = false;
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  update();
}

/* Mobile menu: a modal dialog (focus stays inside, Escape works), closed with the slats. */
const burger = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const menu = document.querySelector<HTMLDialogElement>('[data-curtain]');
if (burger && menu) {
  burger.hidden = false;
  const close = () => {
    if (!menu.open || menu.classList.contains('is-closing')) return;
    if (reduced) return menu.close();
    menu.classList.add('is-closing');
    setTimeout(() => { menu.close(); menu.classList.remove('is-closing'); }, 380);
  };
  burger.addEventListener('click', () => { menu.showModal(); burger.setAttribute('aria-expanded', 'true'); });
  menu.addEventListener('close', () => burger.setAttribute('aria-expanded', 'false'));
  menu.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  menu.querySelector('[data-menu-close]')?.addEventListener('click', close);
  all('a', menu).forEach((a) => a.addEventListener('click', () => menu.close()));
  addEventListener('resize', () => { if (innerWidth >= 1280 && menu.open) menu.close(); });
}

/* Booking bar: away while the hero button or the footer is on screen. */
const bar = document.querySelector<HTMLElement>('[data-sticky]');
if (bar && 'IntersectionObserver' in window) {
  const seen = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    bar.classList.toggle('is-away', seen.size > 0);
  });
  all('[data-hero-cta], [data-seam], body > footer').forEach((el) => io.observe(el));
}

/* On phones the hero photo sits below the text: open its curtain when it is reached. */
all('.hero-photo').forEach((el) => {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    el.classList.add('is-seen');
    io.disconnect();
  }, { threshold: 0.3 });
  io.observe(el);
});

/* Back to top: shown after the first screen. */
const toTop = document.querySelector<HTMLButtonElement>('[data-to-top]');
if (toTop) {
  const sync = () => toTop.classList.toggle('is-on', scrollY > innerHeight * 0.8);
  addEventListener('scroll', sync, { passive: true });
  sync();
  toTop.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
