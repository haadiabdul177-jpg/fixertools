const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

const val=id=>{const t=$(id).value.trim().replace(/,/g,'');if(t===''||t==='-')return NaN;const n=Number(t);return isFinite(n)?n:NaN;};
const f=n=>Number.isFinite(n)?n.toLocaleString(undefined,{maximumFractionDigits:4}):'Value too large to calculate';
function show(k,cls,label,text){const r=$('#r'+k);r.className='res '+cls;$('#s'+k).textContent=label;$('#v'+k).textContent=text;}

function calc(){
  let a=val('#a1'),b=val('#b1');
  if(isNaN(a)||isNaN(b))show(1,'na','Result','—');else show(1,'','Result',f(b*a/100));

  a=val('#a2');b=val('#b2');
  if(isNaN(a)||isNaN(b))show(2,'na','Result','—');
  else if(b===0)show(2,'na','Cannot divide by zero','—');
  else show(2,'','Result',f(a/b*100)+'%');

  a=val('#a3');b=val('#b3');
  if(isNaN(a)||isNaN(b))show(3,'na','Change','—');
  else if(a===0)show(3,'na','Cannot calculate a change from zero','—');
  else{
    const c=(b-a)/Math.abs(a)*100;
    if(c>0)show(3,'up','Increase of '+f(b-a),'+'+f(c)+'%');
    else if(c<0)show(3,'down','Decrease of '+f(a-b),'−'+f(Math.abs(c))+'%');
    else show(3,'','No change','0%');
  }

  a=val('#a4');b=val('#b4');
  if(isNaN(a)||isNaN(b))show(4,'na','Total','—');
  else if(b===0)show(4,'na','Percent cannot be zero','—');
  else show(4,'','Total',f(a/(b/100)));
}
document.querySelectorAll('.card input').forEach(i=>i.addEventListener('input',calc));
$('#reset').addEventListener('click',()=>{document.querySelectorAll('.card input').forEach(i=>i.value='');calc();$('#a1').focus();});
calc();
