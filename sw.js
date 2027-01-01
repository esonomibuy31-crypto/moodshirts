"use strict";
const CACHE_NAME = "moodshirts-static-v33";
const FILES = [
  "./", "./index.html", "./faq.html", "./tienda.html", "./producto.html", "./sobre-mi.html", "./blog.html", "./contacto.html",
  "./aviso-legal.html", "./politica-cookies.html", "./politica-privacidad.html", "./envios-devoluciones.html", "./terminos-condiciones.html",
  "./styles.css", "./styles.css?v=product-view-1", "./styles.css?v=faq-1", "./app.js", "./app.js?v=product-view-1", "./app.js?v=product-view-1", "./app.js?v=blog-clean-1", "./app.js?v=supabase-reviews-1", "./reviews.js?v=supabase-1", "./supabase-config.js?v=supabase-1", "./app.js?v=contact-15", "./manifest.webmanifest", "./assets/icons/favicon.svg", "./assets/icons/icon-192.png", "./assets/icons/icon-512.png",
  "./assets/images/logo-moodshirts.png", "./assets/images/campaign/hero.png", "./assets/images/campaign/hero-branded.png", "./assets/images/campaign/about.png", "./assets/images/campaign/signup-popup.png",
  "./assets/images/products/back-black.svg", "./assets/images/products/back-white.svg", "./assets/images/products/practicas.png", "./assets/images/products/rubia.png", "./assets/images/products/jaume.png",
  "./assets/images/products/mujer-divorciada.png", "./assets/images/products/divorciado-lunes.png", "./assets/images/products/suegra.png",
  "./assets/images/products/gta-novia.png", "./assets/images/products/quiero-tu-insta.png"
];
self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key.indexOf("moodshirts-static-") === 0 && key !== CACHE_NAME; }).map(function (key) { return caches.delete(key); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(function (cached) {
    if (cached) return cached;
    return fetch(event.request).then(function (response) {
      if (response && response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
      }
      return response;
    }).catch(function () {
      if (event.request.mode === "navigate") return caches.match("./index.html");
      return new Response("", { status: 503, statusText: "Sin conexión" });
    });
  }));
});

