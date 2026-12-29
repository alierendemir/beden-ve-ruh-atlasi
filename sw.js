// Aynı adreste (alierendemir.github.io) başka uygulamalar da çalıştığı için yalnızca "atlas-" ile başlayan eski önbellekler silinir.
const CACHE = 'atlas-20261229';
const FILES = ["./", "index.html", "eserler.html", "kavramlar.html", "kuramcilar.html", "zaman.html", "harita.html", "hakkinda.html", "style.css", "site.js", "ara-veri.js", "aed-uygulamalar.js", "manifest.webmanifest", "img/atlas-plaka.png", "img/bolum-anlati.png", "img/bolum-beden.png", "img/bolum-esitsizlik.png", "img/bolum-kurum.png", "img/bolum-temeller.png", "img/bolum-terapi.png", "img/bolum-tip.png", "img/harita.png", "img/ikon-180.png", "img/ikon-192.png", "img/ikon-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('atlas-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(res => {
    if (res.ok) { const k = res.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); }
    return res;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html'))));
});
