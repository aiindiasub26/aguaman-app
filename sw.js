/* Retired: the Engineering Suite moved to https://es.aguamaneq.com/.
   This worker replaces the old one, wipes its offline copy, unregisters itself
   and sends any open window to the new address. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://es.aguamaneq.com/');
  })());
});
