// Марказҳои Хизматрасонӣ — service worker: страница всегда свежая из сети, при отсутствии сети — последняя сохранённая
const C = "mx-v28";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./img/sea-scene.svg", "./img/sea-soft.svg"]))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // запросы к базе и Битриксу не трогаем
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./"))));
});
