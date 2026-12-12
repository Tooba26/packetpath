// Lesson tile used on Home and Learn pages.
import { esc } from '../core/dom.js';
import { store } from '../core/store.js';
import { LAYER_TAG } from '../data/curriculum.js';

export function lessonTile(l, i = 0) {
  const p = store.lesson(l.id);
  const [cls, label] = LAYER_TAG[l.layer] || ['', l.layer];
  const status = p.done ? `<span class="tag tag-ok">✓ ${p.best}/${p.total}</span>` : p.step ? `<span class="tag">in progress</span>` : '';
  return `
  <a class="tile lesson-tile reveal ${p.done ? 'is-done' : ''}" style="--d:${i * 60}ms" href="#/learn/${l.id}">
    <div class="lt-top">
      <span class="tag ${cls}">${label}</span>
      <span class="mono xs muted">${l.minutes} min</span>
    </div>
    <h3>${esc(l.title)}</h3>
    <p class="muted small">${esc(l.blurb)}</p>
    <div class="lt-foot">
      <span class="mono xs muted">${l.level}</span>
      ${status}
      <span class="lt-go" aria-hidden="true">→</span>
    </div>
  </a>`;
}
