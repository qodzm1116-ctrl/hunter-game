// 게임 파일을 저장해 두고, 인터넷이 없으면 저장한 것으로 열어요
const 이름 = "hunter-game-v1";
const 파일 = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(이름).then(c => c.addAll(파일))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== 이름).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const 같은곳 = new URL(e.request.url).origin === location.origin;
  if (!같은곳) return;
  // 새 버전이 있으면 먼저 받아 오고, 안 되면 저장한 것을 써요
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(이름).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
