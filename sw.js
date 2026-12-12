const CACHE="pcm-v2336";
const IMG_CACHE="pcm-img-v2336";
const MAX_IMG_CACHE=90;
const CORE=[
  "./",
  "./index.html",
  "./styles.css",
  "./assets/vendor/leaflet/leaflet.css",
  "./assets/vendor/leaflet/leaflet.js",
  "./assets/vendor/leaflet/topojson-client.min.js",
  "./assets/icons/icon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./grammar-data.js",
  "./daily-data.js",
  "./conversation-data.js",
  "./lingua-data.js",
  "./vocab-extra-data.js",
  "./app.js",
  "./manifest.webmanifest"
];

self.addEventListener("install",e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));
});

self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k!==IMG_CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

async function putBoundedImage(request,response){
  try{
    const c=await caches.open(IMG_CACHE);
    await c.put(request,response);
    const keys=await c.keys();
    if(keys.length>MAX_IMG_CACHE){
      const extra=keys.length-MAX_IMG_CACHE;
      for(let i=0;i<extra;i++)await c.delete(keys[i]);
    }
  }catch{}
}

self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin===self.location.origin&&u.pathname==="/api/vocab-pictures"){
    e.respondWith(
      fetch(e.request)
        .then(res=>{
          if(res&&res.ok){
            const copy=res.clone();
            caches.open(CACHE).then(c=>c.put(e.request,copy));
          }
          return res;
        })
        .catch(()=>caches.match(e.request))
    );
    return;
  }
  if(u.pathname.startsWith("/api/"))return;
  if(u.origin!==self.location.origin&&u.hostname!=="cdnjs.cloudflare.com")return;

  if(u.hostname==="cdnjs.cloudflare.com"&&(u.pathname.includes("/pdf.js/")||u.pathname.includes("/epubjs/"))){
    e.respondWith(caches.open(CACHE).then(async c=>{
      const hit=await c.match(e.request);
      if(hit)return hit;
      const response=await fetch(e.request);
      if(response.ok)c.put(e.request,response.clone());
      return response;
    }));
    return;
  }

  const isCoreFile=u.origin===self.location.origin&&(u.pathname==="/"||/\.(?:html|js|css|webmanifest)$/i.test(u.pathname)||u.pathname.startsWith("/assets/icons/"));
  if(isCoreFile){
    e.respondWith(
      fetch(e.request)
        .then(res=>{
          if(res&&res.ok){
            const copy=res.clone();
            caches.open(CACHE).then(c=>c.put(e.request,copy));
          }
          return res;
        })
        .catch(()=>caches.match(e.request))
    );
    return;
  }

  if(u.origin===self.location.origin&&u.pathname.startsWith("/assets/geo/")){
    e.respondWith(caches.open(CACHE).then(async c=>{
      const hit=await c.match(e.request);
      if(hit)return hit;
      const response=await fetch(e.request);
      if(response.ok)c.put(e.request,response.clone());
      return response;
    }));
    return;
  }

  if(u.origin===self.location.origin&&u.pathname.startsWith("/assets/images/")){
    e.respondWith(
      caches.open(IMG_CACHE).then(async c=>{
        const hit=await c.match(e.request);
        if(hit)return hit;
        const res=await fetch(e.request);
        if(res&&res.ok)putBoundedImage(e.request,res.clone());
        return res;
      }).catch(()=>caches.match(e.request))
    );
    return;
  }

  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
