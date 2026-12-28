/* Vibe Lounge service worker: shows push notifications (nudges, texts) and opens the game when one is tapped. It caches nothing. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}
  const title=d.title||'Vibe Lounge',o={body:d.body||'Come hang out!',icon:'icon-192.png',badge:'favicon-64.png',tag:d.tag||'vl',renotify:true,vibrate:[220,90,220,90,320],data:{url:d.url||self.registration.scope}};
  e.waitUntil(self.registration.showNotification(title,o))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list){if(c.url.startsWith(self.registration.scope)&&'focus'in c)return c.focus()}return self.clients.openWindow(url)}))});
