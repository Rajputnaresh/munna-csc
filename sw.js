const CACHE_NAME = "munna-csc-v9";

const APP_SHELL = [
  "./",
  "./index.html",
  "./pay.html",
  "./poster.html",
  "./manifest.webmanifest",
  "./assets/qrcode.min.js",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/owner-munna.jpg",
  "./assets/hero-studio.jpg",
  "./assets/pillar-identity.jpg",
  "./assets/pillar-finance.jpg",
  "./assets/pillar-travel.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(APP_SHELL.map((asset) => cache.add(asset)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isHtml = request.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname === "/";

  if (isHtml) {
    // Stale-While-Revalidate: serve cached HTML instantaneously (<10ms, never hangs on slow/down origin)
    // while refreshing silently in background for the next visit.
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request, { ignoreSearch: true }).then((cached) => {
          const networkUpdate = fetch(request)
            .then((res) => {
              if (res && res.status === 200) {
                cache.put(request, res.clone());
              }
              return res;
            })
            .catch(() => null);

          if (cached) {
            event.waitUntil(networkUpdate);
            return cached;
          }
          return networkUpdate.then((res) => res || cache.match("./index.html", { ignoreSearch: true }));
        })
      )
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return res;
      });
    })
  );
});
