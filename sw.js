/* sw.js — "service worker": chạy ngầm, lưu trang vào máy để mất mạng vẫn mở được.
   Tệp của trang: lấy bản mới trên mạng trước, mất mạng thì dùng bản đã lưu.
   Phông chữ và bộ chạy Python: dùng bản đã lưu trước cho nhanh. */
const KHO = 'hoc-lap-trinh-v37';
const TEP = ['./', 'index.html', 'css/giao-dien.css', 'js/chay-code.js', 'js/phim-video.js', 'js/phim.js', 'js/quan-ly.js', 'vat-ly.html', 'css/vat-ly.css', 'js/phim-vat-ly.js', 'js/vat-ly.js', 'kinh-te.html', 'css/kinh-te.css', 'js/kinh-te.js', 'dien-anh.html', 'thien-van.html', 'css/thien-van.css', 'js/thien-van.js', 'kien-truc.html', 'css/kien-truc.css', 'js/kien-truc.js', 'css/dien-anh.css', 'js/dien-anh.js', 'css/mon-hoc.css', 'js/mon-hoc.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(KHO).then((c) => c.addAll(TEP)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ds) => Promise.all(ds.filter((k) => k.startsWith('hoc-lap-trinh-') && k !== KHO).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('.mp4')) return;           // phim nặng và tải theo từng đoạn: để trình duyệt tự lo, không lưu
  const cungTrang = url.origin === location.origin;
  const luuLau = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname) ||
    (url.hostname === 'cdn.jsdelivr.net' && url.pathname.startsWith('/pyodide/'));
  if (cungTrang) {
    // Mạng trước: luôn thấy bản mới nhất khi có mạng
    e.respondWith(fetch(req, { cache: 'no-cache' }).then((res) => {   // hỏi lại máy chủ, không dùng bản cũ trình duyệt giữ 10 phút
      if (res.ok) { const ban = res.clone(); caches.open(KHO).then((c) => c.put(req, ban)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match(url.pathname.endsWith('vat-ly.html') ? 'vat-ly.html' : url.pathname.endsWith('kinh-te.html') ? 'kinh-te.html' : url.pathname.endsWith('dien-anh.html') ? 'dien-anh.html' : url.pathname.endsWith('thien-van.html') ? 'thien-van.html' : url.pathname.endsWith('kien-truc.html') ? 'kien-truc.html' : 'index.html'))));
  } else if (luuLau) {
    // Bản lưu trước: phông chữ và Python không đổi, khỏi tải lại
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') { const ban = res.clone(); caches.open(KHO).then((c) => c.put(req, ban)); }
      return res;
    })));
  }
});
