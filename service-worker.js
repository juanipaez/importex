
const CACHE_NAME = "importex-v1";

const ARCHIVOS = [
    "./",
    "./index.html",
    "./css/styles.css",
    "./js/productos.js",
    "./manifest.json"
];

self.addEventListener("install", evento => {
    evento.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ARCHIVOS))
    );
});

self.addEventListener("fetch", evento => {
    evento.respondWith(
        caches.match(evento.request)
            .then(respuesta => {
                return respuesta || fetch(evento.request);
            })
    );
});