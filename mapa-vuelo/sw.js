// Siempre la versión más nueva cuando hay internet; la guardada cuando no.
const PAGE = 'vuelo-page';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAGE).then(c => c.addAll([new Request('./', { cache: 'reload' }), new Request('./index.html', { cache: 'reload' })])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vuelo-page') && k !== PAGE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.hostname === 'tile.openstreetmap.org') {
    e.respondWith(caches.open('osm-tiles').then(c => c.match(e.request.url).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request.url, r.clone()); return r; }))));
    return;
  }
  if (url.origin === location.origin && e.request.method === 'GET') {
    const key = url.pathname.endsWith('/') ? './' : e.request;   // ignora ?v= y similares
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(PAGE).then(c => c.put(key, cp)); } return r; })
      .catch(() => caches.match(key).then(h => h || caches.match('./index.html'))));
  }
});
