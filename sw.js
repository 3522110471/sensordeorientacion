// Nombre del caché
const CACHE_NAME = "nivel-pwa-cache-v1";

// Archivos a cachear
const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./styles.css",
    "./app.js",
    "./manifest.json",
    "./icon.png",
    "./icon-512.png"
];

// Instalación del Service Worker
self.addEventListener("install", (event) => {
    console.log("SW instalado");
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

// Activación del Service Worker
self.addEventListener("activate", (event) => {
    console.log("SW activado");
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    );
});

// Interceptar peticiones y responder desde caché
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});