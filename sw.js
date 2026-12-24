// busca sempre a versão nova; usa a cópia guardada só quando não há internet
const CACHE = 'radar-pipoca-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', ev => {
  const url = new URL(ev.request.url);
  if (ev.request.method !== 'GET' || url.origin !== location.origin) return;
  ev.respondWith(fetch(ev.request).then(res => {
    if (res.ok) { const copy = res.clone(); ev.waitUntil(caches.open(CACHE).then(c => c.put(ev.request, copy))); }
    return res;
  }).catch(() => caches.match(ev.request)));
});
