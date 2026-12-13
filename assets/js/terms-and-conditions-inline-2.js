(function(){
  var toc=document.getElementById('toc'),links=[].slice.call(toc.querySelectorAll('a'));
  var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))});
  function mark(id){links.forEach(function(a){var on=a.getAttribute('href')==='#'+id;a.classList.toggle('on',on);
    if(on&&toc.scrollWidth>toc.clientWidth&&getComputedStyle(toc).flexDirection==='row'){toc.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})}})}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)mark(e.target.id)})},{rootMargin:'-20% 0px -70% 0px'});
    secs.forEach(function(s){io.observe(s)});
  }
  mark(links[0].getAttribute('href').slice(1));
})();
