/* v2.0.5 force update */
const C="laylat-al-qadr-v2.0.5",CORE=["./","index.html","app.css","app.js","icons-phosphor.js","data/surahs-data.js","data/adhkar-data.js","amiri-quran.woff2","audio/adhan.mp3","manifest.webmanifest","native-anim.css","native-anim.js","nav-gestures.js","icons/icon-192.png","icons/icon-512.png"];
/* Cache each CORE file on its own: one missing file (e.g. audio/adhan.mp3 or
   amiri-quran.woff2 not yet uploaded to a host) must not fail the whole
   install the way cache.addAll() did, which killed offline/adhan/font. */
self.addEventListener("install",e=>e.waitUntil(
 caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>
  fetch(u).then(r=>{if(!r.ok)throw new Error(u+" "+r.status);return c.put(u,r)}))))
 .then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=="laq-audio"&&!k.startsWith("laq-text")).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=new URL(e.request.url),fresh=e.request.mode==="navigate"||/\.(html|js|css|json)$/.test(u.pathname)||u.pathname.endsWith("/");
 if(fresh){e.respondWith(fetch(e.request).then(r=>{const cl=r.clone();if(u.origin===location.origin)caches.open(C).then(c=>c.put(e.request,cl));return r}).catch(()=>caches.match(e.request).then(h=>h||caches.match("index.html"))));return}
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{const cl=r.clone();
  if(u.origin===location.origin)caches.open(C).then(c=>c.put(e.request,cl));return r}).catch(()=>hit)))});
/* Prayer notifications: best-effort scheduling while the SW stays alive.
   Browsers may terminate the SW; exact alarms when fully closed need a native app. */
let timers=[];
self.addEventListener("message",e=>{const d=e.data||{};if(d.type!=="schedule"||!d.timings)return;
 timers.forEach(clearTimeout);timers=[];const now=Date.now();
 const names={Fajr:"الفجر",Dhuhr:"الظهر",Asr:"العصر",Maghrib:"المغرب",Isha:"العشاء"};
 Object.keys(names).forEach(k=>{if(!d.adhan||!d.adhan[k])return;
  const[a,b]=d.timings[k].split(":").map(Number);const at=new Date();at.setHours(a,b,0,0);
  const fire=(when,pre)=>{const ms=when-now;if(ms>0&&ms<864e5)timers.push(setTimeout(()=>{
   self.registration.showNotification(pre?("اقتربت صلاة "+names[k]):("حان وقت صلاة "+names[k]),
    {body:pre?"":"اضغط لتشغيل الأذان كاملًا",tag:"prayer-"+k,renotify:true,requireInteraction:!pre,
     data:{adhan:pre?null:k},icon:"icons/icon-192.png"})},ms))};
  fire(at.getTime(),false);if(d.preReminder>0)fire(at.getTime()-d.preReminder*60000,true)});});
self.addEventListener("notificationclick",e=>{e.notification.close();
 const adhan=e.notification.data&&e.notification.data.adhan;
 const url=adhan?("./?adhan="+adhan):"./";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
  for(const c of list){if("focus"in c){c.navigate(url);return c.focus()}}
  return clients.openWindow(url)}))});
