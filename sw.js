// Minimal service worker: lets the page show notifications on phones
// (Android Chrome and iPhone Home Screen apps need one). It caches nothing.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    if (list.length) return list[0].focus();
    return self.clients.openWindow(self.registration.scope);
  }));
});
