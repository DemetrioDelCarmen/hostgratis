const PAGE = 'vuelo-page-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAGE).then(c => c.addAll(['./', './index.html'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.hostname === 'tile.openstreetmap.org') {
    e.respondWith(caches.open('osm-tiles').then(c => c.match(e.request.url).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request.url, r.clone()); return r; }))));
    return;
  }
  if (url.origin === location.origin && e.request.method === 'GET') {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(PAGE).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(h => h || caches.match('./index.html'))));
  }
});
