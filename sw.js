// Service Worker : เก็บไฟล์แอปไว้ในเครื่อง ทำให้ติดตั้งเป็นแอปบนหน้าจอโฮมได้
const CACHE = "mask-detector-v1";
const FILES = ["./", "./index.html", "./style.css", "./app.js", "./model.js", "./manifest.json", "./icon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener("fetch", e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
