const prefix='qingban-local-shell-'
const version=prefix+'2'
const files=['./','./index.html','./install.js','./recipes.js','./icon512.png','./meals2.jpg','./meals3.jpg','./app.js?v=2','./style.css?v=2','./backup.js','./voice.js?v=2','./offline.js','./icon.png','./peach.png','./meals.jpg','./manifest.webmanifest?v=2']
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const page=new URL(e.request.url)
 if(e.request.mode==='navigate'&&page.origin+page.pathname===self.registration.scope){
  e.respondWith(caches.open(version).then(async c=>(await c.match(self.registration.scope))||fetch(e.request)))
  return
 }
 if(!urls.has(e.request.url))return
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request))||fetch(e.request)))
})
