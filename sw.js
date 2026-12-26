// Guarda la app en el móvil para usarla sin cobertura. Sube el número al publicar cambios.
const CACHE = 'nexthole-5';
const FILES = ['./index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nexthole-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Las navegaciones salen de la caché: un enlace compartido no llega al servidor.
  if (e.request.mode === 'navigate') return e.respondWith(caches.match('./index.html').then(r => r || fetch(e.request)));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
