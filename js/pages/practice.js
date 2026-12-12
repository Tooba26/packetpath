import { html, esc, shuffle, on } from '../core/dom.js';
import { store } from '../core/store.js';
import { toast } from '../core/ui.js';
import { LESSONS, MODULES } from '../data/curriculum.js';
import { mountQuiz } from '../components/quiz.js';

async function loadBank() {
  const mods = await Promise.all(LESSONS.map((l) => import(`../data/lessons/${l.id}.js`)));
  return mods.flatMap((m, li) =>
    m.default.quiz.map((q, i) => ({ ...q, qid: `${LESSONS[li].id}#${i}`, source: LESSONS[li].title, module: LESSONS[li].module }))
  );
}

export default async function practice(root) {
  root.innerHTML = `<div class="wrap"><p class="muted mono">loading question bank…</p></div>`;
  const bank = await loadBank();
  let cleanup = null;
  let timer = null;

  const missedCount = () => bank.filter((q) => store.get().missed[q.qid]).length;

  root.innerHTML = html`
    <section class="wrap page-head">
      <div>
        <p class="eyebrow">practice arena</p>
        <h1>Prove it.</h1>
        <p class="muted lead">${bank.length} questions from every lesson. Pick a mode. Wrong answers are saved to <b>Weak spots</b> until you get them right.</p>
      </div>
      <div class="head-stat"><div><p class="mono xs muted" style="margin:0">total XP</p><p class="big-num" style="margin:0">⚡ ${store.get().xp}</p></div></div>
    </section>

    <div class="wrap modes" id="modes">
      <button class="tile mode reveal" type="button" data-mode="rapid">
        <span class="mode-ico">⚡</span><h3>Rapid 10</h3><p class="muted small">10 random questions from everything.</p>
      </button>
      <div class="tile mode reveal" style="--d:80ms">
        <span class="mode-ico">◎</span><h3>By hop</h3><p class="muted small">Focus on one module.</p>
        <div class="row"><select class="input" id="modSel" aria-label="Choose module">${MODULES.map((m) => `<option value="${m.id}">${m.hop}. ${esc(m.title)}</option>`)}</select>
        <button class="btn btn-sm" type="button" data-mode="module">Go</button></div>
      </div>
      <button class="tile mode reveal" style="--d:160ms" type="button" data-mode="weak">
        <span class="mode-ico">✗</span><h3>Weak spots <span class="tag" id="weakN">${missedCount()}</span></h3><p class="muted small">Only the questions you've missed before.</p>
      </button>
      <button class="tile mode reveal" style="--d:240ms" type="button" data-mode="exam">
        <span class="mode-ico">⏱</span><h3>Exam mode</h3><p class="muted small">30 questions · 20-minute timer. No hints until the end.</p>
      </button>
    </div>

    <section class="wrap">
      <div class="tile practice-stage" id="stage" hidden>
        <div class="row" style="justify-content:space-between;margin-bottom:var(--s-3)">
          <span class="mono xs muted" id="modeLbl"></span>
          <span class="mono timer" id="timer" hidden></span>
          <button class="btn btn-ghost btn-sm" type="button" id="quit">✕ Quit</button>
        </div>
        <div id="qmount"></div>
      </div>
    </section>`;

  const stage = root.querySelector('#stage');
  const mount = root.querySelector('#qmount');
  const timerEl = root.querySelector('#timer');

  function stop() {
    cleanup?.(); cleanup = null;
    clearInterval(timer); timer = null;
    timerEl.hidden = true;
  }

  function start(mode) {
    let qs;
    if (mode === 'rapid') qs = shuffle(bank).slice(0, 10);
    else if (mode === 'module') qs = shuffle(bank.filter((q) => q.module === root.querySelector('#modSel').value));
    else if (mode === 'weak') qs = shuffle(bank.filter((q) => store.get().missed[q.qid]));
    else qs = shuffle(bank).slice(0, 30);

    if (!qs.length) { toast('No weak spots yet. Nice! Try Rapid 10.'); return; }
    stop();
    stage.hidden = false;
    root.querySelector('#modeLbl').textContent = { rapid: 'mode: rapid 10', module: 'mode: by hop', weak: 'mode: weak spots', exam: 'mode: exam' }[mode];

    cleanup = mountQuiz(mount, qs, {
      title: mode === 'exam' ? 'Exam' : 'Practice',
      onFinish(score, total) {
        clearInterval(timer);
        const xp = score * 5;
        store.addXp(xp);
        toast(`+${xp} XP`);
        root.querySelector('#weakN').textContent = missedCount();
      },
    });

    if (mode === 'exam') {
      let left = 20 * 60;
      timerEl.hidden = false;
      const tick = () => {
        const m = String(Math.floor(left / 60)).padStart(2, '0');
        const s = String(left % 60).padStart(2, '0');
        timerEl.textContent = `⏱ ${m}:${s}`;
        timerEl.classList.toggle('low', left < 60);
        if (left-- <= 0) {
          clearInterval(timer);
          toast('Time\'s up! Finish your current question.');
        }
      };
      tick();
      timer = setInterval(tick, 1000);
    }
    stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const off = on(root, 'click', '[data-mode]', (e, b) => start(b.dataset.mode));
  root.querySelector('#quit').addEventListener('click', () => { stop(); stage.hidden = true; root.querySelector('#weakN').textContent = missedCount(); });

  return () => { stop(); off(); };
}
