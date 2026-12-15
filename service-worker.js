const cacheName = 'hello-pwa-v1';
const staticAssets = [
    'index.html',
    'gettingstarted.html',
    'practice.html',
    'tutorial.html',
    'tips.html',
    'style.css',
    'manifest.json',
    'app.js',
    'service-worker.js',
    'images/icon-192x192.png',
    'images/icon-512x512.png',
    'images/confusedperson.avif',
    'images/homeheader.png',
    'images/practice1-1.png',
    'images/practice1-2.png',
    'images/practice1-3.png',
    'images/practice1-4.png',
    'images/practice2.png',
    'images/tut1.png',
    'images/tut2.png',
    'images/tut.mp4',
    'images/ctrls.jpg',
    'images/resource2.png',
    'images/getstartedcreative.jpg',
    'images/happyperson.webp',
    'node_modules/bootstrap/dist/css/bootstrap.min.css',
    'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        (async () => {
            const cache = await caches.open(cacheName);
            await cache.addAll(staticAssets);
            self.skipWaiting();
        })()
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim());

    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
            cacheNames.map(name => {
                if (name !== cacheName) { // Delete caches that are not the current one
                    return caches.delete(name);
                }
            })
        );
    }))
})


self.addEventListener('fetch', event => {
    event.respondWith(cacheFirst(event.request));
});

async function cacheFirst(request) {
    const cachedResponse = await caches.match(request);
    return cachedResponse || fetch(request);
}
