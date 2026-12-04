const prefix = `seasonal-workshop:${self.registration.scope}:`;
const cacheName = prefix + 'v1';
const assets = new Set([
    './', './index.html', './style.css', './workshop.js', './carver.js', './pumpkin.png',
    './snowflake-patterns.js', './snowflake-dropdowns.js', './snowflake-editor.js',
    './manifest.webmanifest', './icon-48.png', './icon-192.png', './icon-512.png'
].map(asset => new URL(asset, self.registration.scope).href));

self.addEventListener('install', event => {
    event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...assets])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.keys().then(keys => Promise.all(
        keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key))
    )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    url.search = '';
    if (!assets.has(url.href)) return;
    event.respondWith(caches.open(cacheName).then(cache => cache.match(url.href))
        .then(response => response ?? fetch(event.request)));
});
