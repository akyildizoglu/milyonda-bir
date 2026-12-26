// Çevrimdışı oynama: önce ağ, ağ yoksa ya da ağır kaldıysa saklanan kopya.
// Dosya eklenince DOSYALAR'a da yazılır (tests/kayit.test.js denetler).
const DEPO = 'milyonda-bir-1';
const DOSYALAR = ['./', 'index.html', 'manifest.json', 'css/style.css', 'vendor/three.min.js',
  'fonts/rammetto-one-latin-ext-400-normal.woff2', 'fonts/rammetto-one-latin-400-normal.woff2', 'fonts/grandstander-latin-ext-wght-normal.woff2', 'fonts/grandstander-latin-wght-normal.woff2',
  'simge/simge-180.png', 'simge/simge-192.png', 'simge/simge-512.png',
  ...['util', 'turkce', 'veri', 'haritalar', 'parkur', 'sim', 'kayit', 'meslekler', 'meslekler2', 'meslekler3', 'olaylar', 'olaylar2', 'hikaye', 'portre', 'cizim', 'model3b', 'dunya3b', 'cevre3b', 'sahne3b', 'ses', 'spiker', 'girdi', 'ikili', 'paylas', 'menu', 'oyun'].map((a) => `js/${a}.js`)];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(DEPO).then((d) => d.addAll(DOSYALAR)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((L) => Promise.all(L.filter((k) => k.startsWith('milyonda-bir-') && k !== DEPO).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const d = await caches.open(DEPO), eski = await d.match(e.request, { ignoreSearch: true });
    const ag = fetch(e.request).then((y) => { if (y.ok) d.put(e.request, y.clone()); return y; });
    if (!eski) return ag;
    ag.catch(() => {}); // kopya döndükten sonra gelen hata önemsiz
    return Promise.race([ag.catch(() => eski), new Promise((ok) => setTimeout(() => ok(eski), 2500))]);
  })());
});
