var V="halaqa-v1",F=["./","./index.html","./manifest.json","./icon-192.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!="GET")return;var u=new URL(r.url);
 if(u.origin==location.origin){e.respondWith(fetch(r).then(function(x){var c=x.clone();caches.open(V).then(function(h){h.put(r,c)});return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./index.html")})}));return}
 if(u.hostname=="www.gstatic.com"){e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){var c=x.clone();caches.open(V).then(function(h){h.put(r,c)});return x})}))}});
