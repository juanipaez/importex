
const CACHE_NAME = "importex";

const ARCHIVOS = [
    "./",
    "./index.html",
    "./css/styles.css",
    "./js/catalogo.js",
    "./js/navbar.js",
    "./js/productos.js",
    "./js/carrito.js",
    "./pages/categoria.html",
    "./manifest.json",
    "./assets/img/icon-192.png",
    "./assets/img/icon-512.png"
];

self.addEventListener("install", evento => {
    evento.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ARCHIVOS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", evento => {
    evento.waitUntil(
        caches.keys()
            .then(nombres => Promise.all(
                nombres
                    .filter(nombre => nombre !== CACHE_NAME)
                    .map(nombre => caches.delete(nombre))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", evento => {
    if (evento.request.method !== "GET") return;

    const url = new URL(evento.request.url);

    if (url.origin !== self.location.origin) return;

    evento.respondWith(
        fetch(evento.request)
            .then(respuesta => {
                if (respuesta.ok) {
                    const copia = respuesta.clone();

                    caches.open(CACHE_NAME)
                        .then(cache => cache.put(evento.request, copia));
                }

                return respuesta;
            })
            .catch(() => caches.match(evento.request))
    );
});