// 처음 한 번 전부 저장해 두고, 다음부터는 인터넷 없이도 연다
const V='blk-22fad8acd4',F=["audio/0.json", "audio/1.json", "audio/10.json", "audio/11.json", "audio/12.json", "audio/13.json", "audio/14.json", "audio/15.json", "audio/16.json", "audio/17.json", "audio/18.json", "audio/19.json", "audio/2.json", "audio/20.json", "audio/21.json", "audio/22.json", "audio/3.json", "audio/4.json", "audio/5.json", "audio/6.json", "audio/7.json", "audio/8.json", "audio/9.json", "audio/index.js", "config.js", "data.js", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "lex.js", "manifest.webmanifest", "parent.html", "parent.webmanifest", "stories.js", "talk.js"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('blk-')&&x!=V&&x!='blk-font').map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(u.origin==location.origin)e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));
 else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open('blk-font').then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{c.put(r,x.clone());return x}))))});
