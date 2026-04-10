
self.addEventListener('install',e=>{
 e.waitUntil(
  caches.open('primal').then(c=>c.addAll(['./','./index.html','./style.css','./app.js']))
 );
});
