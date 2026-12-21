// AllcomFit: funciona sin conexión después de la primera carga
const C='allcomfit-v1';
const FILES=['./','index.html','manifest.webmanifest','tf.min.js','movenet.json','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const put=res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(put).catch(()=>caches.match('index.html')));return}
 if(u.origin===location.origin||u.hostname.endsWith('gstatic.com')||u.hostname.endsWith('googleapis.com')){e.respondWith(caches.match(r,{ignoreSearch:u.origin===location.origin}).then(c=>c||fetch(r).then(put)))}
});
