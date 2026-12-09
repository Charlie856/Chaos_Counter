const V='lifedial-v3',FILES=['./','index.html','peerjs.min.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES).then(()=>c.add('three.min.js').catch(()=>{}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{const d=e.data||{};if(d.drop)e.waitUntil(caches.open(V).then(c=>Promise.all((d.drop||[]).map(u=>c.delete(u,{ignoreSearch:true})))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;let u;try{u=new URL(r.url)}catch(err){return}if(u.origin!=location.origin)return;
 const doc=r.mode=='navigate'||/\/$|\/index\.html$/.test(u.pathname);
 if(doc){e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));});
