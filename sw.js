const CACHE = "raspa-cache-v1";

const archivos = [
"index.html",
"main.js",
"carga.js",
"inicio.js",
"juego.js",
"https://cdn.jsdelivr.net/npm/phaser@3/dist/phaser.js"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache => { 
            return cache.addAll(archivos);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});