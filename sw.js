// Lưu sẵn giao diện để mở được khi mất mạng. Không đụng tới request gửi lên Google Sheets.
const CACHE = 'chitieu-v3.3';
const CORE = ['./', './index.html', './app.css?v=3.3', './app.js?v=3.3', './boot.js?v=3.3', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  if (url.pathname.endsWith('/config.js')) {
    // config.js do người cài tự sửa: lấy bản mới nhất, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./config.js', c)); return r; }).catch(() => caches.match('./config.js')));
    return;
  }
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    // Mạng trước để luôn có bản mới; mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  })));
});
