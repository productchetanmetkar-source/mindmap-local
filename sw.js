// Keeps the app on the device, so it opens without internet. Fetches a newer version when there is one.
const CACHE = 'mindmap-e161e2af'
const FILES = ['./', './app.js', './app.css', './manifest.webmanifest', './icon.png']
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting() })
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('mindmap-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const page = e.request.mode === 'navigate'
  e.respondWith(caches.open(CACHE).then((c) => c.match(page ? './' : e.request)).then((hit) => hit || fetch(e.request)))
})
