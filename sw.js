const C='b2reels-v25',AC='b2reels-au';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/index.html','/manifest.json','/icon-192.png','/icon-512.png','/apple-touch-icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==AC).map(k=>caches.delete(k)))));self.clients.claim()});
/* voice clips au/<hash>.mp3 never change (the name is the hash of the text): cache-first, in a cache that survives new versions */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
if(u.origin===location.origin&&u.pathname.startsWith('/au/')){e.respondWith(caches.open(AC).then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.status===200)c.put(e.request,r.clone());return r}))));return}
e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('/index.html'))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={body:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.title||'B2 Reels',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:'daily',data:{url:d.url||'/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'/';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>'focus' in x);return c?c.focus():self.clients.openWindow(u)}))});
