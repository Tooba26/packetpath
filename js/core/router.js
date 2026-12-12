// Hash router with lazy-loaded page modules.
// Hash routing works on any static host (GitHub Pages, Netlify, S3…) with zero config.
//
// A route maps a pattern to a loader. Page modules export:
//   default async function (root: HTMLElement, params: object) => cleanup?

export function createRouter({ routes, outlet, onBefore, onAfter }) {
  const compiled = routes.map((r) => {
    const keys = [];
    if (r.path === '*') return { ...r, re: /^(?!)/, keys }; // fallback, never matches directly
    const re = new RegExp(
      '^' + r.path.replace(/\/:([\w]+)/g, (_, k) => { keys.push(k); return '/([^/]+)'; }) + '/?$'
    );
    return { ...r, re, keys };
  });

  let cleanup = null;
  let token = 0;

  async function resolve() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const [path] = raw.split(/[?#]/); // allow #/learn#anchor and #/x?query
    const match = compiled.find((r) => r.re.test(path)) || compiled.find((r) => r.path === '*');
    const values = path.match(match.re)?.slice(1) || [];
    const params = Object.fromEntries(match.keys.map((k, i) => [k, decodeURIComponent(values[i])]));
    params.query = new URLSearchParams(raw.split('?')[1] || '');

    const my = ++token;
    onBefore?.(match, params);
    try {
      const mod = await match.load();
      if (my !== token) return; // a newer navigation won
      if (typeof cleanup === 'function') cleanup();
      outlet.innerHTML = '';
      const page = document.createElement('div');
      page.className = 'page';
      outlet.appendChild(page);
      cleanup = await mod.default(page, params);
      onAfter?.(match, params);
    } catch (err) {
      console.error(err);
      outlet.innerHTML = `<div class="page wrap"><h1>Packet dropped.</h1><p class="muted">This page failed to load. Check your connection and try again.</p><a class="btn" href="#/">Go home</a></div>`;
      onAfter?.(match, params);
    }
  }

  window.addEventListener('hashchange', resolve);
  return { start: resolve, go: (h) => (location.hash = h) };
}
