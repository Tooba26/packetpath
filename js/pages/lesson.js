import { html, esc } from '../core/dom.js';
import { store } from '../core/store.js';
import { toast } from '../core/ui.js';
import { LESSONS, MODULES, LAYER_TAG, lessonById, loadLesson, loadDeep } from '../data/curriculum.js';

// Reader preference: 'quick' (deep dives collapsed) or 'detailed' (auto-expanded)
const DEPTH_KEY = 'pp-depth';
const getDepth = () => { try { return localStorage.getItem(DEPTH_KEY) || 'quick'; } catch { return 'quick'; } };
const setDepth = (v) => { try { localStorage.setItem(DEPTH_KEY, v); } catch {} };
const readMins = (html) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
import { renderDiagram } from '../data/diagrams.js';
import { mountQuiz } from '../components/quiz.js';

export default async function lesson(root, { id }) {
  const meta = lessonById(id);
  if (!meta) {
    const nf = await import('./notfound.js');
    return nf.default(root);
  }
  const [data, deep] = await Promise.all([loadLesson(id), loadDeep(id)]);
  let depth = getDepth();
  const mod = MODULES.find((m) => m.id === meta.module);
  const idx = LESSONS.indexOf(meta);
  const prev = LESSONS[idx - 1];
  const next = LESSONS[idx + 1];
  const [tagCls, tagLabel] = LAYER_TAG[meta.layer];
  document.getElementById('main').dataset.title = meta.title;

  // Steps = content cards + recap + quiz
  const steps = [
    ...data.cards.map((c, i) => ({ kind: 'card', label: c.title, ...c, more: deep[i] || null })),
    { kind: 'recap', label: 'Recap' },
    { kind: 'quiz', label: 'Quiz' },
  ];
  const saved = store.lesson(id).step || 0;
  let step = Math.min(saved, steps.length - 1);
  let quizCleanup = null;

  root.innerHTML = html`
    <div class="wrap lesson">
      <nav class="crumbs mono xs" aria-label="Breadcrumb"><a href="#/learn">learn</a> / <a href="#/learn#${mod.id}">hop ${mod.hop} · ${mod.title.toLowerCase()}</a></nav>
      <header class="lesson-head">
        <h1>${esc(meta.title)}</h1>
        <div class="row">
          ${tagCls ? `<span class="tag ${tagCls}">${tagLabel}</span>` : `<span class="tag">${tagLabel}</span>`}
          <span class="tag">⏱ ${meta.minutes} min</span>
          <span class="tag">${meta.level}</span>
          ${store.lesson(id).done ? `<span class="tag tag-ok">✓ completed</span>` : ''}
          ${deep.some(Boolean) ? `<div class="depth seg" role="group" aria-label="Reading depth">
            <span class="mono xs muted">depth</span>
            <button type="button" data-depth="quick" aria-pressed="${depth === 'quick'}" title="Short cards; deep dives collapsed">⚡ Quick</button>
            <button type="button" data-depth="detailed" aria-pressed="${depth === 'detailed'}" title="Open every deep dive automatically">📖 Detailed</button>
          </div>` : ''}
        </div>
      </header>

      <div class="lesson-grid">
        <aside class="outline" aria-label="Lesson steps">
          <p class="mono xs muted">bytes</p>
          <ol id="outline">${steps.map((s, i) => `<li><button type="button" data-go="${i}"><span class="o-n">${s.kind === 'quiz' ? '?' : s.kind === 'recap' ? '≡' : i + 1}</span><span>${esc(s.label)}</span></button></li>`)}</ol>
          <p class="xs muted hint">Tip: use <kbd>←</kbd> <kbd>→</kbd> to move</p>
        </aside>

        <section class="stage">
          <div class="seg-bar" id="segbar" aria-hidden="true">${steps.map(() => '<i></i>')}</div>
          <article class="tile stage-card" id="card" aria-live="polite"></article>
          <div class="stage-nav">
            <button class="btn btn-ghost btn-sm" type="button" id="prevBtn">← Back</button>
            <span class="mono xs muted" id="stepLbl"></span>
            <button class="btn btn-sm" type="button" id="nextBtn">Next <span class="arrow">→</span></button>
          </div>
        </section>
      </div>

      <nav class="lesson-pager">
        ${prev ? `<a class="tile tile-soft" href="#/learn/${prev.id}"><span class="mono xs muted">← previous</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
        ${next ? `<a class="tile tile-soft right" href="#/learn/${next.id}"><span class="mono xs muted">next →</span><b>${esc(next.title)}</b></a>` : '<span></span>'}
      </nav>
    </div>`;

  const card = root.querySelector('#card');
  const prevBtn = root.querySelector('#prevBtn');
  const nextBtn = root.querySelector('#nextBtn');
  const outline = root.querySelectorAll('#outline button');
  const segs = root.querySelectorAll('#segbar i');
  let dir = 1;

  function renderStep() {
    quizCleanup?.();
    quizCleanup = null;
    const s = steps[step];
    card.classList.remove('enter-l', 'enter-r');
    void card.offsetWidth;
    card.classList.add(dir > 0 ? 'enter-r' : 'enter-l');

    if (s.kind === 'card') {
      card.innerHTML = html`
        <p class="mono xs muted card-k">byte ${step + 1} / ${data.cards.length}</p>
        <h2>${esc(s.title)}</h2>
        <div class="prose">${s.body}</div>
        ${s.diagram ? renderDiagram(s.diagram, s.caption) : ''}
        ${s.more ? `<details class="deeper" ${depth === 'detailed' ? 'open' : ''}>
          <summary><span class="deeper-ico" aria-hidden="true">+</span><span><b>Go deeper</b><span class="muted small"> · details, examples & commands</span></span><span class="mono xs muted deeper-time">~${readMins(s.more)} min read</span></summary>
          <div class="prose deeper-body">${s.more}</div>
        </details>` : ''}`;
    } else if (s.kind === 'recap') {
      card.innerHTML = html`
        <p class="mono xs muted card-k">recap</p>
        <h2>Key takeaways</h2>
        <ul class="takeaways">${data.takeaways.map((t, i) => `<li style="--d:${i * 90}ms"><span class="check">✓</span>${esc(t)}</li>`)}</ul>
        <p class="muted small">Ready? ${data.quiz.length} questions. Answer with a mouse or keys <kbd>1</kbd>–<kbd>4</kbd>.</p>`;
    } else {
      card.innerHTML = '<div id="quizMount"></div>';
      quizCleanup = mountQuiz(card.querySelector('#quizMount'), data.quiz.map((q, i) => ({ ...q, qid: `${id}#${i}` })), {
        title: meta.title,
        onFinish(score, total, slot) {
          const xp = store.completeLesson(id, score, total);
          if (xp) toast(`+${xp} XP · lesson saved`);
          if (next) slot.innerHTML = `<a class="btn btn-signal btn-sm" href="#/learn/${next.id}">Next lesson <span class="arrow">→</span></a>`;
          else slot.innerHTML = `<a class="btn btn-signal btn-sm" href="#/practice">Path complete! Go to practice <span class="arrow">→</span></a>`;
          outline[steps.length - 1].classList.add('done');
        },
      });
    }

    prevBtn.disabled = step === 0;
    nextBtn.hidden = s.kind === 'quiz';
    nextBtn.innerHTML = steps[step + 1]?.kind === 'quiz' ? 'Start quiz <span class="arrow">→</span>' : 'Next <span class="arrow">→</span>';
    root.querySelector('#stepLbl').textContent = `${step + 1} / ${steps.length}`;
    outline.forEach((b, i) => { b.classList.toggle('cur', i === step); b.classList.toggle('seen', i < step); });
    segs.forEach((g, i) => g.classList.toggle('on', i <= step));
    store.saveStep(id, step);
  }

  function go(n) {
    if (n < 0 || n >= steps.length || n === step) return;
    dir = n > step ? 1 : -1;
    step = n;
    renderStep();
    const top = root.querySelector('.stage').getBoundingClientRect().top;
    if (top < 60) window.scrollBy({ top: top - 80, behavior: 'smooth' });
  }

  root.querySelectorAll('[data-depth]').forEach((b) => b.addEventListener('click', () => {
    depth = b.dataset.depth;
    setDepth(depth);
    root.querySelectorAll('[data-depth]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    card.querySelector('.deeper')?.toggleAttribute('open', depth === 'detailed');
    toast(depth === 'detailed' ? '📖 Detailed mode: deep dives open automatically' : '⚡ Quick mode: deep dives collapsed');
  }));

  prevBtn.addEventListener('click', () => go(step - 1));
  nextBtn.addEventListener('click', () => go(step + 1));
  root.querySelector('#outline').addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    if (b) go(+b.dataset.go);
  });

  const onKey = (e) => {
    if (e.target.matches('input, textarea') || document.querySelector('.palette')) return;
    if (e.key === 'ArrowRight' && steps[step].kind !== 'quiz') go(step + 1);
    if (e.key === 'ArrowLeft') go(step - 1);
  };
  document.addEventListener('keydown', onKey);

  // Swipe support on touch devices
  let x0 = null;
  card.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  card.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60 && !e.target.closest('.diagram, table, pre')) go(step + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  renderStep();
  return () => { document.removeEventListener('keydown', onKey); quizCleanup?.(); };
}
