// Offline cache. Change VERSION after uploading new files.
const VERSION = 'madrasah-app-v5';
const FONTS = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;700&family=Noto+Serif+Bengali:wght@700&family=Noto+Sans+Bengali:wght@400;700&display=swap';
const LOCAL = ['./', 'index.html', 'bridge.js', 'manifest.json', 'cloud.js', 'custom.js', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
const REMOTE = [
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'
];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSION);
  await c.addAll([...LOCAL, ...REMOTE]);
  try {
    const res = await fetch(FONTS), css = await res.clone().text();
    await c.put(FONTS, res);
    await c.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]));
  } catch (err) {}
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys())
    if (k.startsWith('madrasah-app-') && k !== VERSION) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const own = url.origin === location.origin;
  if (!own && !/(^|\.)(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(url.hostname)) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION), hit = await c.match(req, { ignoreVary: true });
    if (!own && hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      if (hit) return hit;
      if (req.mode === 'navigate') return c.match('index.html');
      throw err;
    }
  })());
});
