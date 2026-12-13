/* Austral 2.0 · para abrirla sin señal.
   Solo controla /austral/. No toca el resto de siemprelab.cl ni sus memorias. */
const PAGINA = 'austral-pagina', FOTOS = 'austral-fotos';
const BASE = ['./', 'index.html', 'austral.css?v=2', 'austral.js?v=2', 'datos.js?v=2', 'mapa.js?v=2', 'fotos.js?v=2', 'fotos/icono.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(PAGINA).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const letra = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (u.origin !== location.origin && !letra) return;
  /* Fotos y letras: primero lo guardado */
  if (letra || u.pathname.includes('/fotos/')) {
    e.respondWith(caches.open(FOTOS).then(async c => (await c.match(r)) || fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; })));
    return;
  }
  /* El resto: primero internet, y lo guardado si no hay señal */
  e.respondWith(fetch(r).then(x => { if (x.ok) { const y = x.clone(); caches.open(PAGINA).then(c => c.put(r, y)); } return x; })
    .catch(() => caches.open(PAGINA).then(async c => (await c.match(r)) || (r.mode === 'navigate' ? c.match('./') : Response.error()))));
});
