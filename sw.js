// Kill-switch service worker: clears legacy Bella caches ONLY, unregisters itself, zero fetch handler.
const PREFIX = 'bella-';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith(PREFIX)).map((k) => caches.delete(k)));
      await self.registration.unregister();
      await self.clients.claim();
    })(),
  );
});
