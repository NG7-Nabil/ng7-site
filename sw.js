/* NG7 service worker — full offline app shell.
   First online load precaches EVERYTHING the interface needs (main site,
   admin, all CSS/JS, fonts, icons, wordmark), so the installed app works
   completely offline as the main interface. Cache-first for assets;
   navigations fall back to the cached page when offline.
   Bump CACHE on every release: the new worker precaches fresh files,
   activates, deletes old caches, and the page shows an update toast. */
var CACHE = "ng7-v11";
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
  "./assets/favicon.svg", "./assets/favicon.png", "./assets/ng7-logo.png", "./assets/ng7-logo-alpha.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/ng7-wordmark-640.webp",
  "./assets/ng7-wordmark-1280.webp",
  "./assets/og.png",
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
/* Excluded on purpose: README.md (documentation, not needed by the UI)
   and sw.js itself (the browser always fetches the worker script fresh). */

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(SHELL); })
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
  if (url.origin !== self.location.origin) return; // external links: network only

  if (req.mode === "navigate") {
    // Page navigation: fresh copy when online, cached page when offline.
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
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

  // Assets: cache-first (instant + offline), refresh cache in background.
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
