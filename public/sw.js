// Service worker tối giản để app cài được (PWA) và vẫn mở được khi mất mạng.
// - Trang (HTML) và dữ liệu /data/*.json: lấy mạng trước, mất mạng thì dùng bản đã lưu.
// - File build /_next/static/* (tên có hash, không đổi nội dung): lấy bản đã lưu trước.
// - /api/*, audio, ảnh, file khác nguồn: không can thiệp.
// Đổi VERSION khi cần bỏ toàn bộ bộ nhớ đệm cũ.
const VERSION = "v1";
const CACHE = `maomi-${VERSION}`;
const SCOPE = new URL(self.registration.scope).pathname; // "/" hoặc "/<basePath>/"

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("maomi-") && k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

async function networkFirst(request, fallbackUrl) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch (err) {
    const hit =
      (await cache.match(request, { ignoreSearch: request.mode === "navigate" })) ||
      (fallbackUrl && (await cache.match(fallbackUrl)));
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;
  if (!path.startsWith(SCOPE) || path.startsWith(`${SCOPE}api/`)) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, SCOPE));
  } else if (path.startsWith(`${SCOPE}_next/static/`)) {
    event.respondWith(cacheFirst(request));
  } else if (path.startsWith(`${SCOPE}data/`) && path.endsWith(".json")) {
    event.respondWith(networkFirst(request));
  }
});
