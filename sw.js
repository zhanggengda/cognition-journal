/* Cognition Journal PWA: only cache public reading assets. No credentials, notes or progress. */
const PREFIX='cognition-journal-pwa-';
const CACHE=PREFIX+'v2';
const ROOT=new URL('./',self.location.href);
const INDEX=new URL('index.html',ROOT).href;
const ARTICLES=new URL('articles.json',ROOT).href;
const ASSETS=['manifest.webmanifest','icons/mark-32.png','icons/mark-96.png','icons/mark-192.png','icons/mark-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll([INDEX,...ASSETS]);try{await cache.add(ARTICLES)}catch{}await self.skipWaiting()})());
});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})())});
async function networkFirst(request,key){const cache=await caches.open(CACHE);try{const response=await fetch(request,{cache:'no-store'});if(response.ok&&response.type==='basic')try{await cache.put(key,response.clone())}catch{}return response}catch(error){const cached=await cache.match(key);if(cached)return cached;throw error}}
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname)||req.headers.has('Authorization'))return;
 if(req.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname)){event.respondWith(networkFirst(req,INDEX));return}
 if(url.href===ARTICLES||url.pathname===new URL(ARTICLES).pathname){event.respondWith(networkFirst(req,ARTICLES));return}
 if(ASSETS.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||fetch(req)})())}
});
