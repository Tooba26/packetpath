// Reusable MCQ engine — used by lessons and the Practice arena.
// questions: [{ q, options[], answer, explain, qid?, source? }]
import { esc, html } from '../core/dom.js';
import { store } from '../core/store.js';

const KEYS = ['A', 'B', 'C', 'D', 'E'];

export function mountQuiz(root, questions, { onFinish, title = 'Quick check', shuffleOptions = true } = {}) {
  // Shuffle options per question while tracking the right answer
  const qs = questions.map((q) => {
    const order = q.options.map((_, i) => i);
    if (shuffleOptions) order.sort(() => Math.random() - 0.5);
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });

  let i = 0;
  let score = 0;
  const results = [];
  let answered = false;

  function dots() {
    return qs.map((_, k) => `<i class="${k === i && !results[k] ? 'cur' : results[k] || ''}"></i>`).join('');
  }

  function renderQ() {
    answered = false;
    const q = qs[i];
    root.innerHTML = html`
      <div class="quiz">
        <div class="q-head">
          <span class="eyebrow" style="margin:0">${esc(title)} · ${i + 1}/${qs.length}</span>
          <div class="q-dots" aria-hidden="true">${dots()}</div>
        </div>
        ${q.source ? `<p class="xs mono muted" style="margin:0">from: ${esc(q.source)}</p>` : ''}
        <p class="q-text" id="qtext">${esc(q.q)}</p>
        <div class="q-opts" role="group" aria-labelledby="qtext">
          ${q.options.map((o, k) => `<button class="q-opt" type="button" data-k="${k}"><span class="key">${KEYS[k]}</span><span>${esc(o)}</span></button>`)}
        </div>
        <div class="q-feedback" aria-live="polite"></div>
      </div>`;
    root.querySelector('.q-opt')?.focus({ preventScroll: true });
  }

  function choose(k) {
    if (answered) return;
    answered = true;
    const q = qs[i];
    const ok = k === q.answer;
    if (ok) score++;
    results[i] = ok ? 'ok' : 'bad';
    if (q.qid) store.markAnswer(q.qid, ok);

    root.querySelectorAll('.q-opt').forEach((b, idx) => {
      b.disabled = true;
      if (idx === q.answer) b.classList.add('correct');
      else if (idx === k) b.classList.add('wrong');
    });
    root.querySelector('.q-dots').innerHTML = dots();
    const last = i === qs.length - 1;
    root.querySelector('.q-feedback').innerHTML = html`
      <div class="q-explain">
        <b style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? '✓ Correct' : '✗ Not quite'}</b>
        <p style="margin:.25rem 0 0">${esc(q.explain || '')}</p>
      </div>
      <div class="row" style="margin-top:var(--s-4);justify-content:flex-end">
        <button class="btn btn-sm" type="button" data-next>${last ? 'See results' : 'Next question'} <span class="arrow">→</span></button>
      </div>`;
    root.querySelector('[data-next]').focus({ preventScroll: true });
  }

  function renderResult() {
    const pct = Math.round((score / qs.length) * 100);
    const verdict = pct === 100 ? 'Perfect route. Zero packet loss!' : pct >= 75 ? 'Strong signal. Nicely done.' : pct >= 50 ? 'Some packet loss. Review and retry.' : 'Link down. Revisit the cards and try again.';
    root.innerHTML = html`
      <div class="q-result">
        <p class="eyebrow">result</p>
        <div class="q-score">${score}<span class="muted">/${qs.length}</span></div>
        <p class="muted" style="margin-top:var(--s-3)">${verdict}</p>
        <div class="q-dots" style="justify-content:center;margin:var(--s-4) 0">${qs.map((_, k) => `<i class="${results[k]}"></i>`)}</div>
        <div class="row" style="justify-content:center">
          <button class="btn btn-ghost btn-sm" type="button" data-retry>Retry ↻</button>
          <span data-slot></span>
        </div>
      </div>`;
    onFinish?.(score, qs.length, root.querySelector('[data-slot]'));
  }

  function onClick(e) {
    const opt = e.target.closest('.q-opt');
    if (opt) return choose(+opt.dataset.k);
    if (e.target.closest('[data-next]')) {
      if (i < qs.length - 1) { i++; renderQ(); } else renderResult();
      return;
    }
    if (e.target.closest('[data-retry]')) { i = 0; score = 0; results.length = 0; renderQ(); }
  }

  function onKey(e) {
    if (!root.isConnected || e.target.matches('input, textarea')) return;
    const n = '1234'.indexOf(e.key);
    const a = 'abcd'.indexOf(e.key.toLowerCase());
    const k = n >= 0 ? n : a;
    if (!answered && k >= 0 && k < (qs[i]?.options.length || 0) && root.querySelector('.q-opt')) { e.preventDefault(); choose(k); }
  }

  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  renderQ();
  return () => document.removeEventListener('keydown', onKey);
}
