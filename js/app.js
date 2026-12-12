// =============================================================
//  PacketPath: app entry. Wires the shell + lazy routes.
//  Each page is its own module in ./pages, loaded on demand.
// =============================================================
import { createRouter } from './core/router.js';
import { initTheme, initMenu, setActiveNav, reveal } from './core/ui.js';
import { initPalette } from './components/palette.js';

const routes = [
  { path: '/', load: () => import('./pages/home.js'), title: 'Learn networking, one packet at a time' },
  { path: '/learn', load: () => import('./pages/learn.js'), title: 'Learning path' },
  { path: '/learn/:id', load: () => import('./pages/lesson.js'), title: 'Lesson' },
  { path: '/practice', load: () => import('./pages/practice.js'), title: 'Practice arena' },
  { path: '/tools', load: () => import('./pages/tools.js'), title: 'Tools' },
  { path: '/tools/:tool', load: () => import('./pages/tools.js'), title: 'Tools' },
  { path: '/glossary', load: () => import('./pages/glossary.js'), title: 'Glossary' },
  { path: '/books', load: () => import('./pages/books.js'), title: 'Books & resources' },
  { path: '/hackathon', load: () => import('./pages/hackathon.js'), title: 'Hackathon (coming soon)' },
  { path: '*', load: () => import('./pages/notfound.js'), title: '404' },
];

const outlet = document.getElementById('main');
const bar = document.getElementById('routeProgress');

const router = createRouter({
  routes,
  outlet,
  onBefore() {
    bar.className = 'route-progress';
    void bar.offsetWidth; // restart transition
    bar.classList.add('go');
  },
  onAfter(route) {
    bar.classList.add('done');
    // Pages may set outlet.dataset.title for a specific <title>
    document.title = `${outlet.dataset.title || route.title} · PacketPath`;
    delete outlet.dataset.title;
    setActiveNav(location.hash);
    // Pages may set outlet.dataset.keepScroll to avoid jumping (e.g. switching tool tabs)
    if (!outlet.dataset.keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
    delete outlet.dataset.keepScroll;
    reveal(outlet);
  },
});

initTheme();
initMenu();
initPalette();
router.start();

// Diagram "replay" buttons (delegated, works for every page)
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.diagram .replay');
  if (!btn) return;
  const svg = btn.parentElement.querySelector('svg');
  svg.replaceWith(svg.cloneNode(true));
});

// Offline support: register the service worker in production only
if ('serviceWorker' in navigator && !['localhost', '127.0.0.1'].includes(location.hostname)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
