// Zwischenspeicher für den Start ohne Internet
const CACHE="tankbuch-v1",LIB="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
  await c.addAll(["./","index.html","manifest.json","icon-180.png","icon-512.png"]);
  try{await c.put(LIB,await fetch(LIB,{mode:"no-cors"}))}catch(x){}
}));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const q=e.request;if(q.method!=="GET")return;
  const save=r=>{if(r.ok||r.type==="opaque"){const k=r.clone();caches.open(CACHE).then(c=>c.put(q,k))}return r};
  // Bibliothek: erst Speicher. Eigene Dateien: erst Netz, damit Updates ankommen.
  e.respondWith(q.url===LIB?caches.match(q.url).then(h=>h||fetch(q).then(save))
    :fetch(q).then(save).catch(()=>caches.match(q,{ignoreSearch:true})));
});
