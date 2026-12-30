const CACHE = 'furniture-8c3100fbcb62';
const FILES = ["./","assets/index-DywARgBn.js","assets/__vite-browser-external-Bt-ywf4V.js","assets/demo-7TOdmANx.js","assets/memfs2opfs-PCpe-294.js","assets/nodefs-a_CT44_K.js","assets/opfs-ahp-1xecOfhr.js","assets/web-Cbdy8Xwg.js","assets/web-Ct2xtCmH.js","assets/index-3KX8WIwr.css","assets/initdb-ClfUoPcB.wasm","assets/pglite-B_GYKitX.wasm","assets/pglite-CxES49tc.data","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('furniture-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope) || e.request.url.endsWith('.apk')) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then((kept) => kept || fetch(e.request)));
});
