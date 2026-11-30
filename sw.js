/* 共テ地理 過去問道場 ― オフライン用 Service Worker
 * ・オンライン時は常に最新を取りに行き、取れたものを端末に保存する
 * ・オフライン時（または通信が遅いとき）は保存済みのものを使う
 * ・問題パックを追加・修正しても、このファイルは基本そのままでOK
 *   （キャッシュを完全に作り直したいときだけ VERSION の数字を上げる）
 */
var VERSION = "v1";
var CACHE = "kyoute-chiri-" + VERSION;
var CORE = ["./", "index.html", "manifest.json", "questions/index.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE && k.indexOf("kyoute-chiri-") === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// ページから「この一覧を全部保存して」と頼まれたとき（初回に問題パックを保存する）
self.addEventListener("message", function (e) {
  if (!e.data || e.data.type !== "cacheAll") return;
  var urls = e.data.urls || [];
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(urls.map(function (u) {
      return c.match(u).then(function (hit) { if (!hit) return c.add(u).catch(function () {}); });
    }));
  }).then(function () {
    return self.clients.matchAll().then(function (cs) { cs.forEach(function (cl) { cl.postMessage({ type: "cached" }); }); });
  }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;          // Googleフォーム等はそのまま通す
  e.respondWith(networkFirst(req));
});
function networkFirst(req) {
  return new Promise(function (resolve) {
    var done = false;
    function fromCache() {
      return caches.open(CACHE).then(function (c) { return c.match(req, { ignoreSearch: true }); }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("index.html");
        return undefined;
      });
    }
    var timer = setTimeout(function () {                // 通信が遅いときは保存済みを先に使う
      fromCache().then(function (hit) { if (hit && !done) { done = true; resolve(hit); } });
    }, 4000);
    fetch(req, { cache: "no-cache" }).then(function (res) {
      clearTimeout(timer);
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      if (!done) { done = true; resolve(res); }
    }).catch(function () {
      clearTimeout(timer);
      fromCache().then(function (hit) { if (!done) { done = true; resolve(hit || Response.error()); } });
    });
  });
}
