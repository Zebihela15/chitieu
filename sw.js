// Lưu sẵn giao diện để mở được khi mất mạng hoặc mạng yếu. Không đụng tới request gửi lên Google Sheets.
const VER = '7.1', CACHE = 'chitieu-v' + VER;
const CORE = ['./index.html', './app.css?v=' + VER, './app.js?v=' + VER, './boot.js?v=' + VER];
// Có thì lưu, thiếu file nào cũng không làm hỏng việc cập nhật
const EXTRA = ['./config.js', './vi.js?v=' + VER, './manifest.webmanifest', './fonts/nunito-latin.woff2', './fonts/nunito-viet.woff2', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
// GitHub Pages cho trình duyệt giữ file 10 phút: lúc cài phải lấy thẳng từ mạng, không thì cất nhầm trang của bản cũ
const now = u => new Request(u, { cache: 'reload' });
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(now)).then(() => Promise.all(EXTRA.map(u => c.add(now(u)).catch(() => {}))))).then(() => self.skipWaiting()));
});
// Khi cập nhật: xoá bộ nhớ của bản cũ, giữ lại nhạc nền đã tải (chitieu-bgm)
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'chitieu-bgm').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const save = (key, r) => { if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; };
// Trang của app: chỉ cất đúng trang của phiên bản này. Trang của bản mới hơn để service worker mới tự cất cùng app.js của nó.
const savePage = r => { if (r && r.ok) r.clone().text().then(t => { if (t.includes('app.js?v=' + VER + '"')) caches.open(CACHE).then(x => x.put('./index.html', new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))); }); return r; };
// Mạng trước để luôn có bản mới; mạng im quá lâu thì mở ngay bản đã lưu, khỏi bắt người dùng chờ
function fresh(e, key, ms, keep) {
  const old = () => caches.match(key);
  // máy chủ trục trặc (5xx) thì cũng dùng bản đã lưu
  const net = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => r.redirected ? Response.redirect(r.url) : r.ok ? keep(r) : old().then(h => h || r));
  const late = new Promise(r => setTimeout(r, ms)).then(old).then(h => h || net);
  e.waitUntil(net.catch(() => {}));
  e.respondWith(Promise.race([net, late]).catch(() => old().then(h => h || Response.error())));
}
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Nhạc nền: app tự lưu vào bộ nhớ riêng 'chitieu-bgm', service worker không đụng vào
  if (url.pathname.includes('/music/')) return;
  // config.js do người cài tự sửa
  if (url.pathname.endsWith('/config.js')) return fresh(e, './config.js', 1200, r => save('./config.js', r));
  const scope = new URL(self.registration.scope).pathname;
  const isApp = url.pathname === scope || url.pathname === scope + 'index.html';
  if (isApp && (req.mode === 'navigate' || url.pathname.endsWith('.html'))) return fresh(e, './index.html', 1800, savePage);
  // Trang khác (privacy, terms, xoá dữ liệu…): lưu theo đúng đường dẫn, không bao giờ đè lên app
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) { const key = url.origin + url.pathname; return fresh(e, key, 4000, r => save(key, r)); }
  // File có số phiên bản, font, icon: lấy bản đã lưu trước
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => save(req, r))));
});
