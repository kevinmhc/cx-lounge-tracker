/* Network-first for HTML/JS/CSS so a deploy is not stuck behind a stale cache.
   Icons stay cache-first. skipWaiting + clients.claim; old caches are dropped. */
var CACHE = "cx-lounge-tracker-v11";
var ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./lounges.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-180.png",
  "./icon-512-maskable.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(ASSETS); }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isShellRequest(request) {
  if (request.mode === "navigate") return true;
  var dest = request.destination;
  if (dest === "document" || dest === "script" || dest === "style") return true;
  try {
    var url = new URL(request.url);
    if (url.origin !== self.location.origin) return false;
    return /\.(?:html|js|css)$/.test(url.pathname) || /\/$/.test(url.pathname);
  } catch (e) {
    return false;
  }
}

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var req = event.request;
  if (isShellRequest(req)) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok && res.type === "basic") {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (cached) {
          return cached || caches.match("./index.html");
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(function (cached) {
      var fetched = fetch(req).then(function (res) {
        if (res && res.ok && res.type === "basic") {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || fetched;
    })
  );
});
