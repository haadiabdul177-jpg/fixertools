(function(){
  var $=function(i){return document.getElementById(i)};
  var mb=document.getElementById('menuBtn'),sb=document.getElementById('sidebar');
  function side(on){document.body.classList.toggle('side-open',on);sb.setAttribute('aria-hidden',String(!on));mb.setAttribute('aria-expanded',String(on));if(!on)mb.focus();}
  mb.addEventListener('click',function(){side(true)});document.getElementById('sideClose').addEventListener('click',function(){side(false)});document.getElementById('overlay').addEventListener('click',function(){side(false)});
  sb.addEventListener('click',function(e){if(e.target.closest('a'))side(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('side-open'))side(false)});
  document.getElementById('year').textContent=new Date().getFullYear();
})();
