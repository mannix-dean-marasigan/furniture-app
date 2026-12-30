const CACHE = 'furniture-0247d25ea655';
const FILES = ["./","assets/index-DgIrNz1q.js","assets/__vite-browser-external-Bd7iqwFA.js","assets/demo-B1ssXZrm.js","assets/demo-ready-DVH7V_cC.js","assets/web--xT13Pi5.js","assets/web-dY1Idu80.js","assets/atkinson-hyperlegible-next-extra-wght-normal-BoWPxUks.woff2","assets/atkinson-hyperlegible-next-latin-ext-wght-normal-4AgYgTaY.woff2","assets/atkinson-hyperlegible-next-latin-wght-normal-C_xdwKcO.woff2","assets/demo-files-AzBWb1wb.bin","assets/demo-ready-B8UPCw9E.bin","assets/index-J4dOv7FE.css","assets/pglite-B_GYKitX.wasm","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('furniture-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope) || e.request.url.endsWith('.apk')) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then((kept) => kept || fetch(e.request)));
});
