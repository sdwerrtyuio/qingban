const prefix='qingban-local-shell-'
const version=prefix+'1'
const files=['./','./index.html','./app.js','./style.css','./backup.js','./voice.js','./offline.js','./icon.png','./peach.png','./meals.jpg','./manifest.webmanifest']
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.has(e.request.url))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request))||fetch(e.request)))
})
