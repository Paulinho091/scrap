// Rede primeiro; sem internet, usa a última versão guardada.
const C='scrap-13',F=['./','app.webmanifest','icone.png','xlsx.min.js','barlow-500.woff2','barlow-600.woff2','barlow-700.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('scrap-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
// Avisos do fim do turno
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 const o=d.x?['Está a funcionar','É assim que os avisos vão chegar.']:['Já passaste o scrap para o computador?',d.n===2?'Último aviso, o turno está a acabar. Toca para responder.':'Toca para responder.'];
 e.waitUntil(self.registration.showNotification(o[0],{body:o[1],icon:'icone.png',badge:'icone.png',tag:'scrap',renotify:true,data:{e:d.e||0}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const t=e.notification.data?.e||0;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));
  if(c){try{await c.focus()}catch{}if(t)c.postMessage({passei:t});return}
  return self.clients.openWindow(self.registration.scope+(t?'#passei-'+t:''))}))});
