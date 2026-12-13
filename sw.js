const CACHE="pcm-v2341";
const IMG_CACHE="pcm-img-v2341";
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
  "./vocab-pictures-static.js",
  "./vocab-pictures-static.json",
  "./app.js",
  "./manifest.webmanifest"
];

self.addEventListener("install",e=>{
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c=>
      Promise.allSettled(CORE.map(url=>c.add(url)))
    )
  );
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

async function matchCoreFallback(request){
  const exact=await caches.match(request,{ignoreSearch:true});
  if(exact)return exact;
  if(request.mode==="navigate"){
    return (await caches.match("./index.html"))||(await caches.match("./"));
  }
  return null;
}

async function networkFirstCore(request){
  const ctrl=typeof AbortController!=="undefined"?new AbortController():null;
  const timer=ctrl?setTimeout(()=>{try{ctrl.abort()}catch{}},3500):null;
  try{
    const res=await fetch(request,ctrl?{signal:ctrl.signal}:undefined);
    if(timer)clearTimeout(timer);
    if(res&&res.ok){
      const copy=res.clone();
      caches.open(CACHE).then(c=>c.put(request,copy)).catch(()=>{});
      return res;
    }
    const cached=await matchCoreFallback(request);
    return cached||res;
  }catch{
    if(timer)clearTimeout(timer);
    const cached=await matchCoreFallback(request);
    if(cached)return cached;
    return fetch(request);
  }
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

  const isCoreFile=u.origin===self.location.origin&&(u.pathname==="/"||/\.(?:html|js|css|json|webmanifest)$/i.test(u.pathname)||u.pathname.startsWith("/assets/icons/"));
  if(isCoreFile){
    e.respondWith(networkFirstCore(e.request));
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
