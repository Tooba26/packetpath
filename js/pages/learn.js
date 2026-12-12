import { html, on } from '../core/dom.js';
import { store } from '../core/store.js';
import { reveal } from '../core/ui.js';
import { MODULES, LESSONS, lessonsIn } from '../data/curriculum.js';
import { lessonTile } from '../components/lessonTile.js';

export default async function learn(root) {
  const done = LESSONS.filter((l) => store.lesson(l.id).done).length;
  const pct = Math.round((done / LESSONS.length) * 100);
  let filter = 'all';

  root.innerHTML = html`
    <section class="wrap page-head">
      <div>
        <p class="eyebrow">learning path</p>
        <h1>The route</h1>
        <p class="muted lead">${LESSONS.length} micro-lessons across ${MODULES.length} hops. Each lesson takes about 5 minutes and ends with a quick quiz.</p>
      </div>
      <div class="head-stat">
        <div class="ring" style="--p:${pct}" data-label="${pct}%"></div>
        <div><p class="mono xs muted" style="margin:0">completed</p><p style="margin:0"><b>${done}</b> / ${LESSONS.length} lessons</p></div>
      </div>
    </section>
    <div class="wrap filters">
      <div class="seg" role="group" aria-label="Filter lessons">
        ${[['all', 'All'], ['Beginner', 'Beginner'], ['Intermediate', 'Intermediate'], ['todo', 'Not done yet']].map(([v, t]) => `<button type="button" data-f="${v}" aria-pressed="${v === filter}">${t}</button>`)}
      </div>
    </div>
    <div class="wrap route" id="route"></div>`;

  const routeEl = root.querySelector('#route');
  function draw() {
    const match = (l) => filter === 'all' || l.level === filter || (filter === 'todo' && !store.lesson(l.id).done);
    routeEl.innerHTML = MODULES.map((m) => {
      const ls = lessonsIn(m.id).filter(match);
      if (!ls.length) return '';
      const all = lessonsIn(m.id);
      const d = all.filter((l) => store.lesson(l.id).done).length;
      return `
      <section class="hop" id="${m.id}">
        <div class="hop-marker"><span class="hop-n">${m.hop}</span></div>
        <div class="hop-body">
          <header class="hop-head">
            <div><p class="mono xs muted" style="margin:0">hop ${m.hop} · ${d}/${all.length} done</p><h2>${m.title}</h2><p class="muted small" style="margin:0">${m.blurb}</p></div>
          </header>
          <div class="grid-tiles">${ls.map((l, i) => lessonTile(l, i)).join('')}</div>
        </div>
      </section>`;
    }).join('') || '<p class="muted">Nothing left here. You\'ve completed every lesson! 🎉</p>';
    reveal(routeEl);
  }
  draw();

  const off = on(root, 'click', '[data-f]', (e, b) => {
    filter = b.dataset.f;
    root.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    draw();
  });

  // Support #/learn#module deep links
  const anchor = location.hash.split('#')[2];
  if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  return off;
}
