/* VITA · mode hors ligne. Changer VERSION à chaque mise en ligne. */
const VERSION = 'vita-2027-03';
const FICHIERS = ['./', 'index.html', 'app.html', 'demo.html', 'manifest.webmanifest', 'css/base.css', 'css/telephone.css', 'css/pages.css',
  'js/carte-donnees.js', 'js/carte.js', 'js/monde.js', 'js/contenu.js', 'js/modules.js', 'js/telephone.js', 'js/demo.js', 'js/accueil.js',
  'fonts/bricolage.woff2', 'fonts/bricolage-ext.woff2', 'fonts/atkinson-400.woff2', 'fonts/atkinson-400-ext.woff2', 'fonts/atkinson-700.woff2', 'fonts/atkinson-700-ext.woff2',
  'icons/vita.svg', 'icons/vita-192.png', 'icons/vita-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('vita-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Réseau d'abord pour recevoir les mises à jour, copie locale dès que le réseau manque ou tarde.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION), copie = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!copie) return net;
    return Promise.race([net.catch(() => copie), new Promise(f => setTimeout(() => f(copie), 1500))]);
  })());
});
