const nameKey='flex-v1.1.5', urls=['./','index.html','flex.webmanifest','flex192.png','flex512.png'].map(x=>new URL(x,self.location).href)
self.oninstall=e=>e.waitUntil(caches.open(nameKey).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(e.request.method==='GET'&&urls.includes(e.request.url)) e.respondWith(caches.open(nameKey).then(async c=>{
 try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r.ok?r:(await c.match(e.request)||r)}
 catch{return c.match(e.request)}
 }))
}
