// Menyimpan halaman supaya bisa dibuka tanpa internet setelah kunjungan pertama.
// Saat online selalu mengambil versi terbaru.
const NAMA = "editor-panel-v1";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(NAMA).then(c => c.addAll(["./", "./index.html"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const salinan = r.clone(); caches.open(NAMA).then(c => c.put(e.request, salinan)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
