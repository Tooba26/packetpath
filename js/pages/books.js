import { html, esc, on } from '../core/dom.js';
import { reveal } from '../core/ui.js';
import { BOOKS, LABS } from '../data/books.js';

const SPINES = ['var(--signal)', 'var(--cable-blue)', 'var(--cable-green)', 'var(--cable-violet)', 'var(--cable-yellow)', 'var(--cable-red)'];

export default async function books(root) {
  let level = 'All';
  root.innerHTML = html`
    <section class="wrap page-head">
      <div>
        <p class="eyebrow">reading list</p>
        <h1>The engineer's bookshelf.</h1>
        <p class="muted lead">Books that working network engineers actually recommend, from first steps to deep dives. <span class="tag tag-ok">free</span> means legally free to read online.</p>
      </div>
    </section>
    <div class="wrap">
      <div class="seg" role="group" aria-label="Filter by level" style="margin-bottom:var(--s-5)">
        ${['All', 'Beginner', 'Intermediate', 'Advanced', 'Free'].map((l) => `<button type="button" data-l="${l}" aria-pressed="${l === level}">${l}</button>`)}
      </div>
      <div class="shelf" id="shelf"></div>

      <h2 class="section-title" style="margin-top:var(--s-8)">Free labs & tools</h2>
      <p class="muted">Reading is half of it. Build things in these labs.</p>
      <div class="labs">
        ${LABS.map((l, i) => `<a class="tile tile-soft lab reveal" style="--d:${i * 60}ms" href="${l.url}" target="_blank" rel="noopener"><h3>${esc(l.name)} <span aria-hidden="true">↗</span></h3><p class="small muted">${esc(l.what)}</p></a>`)}
      </div>
    </div>`;

  const shelf = root.querySelector('#shelf');
  const draw = () => {
    const list = BOOKS.filter((b) => level === 'All' || b.level === level || (level === 'Free' && b.free));
    shelf.innerHTML = list.map((b, i) => `
      <a class="book reveal" style="--d:${i * 50}ms;--spine:${SPINES[BOOKS.indexOf(b) % SPINES.length]}" href="${b.url}" target="_blank" rel="noopener">
        <div class="book-cover">
          <span class="book-level mono">${b.level}</span>
          <h3>${esc(b.title)}</h3>
          <p class="book-auth">${esc(b.authors)}</p>
        </div>
        <div class="book-info">
          <p class="small">${esc(b.why)}</p>
          <div class="row">${b.free ? '<span class="tag tag-ok">free</span>' : ''}${b.tags.filter((t) => t !== 'free').map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </a>`).join('');
    reveal(shelf);
  };
  draw();
  reveal(root);
  return on(root, 'click', '[data-l]', (e, b) => {
    level = b.dataset.l;
    root.querySelectorAll('[data-l]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    draw();
  });
}
