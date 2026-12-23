const V='qalta5-fa90c47bc0',F=["./","assets/cat-model-DQbJ7fV5.js","assets/fire-DoPG_G0f.js","assets/geologica-cyrillic-ext-wght-normal-C8B9Chlh.woff2","assets/geologica-cyrillic-wght-normal-DbeVG3Ps.woff2","assets/geologica-latin-ext-wght-normal-DZyYlgcm.woff2","assets/geologica-latin-wght-normal-BBL8hQxZ.woff2","assets/index--tbyuz5c.js","assets/index-BOjioEef.css","icon-180.png","icon-192.png","icon-512.png","icon-mask.png","manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('qalta5-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data==='go')skipWaiting()});
const heal=()=>caches.open(V).then(c=>c.keys().then(k=>k.length>=F.length?0:Promise.all(F.map(u=>c.match(u).then(h=>h||c.add(new Request(u,{cache:'reload'})))))));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
if(r.mode==='navigate')e.waitUntil(heal().catch(()=>{}));
e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
