// ===== [SECTION: PWA / service_worker v2] =====
const STATIC_CACHE = "vajra-static-v2";
const DATA_CACHE = "vajra-offline-data-v2";
const ASSET_CACHE = "vajra-assets-v2";

const CORE_ROUTES = [
  "/",
  "/home",
  "/study-corner/mastery",
  "/study-corner/flashcards",
  "/study-corner/notes",
  "/study-corner/mistake-log",
  "/study-corner/ncert",
  "/study-corner/bitsat-sprint",
];

const OFFLINE_API_PREFIXES = [
  "/api/pyq/questions",
  "/api/mastery",
  "/api/mistake-srs",
  "/api/adaptive-plan",
  "/api/exam-updates",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      Promise.all(CORE_ROUTES.map((url) => cache.add(url).catch(() => {})))
    )
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([STATIC_CACHE, DATA_CACHE, ASSET_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // 1. Stale-while-revalidate for offline-capable revision APIs
  if (OFFLINE_API_PREFIXES.some((p) => url.pathname.startsWith(p))) {
    event.respondWith(
      caches.open(DATA_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((res) => {
            if (res.ok) cache.put(request, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || networkPromise;
      })
    );
    return;
  }

  // 2. Cache-first for Next.js static bundles & study diagram images
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    (url.hostname.includes("supabase.co") && url.pathname.includes("/study-assets/"))
  ) {
    event.respondWith(
      caches.open(ASSET_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const res = await fetch(request);
          if (res.ok) cache.put(request, res.clone());
          return res;
        } catch {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // 3. Network-first with cached fallback for page navigations
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && url.origin === self.location.origin) {
            caches.open(STATIC_CACHE).then((c) => c.put(request, res.clone())).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(request).then((r) => r || caches.match("/study-corner/mastery") || caches.match("/home"))
        )
    );
  }
});
// ===== [END SECTION] =====
