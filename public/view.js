// Design preview only: which visitor the pages pretend to be. Loaded in <head> to avoid a flash.
(() => {
  const root = document.documentElement;
  const start = { visitor: '/', customer: '/bookings', admin: '/admin' };
  const allowed = (root.dataset.need || 'visitor customer admin').split(' ');
  let view = 'visitor';
  try { view = localStorage.getItem('view') || view; } catch {}
  if (!allowed.includes(view)) view = allowed[0];
  const save = () => { try { localStorage.setItem('view', view); } catch {} };
  save();
  root.dataset.view = view;
  document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('[data-view-set]');
    const mark = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.viewSet === view)));
    mark();
    buttons.forEach((b) => b.addEventListener('click', () => {
      view = b.dataset.viewSet;
      save();
      if (!allowed.includes(view)) location.href = start[view];
      else { root.dataset.view = view; mark(); }
    }));
  });
})();
