const P='ledger-',V=P+'v2';
const CORE=['./','./index.html','./key.js','./manifest.webmanifest'],EXTRA=['./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{
  await c.addAll(CORE);
  await Promise.all(EXTRA.map(u=>c.add(u).catch(()=>{})));
}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const cached=()=>caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('./index.html'):undefined)));
  // الشبكة أولاً، لكن إذا تأخرت 3 ثواني أو رجعت خطأ نستخدم المحفوظ
  const net=fetch(e.request).then(async r=>{if(r.status===200){const c=await caches.open(V);await c.put(e.request,r.clone())}return r});
  e.waitUntil(net.catch(()=>{}));
  const slow=new Promise(res=>setTimeout(res,3000)).then(cached).then(r=>r||net);
  e.respondWith(Promise.race([net,slow]).then(async r=>r.ok?r:(await cached())||r).catch(async()=>(await cached())||Response.error()));
});
