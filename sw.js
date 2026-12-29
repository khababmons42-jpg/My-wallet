var C='wallet2-v1';
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok){var copy=r.clone();caches.open(C).then(function(c){c.put(e.request,copy)})}
    return r;
  }).catch(function(){return caches.match(e.request)}));
});
