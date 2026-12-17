// Design preview: makes dialogs, tabs and choices clickable. Nothing is sent or stored.
const toast = document.querySelector<HTMLElement>('[data-toast]');
let timer = 0;
function say(text = 'Entwurf: hier wird nichts gespeichert.') {
  if (!toast) return;
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(timer);
  timer = window.setTimeout(() => (toast.hidden = true), 2500);
}
const all = <T extends HTMLElement = HTMLElement>(q: string, root: ParentNode = document) => [...root.querySelectorAll<T>(q)];
const press = (b: Element, on: boolean) => b.setAttribute('aria-pressed', String(on));

/** data-fill="time:13:30|price:CHF 140" updates every [data-out]. */
function fill(spec: string) {
  for (const pair of spec.split('|')) {
    const i = pair.indexOf(':');
    const key = pair.slice(0, i);
    const value = pair.slice(i + 1);
    all(`[data-out="${key}"]`).forEach((o) => (o.textContent = value));
    if (document.querySelector('[data-booking]')) sessionStorage.setItem(`booking-${key}`, value);
    if (key === 'time') all<HTMLButtonElement>('[data-needs-time]').forEach((b) => { b.disabled = false; b.textContent = 'Weiter'; });
  }
}

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  all<HTMLDetailsElement>('[data-menu-pop]').forEach((d) => { if (!d.contains(target) || target.closest('.menu-item')) d.open = false; });
  const el = target.closest<HTMLElement>('[data-open], [data-tab], [data-choice], [data-demo], [data-close], [data-fill], [data-go], [data-toggle], [data-step], [data-reopen], [data-pick-date], [data-date]');
  if (!el) {
    if (target instanceof HTMLDialogElement) target.close(); // click on the backdrop
    return;
  }
  const d = el.dataset;
  if (d.open) {
    const dialog = document.getElementById(d.open) as HTMLDialogElement | null;
    // Values of the row that opened the dialog: data-ctx="who:…|price:…".
    const ctx = el.closest<HTMLElement>('[data-ctx]')?.dataset.ctx;
    for (const pair of ctx?.split('|') ?? []) {
      const [key, ...rest] = pair.split('=');
      all(`[data-ctx-out="${key}"]`, dialog!).forEach((o) => {
        if (o instanceof HTMLInputElement) o.value = rest.join('=');
        else o.textContent = rest.join('=');
      });
    }
    // Keep focus on something visible, so closing the dialog returns there.
    el.closest('details')?.querySelector<HTMLElement>('summary')?.focus();
    dialog?.showModal();
  }
  if ('close' in d) el.closest('dialog')?.close();
  if ('demo' in d) say(d.demo || undefined);
  if (d.fill) fill(d.fill);
  if (d.go) location.href = d.go;
  if ('reopen' in d) {
    document.getElementById('therapy-list')!.hidden = false;
    document.getElementById('therapy-chosen')!.hidden = true;
  }
  if (d.pickDate) {
    const tab = document.querySelector<HTMLElement>(`[data-date="${d.pickDate}"]`);
    if (tab) tab.click();
    else say('Entwurf: für diesen Tag sind keine Beispielzeiten hinterlegt.');
  }
  if (d.toggle) {
    const t = document.getElementById(d.toggle);
    if (t) t.hidden = !t.hidden;
  }
  if (d.tab) {
    const root = el.closest('[data-tabs]')!;
    const own = (q: string) => all(q, root).filter((x) => x.closest('[data-tabs]') === root);
    own('[data-tab][aria-pressed]').forEach((b) => press(b, b.dataset.tab === d.tab));
    own('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== d.tab));
  }
  if ('choice' in d) {
    const group = el.closest<HTMLElement>('[data-choices]');
    if (group && !('multi' in group.dataset)) all('[data-choice]', group).forEach((b) => press(b, b === el));
    else press(el, el.getAttribute('aria-pressed') !== 'true');
    if (d.filter !== undefined) {
      all('[data-tags]').forEach((r) => {
        const chosen = !!r.querySelector('[aria-pressed="true"]'); // the booked therapy stays visible
        r.hidden = !chosen && !!d.filter && !r.dataset.tags!.split(' ').includes(d.filter!);
      });
    }
    if (d.daytime !== undefined) all('[data-part]').forEach((g) => (g.hidden = !!d.daytime && g.dataset.part !== d.daytime));
    if (d.therapy) {
      document.getElementById('therapy-list')!.hidden = true;
      document.getElementById('therapy-chosen')!.hidden = false;
      const img = el.querySelector('img')!;
      const chosen = document.querySelector<HTMLImageElement>('#therapy-chosen img')!;
      chosen.src = img.src;
      chosen.srcset = img.srcset;
    }
    if (d.date) {
      all('[data-admin-day]').forEach((a) => (a.hidden = a.dataset.adminDay !== d.date));
    }
  }
  if (d.step) {
    const input = el.parentElement!.querySelector('input')!;
    input.value = String(Math.max(0, Number(input.value) + Number(d.step)));
    count();
  }
});

/** Cash count: rows carry the note value in data-value. */
function count() {
  let total = 0;
  all('[data-value]').forEach((row) => {
    const sum = Number(row.dataset.value) * Number(row.querySelector('input')!.value);
    total += sum;
    row.querySelector('[data-sum]')!.textContent = sum.toFixed(2);
  });
  const chf = (n: number) => `CHF ${n.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, "'")}`;
  all('[data-total]').forEach((o) => (o.textContent = chf(total)));
  all('[data-diff]').forEach((o) => (o.textContent = chf(total - Number(o.dataset.diff))));
}

document.addEventListener('input', (e) => {
  const input = e.target as HTMLInputElement;
  if (input.dataset.bind) all(`[data-out="${input.dataset.bind}"]`).forEach((o) => (o.textContent = input.value || '…'));
  if (input.closest('[data-value]')) count();
  if (input.dataset.hides) all(`[data-group="${input.dataset.hides}"]`).forEach((g) => (g.hidden = input.checked));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') all<HTMLDetailsElement>('[data-menu-pop][open]').forEach((d) => { d.open = false; d.querySelector('summary')?.focus(); });
});

document.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement;
  e.preventDefault();
  if (form.dataset.next) {
    if (form.dataset.say) sessionStorage.setItem('flash', form.dataset.say);
    location.href = form.dataset.next;
  }
  else say(form.dataset.say);
});

// Simple drawing for the body chart.
const canvas = document.querySelector<HTMLCanvasElement>('[data-draw]');
const ctx = canvas?.getContext('2d');
if (canvas && ctx) {
  let drawing = false;
  const at = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * canvas.width, ((e.clientY - r.top) / r.height) * canvas.height] as const;
  };
  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const pressed = (q: string) => document.querySelector<HTMLElement>(`${q}[aria-pressed="true"]`);
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue(`--color-${pressed('[data-color]')?.dataset.color ?? 'error'}`);
    ctx.lineWidth = Number(pressed('[data-width]')?.dataset.width ?? 6);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(...at(e));
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    ctx.lineTo(...at(e));
    ctx.stroke();
  });
  canvas.addEventListener('pointerup', () => (drawing = false));
  document.querySelector('[data-clear]')?.addEventListener('click', () => ctx.clearRect(0, 0, canvas.width, canvas.height));
}


// Column names for the stacked table layout on phones.
all<HTMLTableElement>('.table').forEach((table) => {
  const names = all('thead th', table).map((th) => th.textContent ?? '');
  all('tbody tr', table).forEach((tr) => all('td', tr).forEach((td, i) => (td.dataset.label = names[i])));
});

// The confirmation page shows what was chosen on the booking page.
if (document.querySelector('[data-confirm]')) {
  all('[data-out]').forEach((o) => {
    const value = sessionStorage.getItem(`booking-${o.dataset.out}`);
    if (value) o.textContent = value;
  });
}
// The booking page starts fresh, so old choices do not linger.
if (document.querySelector('[data-booking]')) {
  Object.keys(sessionStorage).filter((k) => k.startsWith('booking-')).forEach((k) => sessionStorage.removeItem(k));
  all('[data-choice][aria-pressed="true"][data-fill]').forEach((c) => fill(c.dataset.fill!));
}
// One-time message after a redirect.
const flash = sessionStorage.getItem('flash');
if (flash) {
  sessionStorage.removeItem('flash');
  say(flash);
}

const wanted = new URLSearchParams(location.search).get('therapyid');
if (wanted) document.querySelector<HTMLElement>(`[data-therapy="${Number(wanted)}"]`)?.click();
