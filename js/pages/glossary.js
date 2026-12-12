import { html, esc } from '../core/dom.js';
import { GLOSSARY } from '../data/glossary.js';
import { lessonById } from '../data/curriculum.js';

export default async function glossary(root, { query }) {
  const letters = [...new Set(GLOSSARY.map(([t]) => t[0].toUpperCase()))].sort();
  root.innerHTML = html`
    <section class="wrap page-head">
      <div>
        <p class="eyebrow">glossary</p>
        <h1>Jargon, decoded.</h1>
        <p class="muted lead">${GLOSSARY.length} terms in plain English. Each one links back to the lesson that explains it.</p>
      </div>
    </section>
    <div class="wrap">
      <div class="glossary-tools">
        <input class="input big-input" id="gq" placeholder="Filter terms…" autocomplete="off" value="${esc(query.get('q') || '')}" aria-label="Filter glossary"/>
        <nav class="az mono" aria-label="Jump to letter">${letters.map((l) => `<a href="#g-${l}" data-letter="${l}">${l}</a>`)}</nav>
      </div>
      <div class="gl-grid" id="gl"></div>
    </div>`;

  const q = root.querySelector('#gq');
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const items = GLOSSARY.filter(([t, d]) => !s || t.toLowerCase().includes(s) || d.toLowerCase().includes(s));
    let lastL = '';
    root.querySelector('#gl').innerHTML = items.map(([t, d, lid], i) => {
      const L = t[0].toUpperCase();
      const anchor = L !== lastL ? `id="g-${L}"` : '';
      lastL = L;
      const lesson = lid && lessonById(lid);
      return `<article class="tile tile-soft term" ${anchor} style="animation-delay:${Math.min(i, 20) * 25}ms">
        <h3><span class="term-l mono">${L}</span>${esc(t)}</h3>
        <p class="small">${esc(d)}</p>
        ${lesson ? `<a class="mono xs" href="#/learn/${lesson.id}">→ ${esc(lesson.title)}</a>` : ''}
      </article>`;
    }).join('') || '<p class="muted">No terms match. Try the search (Ctrl K).</p>';
  };
  q.addEventListener('input', draw);
  root.querySelector('.az').addEventListener('click', (e) => {
    const a = e.target.closest('[data-letter]');
    if (!a) return;
    e.preventDefault(); // don't change the route hash
    q.value = '';
    draw();
    document.getElementById(`g-${a.dataset.letter}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  draw();
}
