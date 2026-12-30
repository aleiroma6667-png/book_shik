const CACHE = 'kitap-v2';
const PAGES = ['/', '/about', '/offline', '/books'];

async function save(cache, url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(url);
  const html = await res.clone().text();
  await cache.put(url, res);
  const assets = html.match(/\/_next\/static\/[^"'\\\s)]+\.(css|js)/g) ?? [];
  await cache.addAll([...new Set(assets)]);
}

self.addEventListener('install', (e) => e.waitUntil(
  caches.open(CACHE).then((c) => Promise.all(PAGES.map((p) => save(c, p)))).then(() => self.skipWaiting())));

self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  const put = async (res) => { if (res.ok) await (await caches.open(CACHE)).put(request, res.clone()); return res; };

  if (request.mode === 'navigate') // беттер: алдымен желі, болмаса кэш
    e.respondWith(fetch(request).then(put).catch(async () =>
      (await caches.match(request)) ?? caches.match('/offline')));
  else if (url.pathname.startsWith('/_next/static/') || url.pathname.endsWith('.png')) // файлдар: алдымен кэш
    e.respondWith(caches.match(request).then((hit) => hit ?? fetch(request).then(put)));
});
