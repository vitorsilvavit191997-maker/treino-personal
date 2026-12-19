// Treino com a Personal — funciona sem internet
const VERSAO = 'personal-v1';
const ARQUIVOS = ['./', './index.html', './style.css', './style2.css', './config.js', './p1.js', './p2.js', './p3.js', './p4.js', './p5.js', './p6.js', './p7.js', './p8.js', './p9.js', './p10.js', './p11.js', './p12.js', './p13.js', './p14.js', './p15.js', './p16.js', './p17.js', './p18.js', './p19.js', './p20.js', './p21.js', './p22.js', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => Promise.allSettled(ARQUIVOS.map(a => c.add(new Request(a, {cache: 'reload'}))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // sempre tenta a versão nova primeiro; sem internet usa a guardada
  e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSAO).then(x => x.put(req.mode === 'navigate' ? './index.html' : req, c)); } return r; })
    .catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req, {ignoreSearch: true})));
});
