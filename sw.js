"use strict";
const CACHE_NAME = "moodshirts-static-v42";
// No se precargan recursos para que un archivo antiguo o inexistente no bloquee la actualización.

self.addEventListener("install", function (event) {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key.indexOf("moodshirts-static-") === 0 && key !== CACHE_NAME; }).map(function (key) { return caches.delete(key); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  const url = new URL(event.request.url);
  const isNavigation = event.request.mode === "navigate" || event.request.destination === "document";
  // Always revalidate HTML pages so GitHub Pages updates are visible without manual cache clearing.
  if (isNavigation) {
    event.respondWith(fetch(new Request(event.request, { cache: "no-store" })).then(function (response) {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
      }
      return response;
    }).catch(function () {
      return caches.match(event.request).then(function (cached) {
        return cached || caches.match("./index.html");
      });
    }));
    return;
  }
  // Revalidar todos los recursos contra la red; la caché solo sirve como respaldo sin conexión.
  event.respondWith(fetch(new Request(event.request, { cache: "no-store" })).then(function (response) {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
    }
    return response;
  }).catch(function () {
    return caches.match(event.request).then(function (cached) {
      return cached || new Response("", { status: 503, statusText: "Sin conexión" });
    });
  }));
});
