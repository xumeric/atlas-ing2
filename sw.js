// Copie locale du site : permet de réviser sans réseau une fois les fichiers enregistrés.
const CACHE = 'atlas-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const own = url.origin === self.location.origin, font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!own && !font) return;
  const fresh = own && (req.mode === 'navigate' || /\.(js|css|html)$/.test(url.pathname) || url.pathname.endsWith('/'));
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), hit = await cache.match(req);
    const net = () => fetch(req).then((res) => { if (res.ok || res.type === 'opaque') cache.put(req, res.clone()); return res; });
    // Code et pages : le réseau d'abord (toujours la dernière version), la copie locale sans réseau. Images et polices : la copie d'abord.
    if (fresh) { try { return await net(); } catch (err) { if (hit) return hit; throw err; } }
    return hit || net();
  })());
});
