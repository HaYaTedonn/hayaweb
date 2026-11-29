/* hayaweb service worker
 * Cache-first for static assets, network-first for navigation.
 * Bump CACHE_VERSION when deploying to invalidate old caches.
 */

const CACHE_VERSION = "hayaweb-v12-2026-11-29-hp";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

// 置き場所（/hp/ など）は登録したときの scope から決める。直下でも /hp/ でも同じファイルで動く。
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, "");

const STATIC_ASSETS = [BASE + "/", BASE + "/offline", BASE + "/manifest.webmanifest"];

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
  // このサイトの下（BASE/）だけを扱う。同じドメインの /taiko/・/dongaihiroba/ などには一切手を出さない。
  if (!url.pathname.startsWith(BASE + "/")) return;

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
    url.pathname.startsWith(BASE + "/_next/static/") ||
    url.pathname.startsWith(BASE + "/_next/image") ||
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
    return caches.match(BASE + "/offline");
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
