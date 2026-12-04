const CACHE = "saiyan-ascension-v20.1-802f193050";
const FILES = ["./android-18.jpg", "./barcode201.js", "./bulma.jpg", "./chamber.jpg", "./chi-chi.jpg", "./energy-0.jpg", "./energy-1.jpg", "./energy-2.jpg", "./energy-3.jpg", "./goku.jpg", "./hero-home.jpg", "./hero-training.jpg", "./hero-v3.jpg", "./home-scene.jpg", "./icon-192.png", "./icon-512.png", "./index.html", "./korin.jpg", "./landscape.jpg", "./logo.jpg", "./manifest.json", "./menu201.js", "./nav0.jpg", "./nav1.jpg", "./nav2.jpg", "./nav3.jpg", "./nav4.jpg", "./piccolo.jpg", "./power-emblem.jpg", "./theme-blue.jpg", "./theme-gold.jpg", "./theme-red.jpg", "./trunks.jpg", "./v16.js", "./v17.js", "./v20-1.css", "./v20-1.js", "./vegeta.jpg", "./videl.jpg", "./world.jpg"];

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(FILES.map(path=>new Request(path,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const name of await caches.keys()){
      if(name.startsWith('saiyan-ascension-')&&name!==CACHE)await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url),scope=new URL(self.registration.scope);
  if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  const rel='./'+url.pathname.slice(scope.pathname.length);
  const key=req.mode==='navigate'&&(rel==='./'||rel==='./index.html')?'./index.html':rel;
  if(!FILES.includes(key))return;
  event.respondWith(caches.open(CACHE).then(async c=>(await c.match(new URL(key,scope)))||fetch(req)));
});
