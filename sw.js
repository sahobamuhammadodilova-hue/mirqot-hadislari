/* index.html o'zgarsa, VERSION ni ham o'zgartiring: shunda telefonlar yangilanadi.
   Sharh to'plamlarini (sharh-*.json) index.html o'zi alohida keshga yuklaydi. */
const VERSION = "55032695ba";
const CACHE = "mirqot-app-" + VERSION;
const FILES = ["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","amiri-arabic-400.woff2","amiri-latin-ext-400.woff2","amiri-latin-400.woff2","figtree-latin-ext-400.woff2","figtree-latin-400.woff2"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("mirqot-app-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
