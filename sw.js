
const version="climb-c598eb8e2f51b5";
const manifest={"index.html":{"length":3421,"integrity":"sha256-W0cF3VP3rEnWwTAIxMaJxCFXKJF0vStMT++dgrHidBo="},"day.webp":{"length":189782,"integrity":"sha256-Pewlh4mWBIaRbdupobY/sagDUeYJXlcjR7PigXcRllU="},"cover.webp":{"length":72934,"integrity":"sha256-9ZgbxQYVTmOkonACQBdB3rHyT4TFksAFNWDsBFSdak4="},"boulder.webp":{"length":60352,"integrity":"sha256-H1OWzY6abqkTS5ygMAlgHQsC/+L9GpNuAS8I8k8vzPM="},"assets/index-CwlDjY87.js":{"length":214158,"integrity":"sha256-4FH17+yKvrOJGMiXBlX0Z2yqZpx1YB3Uv8ksXztSoDQ="},"foley.mp3":{"length":66621,"integrity":"sha256-U8TSb4K1QPPukxE5D5A5ycueLKbS1FVOt7eANQFUQpw="},"longer.json":{"length":55720,"integrity":"sha256-QZtXs9waMGAo2ZX4kzuU31UPF5x0ppVu19x69PMdSbA="},"birds.webp":{"length":30350,"integrity":"sha256-SN6lTlOAAAAZ9RM8zJnG5dE9HnowHdiC1Sba4ZyqunQ="},"botany.webp":{"length":191232,"integrity":"sha256-gAZlImxIB3a1DGh0/UCij4oA2v9XHmdY7GYMwlrwr48="},"clouds.webp":{"length":47358,"integrity":"sha256-pKtubHBLvJrkKSWyiSoBmVTt/mQ/XpDGqz2MS1PLcJ8="},"door.webp":{"length":72688,"integrity":"sha256-H7ehXjWsnF55e+2dxwtI0co7F+mEWPFgESXvbkNu5KQ="},"figure.webp":{"length":41680,"integrity":"sha256-ps0BAC8UV7Tsz6AA2qKTusHb0mYBAQ/DolsBC+H55yA="},"night.webp":{"length":161484,"integrity":"sha256-YKRygeSpLCC06I3U+ROaXr7gwVKfYksCNWCbs2s/VdI="},"rain.webp":{"length":146428,"integrity":"sha256-7nTkOunrLnb17hHI12S7wCrp9RxEH9XOqi7UFAk0JI4="},"sights.webp":{"length":100350,"integrity":"sha256-oFITqkCCW0G7/mRfW4hDSM05ScFq/qK9zk/oxVoeD1c="},"snow.webp":{"length":56972,"integrity":"sha256-SHMOBTOgrqmy+Nl7/fDBFCzkc59KSaQ4PELcFNI372o="},"wildlife.webp":{"length":41388,"integrity":"sha256-NwnV7xQ1BNJKEPRgqG3dzJZS3dOEsE0MX/d4cRyglKc="}};
const core=["index.html","day.webp","cover.webp","boulder.webp","assets/index-CwlDjY87.js"];
const scope=self.registration.scope;
async function checked(key, mode) {
  const entry=manifest[key];
  const response=await fetch(new URL(key,scope),{integrity:entry.integrity,cache:mode});
  if(!response.ok || response.status!==200)throw Error("Unavailable "+key);
  const length=(await response.clone().arrayBuffer()).byteLength;
  if(length!==entry.length)throw Error("Truncated "+key);
  return response;
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
  const c=await caches.open(version);
  // A failed revision never activates. Reuse browser-cached bytes when
  // possible. Revalidate stale unversioned URLs before giving up.
  await Promise.all(core.map(async key=>{
    const response=await checked(key,"force-cache").catch(()=>checked(key,"reload"));
    await c.put(key,response);
  }));
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())
    if(/^climb-[0-9a-f]{12,14}$/.test(key)&&key!==version)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||!request.url.startsWith(scope))return;
  let key=new URL(request.url).pathname.slice(new URL(scope).pathname.length)||"index.html";
  if(request.mode==="navigate"&&["play","ridge","push","grip","stone","climb","stride","thoughts","mind","ocean","sights","enough"].includes(key))key="index.html";
  if(!Object.hasOwn(manifest,key))return;
  event.respondWith((async()=>{
    let cache;
    try{
      cache=await caches.open(version);
      const hit=await cache.match(key);
      if(hit)return hit;
    }catch{}
    const response=await checked(key,"force-cache").catch(()=>checked(key,"reload"));
    if(cache)try{await cache.put(key,response.clone())}catch{}
    return response;
  })());
});
