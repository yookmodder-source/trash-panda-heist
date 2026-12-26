/* Trash Panda Heist offline support.
   The game's own files are saved when the app is installed. The 3D engine, the two-player library
   and the fonts come from public CDNs: they are saved the first time they load, then work offline.
   The page itself is checked online first, so updates show up as soon as there's a connection. */
const VERSION='tph-v9';
const CORE=['./','./index.html','./intro.jpg','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  // PeerJS's connection server must always be live, never cached
  if(u.hostname.endsWith('peerjs.com'))return;
  // other apps on this site (like HangWave) look after themselves
  if(u.pathname.includes('/hangwave/')||u.pathname.includes('/lounge/'))return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const copy=res.clone();caches.open(VERSION).then(c=>c.put('./index.html',copy));return res}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}return res})))});
