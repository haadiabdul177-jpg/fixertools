(function(){
  var $=function(i){return document.getElementById(i)};
  var mb=$('menuBtn'),sb=$('sidebar');
  function side(on){document.body.classList.toggle('side-open',on);sb.setAttribute('aria-hidden',String(!on));mb.setAttribute('aria-expanded',String(on));if(!on)mb.focus();}
  mb.addEventListener('click',function(){side(true)});$('sideClose').addEventListener('click',function(){side(false)});$('overlay').addEventListener('click',function(){side(false)});
  sb.addEventListener('click',function(e){if(e.target.closest('a'))side(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('side-open'))side(false)});
  $('year').textContent=new Date().getFullYear();
})();
