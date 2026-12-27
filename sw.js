const CACHE = 'blade-cache';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  const isPage = req.mode === 'navigate' || req.url.endsWith('.html') || req.url.endsWith('/');
  e.respondWith(isPage ? networkFirst(req) : staleWhileRevalidate(req));
});

// หน้าเว็บ: ดึงจากเน็ตก่อน (ได้โค้ดใหม่เสมอ) ถ้าออฟไลน์ค่อยใช้แคช
async function networkFirst(req) {
  const c = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    c.put(req, res.clone());
    return res;
  } catch {
    return (await c.match(req)) || Response.error();
  }
}

// รูปและไฟล์อื่น: ใช้จากแคชทันที แล้วไปอัปเดตเบื้องหลัง
async function staleWhileRevalidate(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  const net = fetch(req)
    .then(res => { if (res.ok) c.put(req, res.clone()); return res; })
    .catch(() => null);
  return hit || (await net) || Response.error();
}
