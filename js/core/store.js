// Progress store — persisted in localStorage, tiny pub/sub.
const KEY = 'pp-progress-v1';
const listeners = new Set();

const today = () => new Date().toISOString().slice(0, 10);

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch { return {}; }
}

let state = Object.assign(
  { lessons: {}, xp: 0, streak: { last: null, count: 0 }, missed: {}, last: null },
  load()
);

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
  listeners.forEach((fn) => fn(state));
}

function touchStreak() {
  const t = today();
  if (state.streak.last === t) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  state.streak = { last: t, count: state.streak.last === y ? state.streak.count + 1 : 1 };
}

export const store = {
  get: () => state,
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },

  lesson(id) { return state.lessons[id] || { done: false, best: 0, total: 0, step: 0 }; },

  saveStep(id, step) {
    const l = this.lesson(id);
    state.lessons[id] = { ...l, step };
    state.last = id;
    save();
  },

  /** Record a quiz result. Returns XP gained. */
  completeLesson(id, score, total) {
    const l = this.lesson(id);
    const first = !l.done;
    const gained = (first ? 50 : 0) + Math.max(0, score - (l.best || 0)) * 10;
    state.lessons[id] = { ...l, done: true, best: Math.max(l.best || 0, score), total };
    state.xp += gained;
    state.last = id;
    touchStreak();
    save();
    return gained;
  },

  /** Track wrong answers for the "weak spots" review. qid = lessonId#index */
  markAnswer(qid, correct) {
    if (correct) delete state.missed[qid];
    else state.missed[qid] = (state.missed[qid] || 0) + 1;
    save();
  },

  addXp(n) { state.xp += n; touchStreak(); save(); },

  reset() {
    state = { lessons: {}, xp: 0, streak: { last: null, count: 0 }, missed: {}, last: null };
    save();
  },
};
