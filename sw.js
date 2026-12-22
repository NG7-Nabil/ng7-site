var CACHE = "ng7-v36";
var SHELL = [
  "./",
  "./index.html",
  "./admin.html",
  "./styles.css",
  "./admin.css",
  "./data.js",
  "./qr.js",
  "./app.js",
  "./admin.js",
  "./manifest.webmanifest",
  "./assets/favicon.png", "./assets/ng7-letters.webp",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/og.png",
  "./assets/water-drop.mp3",
  "./assets/fonts/font-0.woff2",
  "./assets/fonts/font-1.woff2",
  "./assets/fonts/font-2.woff2",
  "./assets/fonts/font-3.woff2",
  "./assets/fonts/font-4.woff2",
  "./assets/fonts/font-5.woff2",
  "./assets/fonts/font-6.woff2",
  "./assets/fonts/font-7.woff2",
  "./assets/fonts/font-8.woff2"
];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); })); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var isCode = req.mode === "navigate" || /\.(?:html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/");
  if (isCode) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          var page = url.pathname.indexOf("admin") !== -1 ? "./admin.html" : "./index.html";
          return caches.match(page, { ignoreSearch: true });
        });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
