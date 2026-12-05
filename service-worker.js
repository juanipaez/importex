
const CACHE_NAME = "importex";

const ARCHIVOS = [
    "./",
    "./index.html",
    "./css/styles.css",
    "./js/productos.js",
    "./manifest.json",
    "./assets/img/icon-192.png",
    "./assets/img/icon-512.png"
];

self.addEventListener("install", evento => {
    evento.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ARCHIVOS))
    );
});

self.addEventListener("activate", evento => {
    evento.waitUntil(
        caches.keys().then(nombres => {
            return Promise.all(
                nombres
                    .filter(nombre => nombre !== CACHE_NAME)
                    .map(nombre => caches.delete(nombre))
            );
        })
    );
});

self.addEventListener("fetch", evento => {
    if (evento.request.method !== "GET") return;

    evento.respondWith(
        caches.match(evento.request)
            .then(respuesta => {
                return respuesta || fetch(evento.request);
            })
    );
});