// Shell-level UI: toasts, theme toggle, mobile menu, scroll reveal.
import { $, $$ } from './dom.js';

export function toast(msg, ms = 2600) {
  const root = $('#toast-root');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }, ms);
}

export function initTheme() {
  const btn = $('#themeBtn');
  const meta = document.querySelector('meta[name="theme-color"]');
  const apply = (t) => {
    document.documentElement.dataset.theme = t;
    meta?.setAttribute('content', t === 'dark' ? '#121310' : '#f3efe6');
  };
  apply(document.documentElement.dataset.theme || 'light');
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    const swap = () => { apply(next); try { localStorage.setItem('pp-theme', next); } catch {} };
    // View Transitions API for a smooth cross-fade where supported
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(swap);
    } else swap();
  });
}

export function initMenu() {
  const btn = $('#menuBtn');
  const nav = $('#mainnav');
  const close = () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
  window.addEventListener('hashchange', close);
}

export function setActiveNav(path) {
  const section = path.replace(/^#?\//, '').split(/[/?]/)[0];
  $$('#mainnav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === section));
}

let io;
export function reveal(root = document) {
  const els = $$('.reveal:not(.in)', root);
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  io ??= new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
}

/** Animate a number from 0 to its data-count value. */
export function countUp(root = document) {
  $$('[data-count]', root).forEach((el) => {
    const end = +el.dataset.count;
    const t0 = performance.now();
    const dur = 900;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
