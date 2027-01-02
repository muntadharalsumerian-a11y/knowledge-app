const APP = 'app-v3';
const FILES = ['./', 'index.html', 'data.js', 'birth-chart.js', 'birth-chart.html', 'manifest.json', 'config.js', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e =>
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES))));
// الإنترنت أولاً حتى توصل التحديثات، والنسخة المحفوظة إذا انقطع
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.status === 200) {
      const copy = r.clone();
      caches.open(APP).then(c => c.put(e.request, copy));
    }
    return r;
  }).catch(() => caches.match(e.request)));
});
