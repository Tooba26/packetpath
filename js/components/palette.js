// Command palette (Ctrl/Cmd + K): jump to any lesson, tool, term or page.
import { $, esc } from '../core/dom.js';
import { LESSONS } from '../data/curriculum.js';
import { GLOSSARY } from '../data/glossary.js';

const PAGES = [
  ['Home', '#/', 'page'], ['Learning path', '#/learn', 'page'], ['Practice arena', '#/practice', 'page'],
  ['Subnet calculator', '#/tools/subnet', 'tool'], ['Bit flipper (binary)', '#/tools/binary', 'tool'],
  ['Port lookup', '#/tools/ports', 'tool'], ['CLI cheat sheet', '#/tools/cli', 'tool'],
  ['Glossary', '#/glossary', 'page'], ['Books & resources', '#/books', 'page'], ['Hackathon (coming soon)', '#/hackathon', 'page'],
];

let index;
function buildIndex() {
  index ??= [
    ...PAGES.map(([t, h, k]) => ({ t, h, k })),
    ...LESSONS.map((l) => ({ t: l.title, h: `#/learn/${l.id}`, k: 'lesson', extra: l.blurb })),
    ...GLOSSARY.map(([t, d]) => ({ t, h: `#/glossary?q=${encodeURIComponent(t)}`, k: 'term', extra: d })),
  ];
  return index;
}

function search(q) {
  const items = buildIndex();
  if (!q) return items.slice(0, 10);
  const s = q.toLowerCase();
  return items
    .map((it) => {
      const t = it.t.toLowerCase();
      const score = t === s ? 100 : t.startsWith(s) ? 60 : t.includes(s) ? 40 : (it.extra || '').toLowerCase().includes(s) ? 10 : 0;
      return { it, score };
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((r) => r.it);
}

export function initPalette() {
  const root = $('#palette-root');
  let open = false;
  let sel = 0;
  let results = [];
  let lastFocus = null;

  function close() {
    open = false;
    root.innerHTML = '';
    lastFocus?.focus?.();
  }

  function draw() {
    const list = root.querySelector('.palette-list');
    list.innerHTML = results.length
      ? results.map((r, i) => `<li role="option" aria-selected="${i === sel}"><a href="${r.h}"><span>${esc(r.t)}</span><span class="muted">${r.k}</span></a></li>`).join('')
      : `<li class="palette-empty">No route to host. Try another word.</li>`;
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }

  function show() {
    if (open) return;
    open = true;
    lastFocus = document.activeElement;
    root.innerHTML = `
      <div class="palette-backdrop" data-close>
        <div class="palette" role="dialog" aria-modal="true" aria-label="Search">
          <div class="palette-input"><span class="mono">$</span><input type="text" placeholder="lookup lessons, tools, terms…" aria-label="Search" autocomplete="off" spellcheck="false"/><kbd>esc</kbd></div>
          <ul class="palette-list" role="listbox"></ul>
          <div class="palette-foot"><span><kbd>↑↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span></div>
        </div>
      </div>`;
    const input = root.querySelector('input');
    results = search('');
    sel = 0;
    draw();
    input.focus();
    input.addEventListener('input', () => { results = search(input.value.trim()); sel = 0; draw(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, results.length - 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
      else if (e.key === 'Enter' && results[sel]) { location.hash = results[sel].h; close(); }
    });
    root.querySelector('.palette-backdrop').addEventListener('click', (e) => {
      if (e.target.matches('[data-close]')) close();
      else if (e.target.closest('a')) close();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open ? close() : show(); }
    else if (e.key === '/' && !open && !e.target.matches('input, textarea, [contenteditable]')) { e.preventDefault(); show(); }
    else if (e.key === 'Escape' && open) close();
  });
  $('#searchBtn').addEventListener('click', show);
}
