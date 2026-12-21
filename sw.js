// AllcomFit: funciona sin conexión después de la primera carga
const C='allcomfit-v6';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','favicon.png','mp/vision_bundle.mjs','fonts/b-400.woff2','fonts/b-500.woff2','fonts/b-600.woff2','fonts/b-700.woff2','fonts/bc-600.woff2','fonts/bc-700.woff2','fonts/bc-800.woff2','fonts/bc-700i.woff2','fonts/bc-800i.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const put=res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(put).catch(()=>caches.match('index.html')));return}
 if(u.origin===location.origin||u.hostname.endsWith('gstatic.com')||u.hostname.endsWith('googleapis.com')){e.respondWith(caches.match(r,{ignoreSearch:u.origin===location.origin}).then(c=>c||fetch(r).then(put)))}
});
