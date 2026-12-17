// Runs in <head> so the first paint is already the start frame of the hero.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion');
// Coming from another page with a transition: the therapy photo morphs in, so no curtain over it.
addEventListener('pagereveal', (e) => { if (e.viewTransition) document.documentElement.classList.add('arrived'); });
