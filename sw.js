// Service worker : l'app marche sans réseau (métro, chantier sans 4G).
// HTML : réseau d'abord (toujours la dernière version), cache si hors ligne.
// Polices et icônes : cache d'abord.
const C = 'cahier-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png']).catch(() => { }))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (/youtube|ytimg|googlevideo/.test(u.hostname)) return;
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (r.mode === 'navigate' || (u.origin === location.origin && /\.html?$|\/$/.test(u.pathname))) {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put('./index.html', cp)); return res; }).catch(() => caches.match('./index.html').then(x => x || caches.match('./'))));
    return;
  }
  if (fonts || u.origin === location.origin) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })));
  }
});
