// newest page when online, last saved page when offline or slow
const C='vetta-1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 const key=r.mode==='navigate'?'./':r,net=fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache'}):r).then(async x=>{if(x.ok&&!x.redirected)await(await caches.open(C)).put(key,x.clone());return x});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=()=>caches.match(key);try{const x=await Promise.race([net,new Promise(z=>setTimeout(z,4000))]);if(x&&x.ok)return x;return await old()||net}catch{return await old()||Response.error()}})())});
