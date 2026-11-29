/* hayaweb service worker
 * Cache-first for static assets, network-first for navigation.
 * Bump CACHE_VERSION when deploying to invalidate old caches.
 */

const CACHE_VERSION = "hayaweb-v11-2026-11-29-root";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const STATIC_ASSETS = ["/", "/offline", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  // Activate immediately, do not wait for tabs to close
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .catch(() => undefined),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => !k.startsWith(CACHE_VERSION))
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // 同じドメインに同居している別サイトには一切手を出さない（キャッシュもしない）。
  //   /taiko/        太鼓LIVE（自前の Service Worker を持っている）
  //   /dongaihiroba/ ドンガイひろば（画像を同じ名前のまま差しかえるので、キャッシュすると古い絵が出る）
  if (/^\/(taiko|dongaihiroba)(\/|$)/.test(url.pathname)) return;

  // HTML/navigation requests: ALWAYS network-first; never serve stale HTML.
  if (
    request.mode === "navigate" ||
    request.destination === "document" ||
    request.headers.get("accept")?.includes("text/html")
  ) {
    event.respondWith(networkFirstNoStore(request));
    return;
  }

  // Hashed Next.js assets: cache-first (immutable hash filenames)
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/_next/image") ||
    /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname)
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Everything else: network-first
  event.respondWith(networkFirstNoStore(request));
});

async function networkFirstNoStore(request) {
  try {
    const response = await fetch(request, { cache: "no-store" });
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    return caches.match("/offline");
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return cached ?? Response.error();
  }
}
