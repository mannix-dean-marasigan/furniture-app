const CACHE = 'furniture-6052d2282015';
const FILES = ["./","assets/index-COmp1_HW.js","assets/__vite-browser-external-4qUT_lJN.js","assets/demo-WG3JzpbM.js","assets/demo-ready-D5bqbyPo.js","assets/web-3FfO-fR-.js","assets/web-DAac0jXh.js","assets/atkinson-hyperlegible-next-extra-wght-normal-BoWPxUks.woff2","assets/atkinson-hyperlegible-next-latin-ext-wght-normal-4AgYgTaY.woff2","assets/atkinson-hyperlegible-next-latin-wght-normal-C_xdwKcO.woff2","assets/demo-files-AzBWb1wb.bin","assets/demo-ready-CuptA5VM.bin","assets/index-Bzu61l6D.css","assets/pglite-B_GYKitX.wasm","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('furniture-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope) || e.request.url.endsWith('.apk')) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then((kept) => kept || fetch(e.request)));
});
