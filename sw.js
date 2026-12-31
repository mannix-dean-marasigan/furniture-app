const CACHE = 'furniture-cae0afb55a4e';
const FILES = ["./","assets/index-H4ur6lDs.js","assets/__vite-browser-external-xDsGdJep.js","assets/demo-C2QTDRAd.js","assets/demo-ready-C6FUo2tE.js","assets/web-0J3fxJSf.js","assets/web-CXzRqqhr.js","assets/atkinson-hyperlegible-next-extra-wght-normal-BoWPxUks.woff2","assets/atkinson-hyperlegible-next-latin-ext-wght-normal-4AgYgTaY.woff2","assets/atkinson-hyperlegible-next-latin-wght-normal-C_xdwKcO.woff2","assets/demo-files-AzBWb1wb.bin","assets/demo-ready-CeArxMJC.bin","assets/index-B32HTr70.css","assets/pglite-B_GYKitX.wasm","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('furniture-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope) || e.request.url.endsWith('.apk')) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then((kept) => kept || fetch(e.request)));
});
