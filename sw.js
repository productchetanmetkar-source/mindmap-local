// Keeps the app on the device, so it opens without internet. A new version replaces it.
const CACHE = 'mindmap-89794e33'
const FILES = ['./', './app.js?v=89794e33', './app.css?v=89794e33', './manifest.webmanifest', './icon.png']
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); self.skipWaiting() })
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('mindmap-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const page = e.request.mode === 'navigate'
  e.respondWith(caches.open(CACHE).then((c) => c.match(page ? './' : e.request)).then((hit) => hit || fetch(e.request)))
})
