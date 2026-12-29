// Bump this version when changing the offline app shell. Never cache collection data.
const CACHE = 'tabletop-screen-shell-v40';
const FILES = [
  'js/reviews.js',
  'js/table-scenes.js',
  'lesson.html','js/classic-teach.js','js/teach.js','js/playbook.js','js/illustrate.js','js/lesson-index.js','js/lessons.js',
  'birmingham.html', 'css/birmingham.css', 'js/birmingham.js', 'js/birmingham-diagrams.js', 'js/birmingham-content.js',
  'assets/birmingham/board.webp', 'assets/birmingham/player-board.webp',
  'js/facet-filters.js', 'css/filters.css',
  'js/collection-domain.js', 'js/score.js', 'css/score.css',
  'css/cloud.css', 'js/cloud-domain.js', 'js/cloud-protocol.js', 'js/cloud-sync.js', 'js/cloud-ui.js',
  'css/mobile.css', 'js/mobile.js',
  'arnak.html', 'css/arnak.css', 'js/arnak.js', 'js/arnak-content.js',
  'assets/arnak/board.webp', 'assets/arnak/research.webp', 'assets/arnak/player-board.webp',
  'assets/arnak/funding.webp', 'assets/arnak/exploration.webp', 'assets/arnak/fear.webp',
  'assets/arnak/guardian.webp', 'assets/arnak/site.webp', 'assets/arnak/assistant.webp', 'assets/arnak/moon-staff.webp',
  'assets/arnak/coin.webp', 'assets/arnak/compass.webp', 'assets/arnak/tablet.webp', 'assets/arnak/arrowhead.webp',
  'assets/arnak/jewel.webp', 'assets/arnak/idols.webp', 'assets/arnak/item.webp', 'assets/arnak/artifact.webp', 'assets/arnak/archaeologists.webp',
  'index.html', 'tabletop.html', 'screen.html', 'css/styles.css', 'css/gallery.css', 'js/home.js', 'js/home-covers.js',
  'js/font-ready.js', 'js/dialog-position.js',
  'sessions.html', 'css/sessions.css', 'js/sessions.js', 'js/session-domain.js',
  'personality.html', 'css/personality.css', 'js/personality.js', 'js/personality-domain.js', 'data/personality-question-bank.json',
  'modern-art.html', 'css/modern-art.css', 'js/modern-art.js', 'js/modern-art-content.js', 'js/rule-theaters.js',
  'assets/modern-art/board.webp', 'assets/modern-art/screen.webp', 'assets/modern-art/hidden.webp',
  'assets/modern-art/open.webp', 'assets/modern-art/fixed.webp', 'assets/modern-art/double.webp',
  'assets/modern-art/once.webp', 'assets/modern-art/money.webp', 'assets/modern-art/values.webp', 'assets/modern-art/hammer.webp',
  'js/domain.js', 'js/screen-domain.js', 'js/storage.js', 'js/tabletop.js',
  'js/screen.js', 'js/card-size.js', 'js/pwa.js', 'manifest.webmanifest',
  'assets/brand-mark-ts.png', 'assets/favicon-ts.png', 'assets/FZZhuoYTJW_Te.TTF',
  'assets/apple-touch-icon-ts.png', 'assets/app-icon-ts-192.png',
  'assets/app-icon-ts-512.png', 'assets/app-icon-ts-maskable-512.png'
];
const urls = new Set(FILES.map(file => new URL(file, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    [...urls].map(url => new Request(url.endsWith('/birmingham.html') ? url + '?v=36' : url, {cache: 'reload'}))
  )).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('tabletop-screen-shell-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  if (url.href === self.registration.scope) url.pathname += 'index.html';
  if (!urls.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // The shell is versioned and installed atomically. Reuse fonts/scripts immediately;
    // a new service-worker version supplies the next complete shell.
    const cached=await cache.match(url.href, {ignoreSearch:true});
    if(cached)return cached;
    try {
      const response = await fetch(event.request, {cache: 'no-cache'});
      if (response.ok) {
        event.waitUntil(cache.put(url.href, response.clone()));
        return response;
      }
      return (await cache.match(url.href)) || response;
    } catch {
      return (await cache.match(url.href)) || Response.error();
    }
  })());
});
