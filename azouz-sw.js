const CACHE = "azouz-pos-v46";
const ASSETS = [
  "./",
  "./azouz-pos.html",
  "./images/azouz-logo.jpg",
  "./manifest.webmanifest",
  "./images/azouz-food/menu-falafel.jpg",
  "./images/azouz-food/menu-shawarma.jpg",
  "./images/azouz-food/menu-saj-shawarma.jpg",
  "./images/azouz-food/menu-saj-falafel.jpg",
  "./images/azouz-food/menu-chicken-burger.jpg",
  "./images/azouz-food/menu-beef-burger.jpg",
  "./images/azouz-food/menu-water.jpg",
  "./images/azouz-food/menu-laban.jpg",
  "./images/azouz-food/menu-pepsi-can.png",
  "./images/azouz-food/menu-pepsi-bottle.png",
  "./images/azouz-food/menu-meal.jpg",
  "./images/azouz-food/menu-chicken.jpg",
  "./images/azouz-food/menu-shawarma-kilo.jpg",
  "./images/azouz-food/menu-fries.jpg",
  "./images/azouz-food/menu-falafel-balls.jpg",
  "./images/azouz-food/menu-burger-tray.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))
  ));
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put("./azouz-pos.html", copy));
      }
      return response;
    }).catch(() => caches.match("./azouz-pos.html")));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
