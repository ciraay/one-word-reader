// Keeps the whole reader on the device, so that it opens without internet. A new version is fetched in the background and used the next time.
const CACHE = 'reader-29-Dec-2026-10-18';
self.addEventListener('install', e => e.waitUntil((async () => {
  await (await caches.open(CACHE)).addAll(['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'].map(f => new Request(f, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('reader-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin)
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
