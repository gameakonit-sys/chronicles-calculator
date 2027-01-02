/* Each release is cached as a complete set. Never intercept requests outside this app. */
const CACHE = "chronicles-companion-pwa-__REVISION__";
const FILES = __PRECACHE__;
const scope = new URL(self.registration.scope);
const allowed = new Set(FILES.map(path => new URL(path, scope).href));
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(path => new Request(new URL(path, scope), {cache:"reload"})))));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("chronicles-companion-pwa-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("message", event => {
  if (event.data === "activate-version") self.skipWaiting();
});
self.addEventListener("fetch", event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const root = new URL("./",scope).href, index = new URL("index.html",scope).href;
  if (request.mode === "navigate" && (url.pathname === new URL(root).pathname || url.pathname === new URL(index).pathname)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(index)).then(response => response || fetch(request)));
    return;
  }
  if (!allowed.has(url.href)) return;
  if (url.pathname === new URL("news.json",scope).pathname) {
    event.respondWith(caches.open(CACHE).then(async cache => {
      try {
        const response = await fetch(request,{cache:"no-store"});
        if (response.ok) {await cache.put(request,response.clone());return response;}
      } catch (_) {}
      return (await cache.match(request)) || new Response("Offline",{status:503});
    }));
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(response => response || fetch(request)));
});
