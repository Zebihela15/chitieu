// Lưu sẵn giao diện để mở được khi mất mạng. Không đụng tới request gửi lên Google Sheets.
const CACHE = 'chitieu-v5.0.1';
const CORE = ['./', './index.html', './app.css?v=5.0.1', './app.js?v=5.0.1', './boot.js?v=5.0.1', './config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
// Khi cập nhật: xoá bộ nhớ của bản cũ, giữ lại nhạc nền đã tải (chitieu-bgm)
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'chitieu-bgm').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  // Nhạc nền: app tự lưu vào bộ nhớ riêng 'chitieu-bgm', service worker không đụng vào
  if (url.pathname.includes('/music/')) return;
  const put = (key, r) => { if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; };
  if (url.pathname.endsWith('/config.js')) {
    // config.js do người cài tự sửa: lấy bản mới nhất, mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(req).then(r => put('./config.js', r)).catch(() => caches.match('./config.js')));
    return;
  }
  // Trang của app (./ hoặc index.html): mạng trước, mất mạng dùng bản đã lưu
  const scope = new URL(self.registration.scope).pathname;
  const isApp = url.pathname === scope || url.pathname === scope + 'index.html';
  if (isApp && (req.mode === 'navigate' || url.pathname.endsWith('.html'))) {
    e.respondWith(fetch(req).then(r => put('./index.html', r)).catch(() => caches.match('./index.html')));
    return;
  }
  // Trang khác (privacy, terms, xoá dữ liệu…): lưu theo đúng đường dẫn, không bao giờ đè lên app
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    const key = url.origin + url.pathname;
    e.respondWith(fetch(req).then(r => put(key, r)).catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || (font && r.type === 'opaque')) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  })));
});
