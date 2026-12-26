// Phase 22-C rollback for /math-planet/ only. Leave saved progress untouched.
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    if (new URL(self.registration.scope).pathname !== '/math-planet/') return
    const keys = await caches.keys()
    await Promise.all(keys
      .filter((key) => key.startsWith('keisan-no-hoshi-math-planet'))
      .map((key) => caches.delete(key)))
    await self.registration.unregister()
  })())
})
