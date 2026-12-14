var UNITS=[{"id": "l", "n": "Liters", "s": "L", "l": 1}, {"id": "ml", "n": "Milliliters", "s": "mL", "l": 0.001}, {"id": "m3", "n": "Cubic meters", "s": "m³", "l": 1000}, {"id": "cm3", "n": "Cubic centimeters", "s": "cm³", "l": 0.001}, {"id": "gal", "n": "US gallons", "s": "gal", "l": 3.785411784}, {"id": "qt", "n": "US quarts", "s": "qt", "l": 0.946352946}, {"id": "pt", "n": "US pints", "s": "pt", "l": 0.473176473}, {"id": "cup", "n": "US cups", "s": "cup", "l": 0.2365882365}, {"id": "floz", "n": "US fluid ounces", "s": "fl oz", "l": 0.0295735295625}, {"id": "tbsp", "n": "US tablespoons", "s": "tbsp", "l": 0.01478676478125}, {"id": "tsp", "n": "US teaspoons", "s": "tsp", "l": 0.00492892159375}, {"id": "impgal", "n": "Imperial gallons", "s": "imp gal", "l": 4.54609}, {"id": "ft3", "n": "Cubic feet", "s": "ft³", "l": 28.316846592}, {"id": "in3", "n": "Cubic inches", "s": "in³", "l": 0.016387064}];

(function(){
  var $=function(i){return document.getElementById(i)},by={};UNITS.forEach(function(u){by[u.id]=u});
  var v=$('v'),f=$('f'),t=$('t'),out=$('out'),eq=$('eq'),tiles=$('tiles'),last='';
  f.value='l';t.value='gal';
  function fmt(x){if(!isFinite(x))return '—';if(x===0)return '0';var a=Math.abs(x);
    if(a>=1e12||a<1e-6)return x.toExponential(5).replace(/\.?0+e/,'e');
    return x.toLocaleString(undefined,{maximumSignificantDigits:8});}
  function raw(x){return String(Number(x.toPrecision(10)))}
  function conv(x,a,b){return x*by[a].l/by[b].l}
  function copy(text,done){
    function fb(){var ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(ta)}
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fb)}else fb();
  }
  function update(){
    var x=v.value===''?NaN:+v.value,a=f.value,b=t.value;
    if(!Number.isFinite(x)||x<0){out.innerHTML='<div class="bad-msg">'+(v.value!==''&&x<0?'Enter a value of 0 or more.':'Enter a number to convert.')+'</div>';eq.textContent='';last='';tiles.innerHTML='';return}
    var r=conv(x,a,b);
    out.innerHTML='<div class="big"></div>';
    var big=out.firstChild;big.textContent=fmt(x)+' '+by[a].s+' = ';
    var s=document.createElement('span');s.textContent=fmt(r)+' '+by[b].s;big.appendChild(s);
    eq.textContent=fmt(x)+' '+by[a].n+' = '+fmt(r)+' '+by[b].n+(x!==1?'  ·  1 '+by[a].s+' = '+fmt(conv(1,a,b))+' '+by[b].s:'');
    last=fmt(x)+' '+by[a].n+' = '+fmt(r)+' '+by[b].n;
    tiles.innerHTML='';
    UNITS.forEach(function(u){
      var val=conv(x,a,u.id),btn=document.createElement('button');btn.type='button';btn.className='tile'+(u.id===b?' sel':'');
      btn.innerHTML='<small></small><b></b><em>Copy</em>';btn.children[0].textContent=u.n;btn.children[1].textContent=fmt(val)+' '+u.s;
      btn.addEventListener('click',function(){copy(raw(val),function(){btn.classList.add('copied');btn.querySelector('em').textContent='Copied ✓';setTimeout(function(){btn.classList.remove('copied');btn.querySelector('em').textContent='Copy'},1500)})});
      tiles.appendChild(btn);
    });
  }
  ['input','change'].forEach(function(ev){v.addEventListener(ev,update);f.addEventListener(ev,update);t.addEventListener(ev,update)});
  $('swap').addEventListener('click',function(){var a=f.value;f.value=t.value;t.value=a;update()});
  $('copy').addEventListener('click',function(){if(!last)return;var b=this;copy(last,function(){var o=b.textContent;b.textContent='✓ Copied';setTimeout(function(){b.textContent=o},1500)})});
  $('clr').addEventListener('click',function(){v.value='1';f.value='l';t.value='gal';update();v.focus()});
  update();
})();
