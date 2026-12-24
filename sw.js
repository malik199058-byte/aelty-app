const CACHE = 'mr-v1';
const FILES = ['/aelty-app/','/aelty-app/index.html','/aelty-app/style.css','/aelty-app/app.js','/aelty-app/calls.js','/aelty-app/protect.js','/aelty-app/manifest.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
