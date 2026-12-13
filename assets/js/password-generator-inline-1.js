const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

const SETS={upper:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',lower:'abcdefghijklmnopqrstuvwxyz',nums:'0123456789',syms:'!@#$%^&*()-_=+[]{}:;,.?'};
const AMB=/[O0Il1|]/g;
function rnd(n){
  const lim=Math.floor(4294967296/n)*n,a=new Uint32Array(1);let x;
  do{crypto.getRandomValues(a);x=a[0];}while(x>=lim);
  return x%n;
}
function build(len,keys,amb){
  const sets=keys.map(k=>amb?SETS[k].replace(AMB,''):SETS[k]);
  const pool=sets.join('');
  const out=sets.map(s=>s[rnd(s.length)]);
  while(out.length<len)out.push(pool[rnd(pool.length)]);
  for(let i=out.length-1;i>0;i--){const j=rnd(i+1);[out[i],out[j]]=[out[j],out[i]];}
  return {pw:out.slice(0,len).join(''),pool:pool.length};
}
let current='';
function generate(){
  const keys=['upper','lower','nums','syms'].filter(k=>$('#'+k).checked);
  const len=+$('#len').value;
  $('#lenOut').textContent=len;
  if(!keys.length){return;}
  const r=build(Math.max(len,keys.length),keys,$('#amb').checked);
  current=r.pw;
  const box=$('#pw');box.textContent='';
  [...current].forEach(c=>{
    const s=document.createElement('span');
    if(/\d/.test(c))s.className='d';else if(!/[A-Za-z]/.test(c))s.className='s';
    s.textContent=c;box.appendChild(s);
  });
  const bits=len*Math.log2(r.pool);
  const lvl=bits<40?1:bits<60?2:bits<90?3:4;
  $('#meter').className='meter l'+lvl;
  $('#sLabel').textContent=['','Weak','Fair','Strong','Very strong'][lvl];
  $('#sBits').textContent=Math.round(bits)+' bits';
}
['upper','lower','nums','syms'].forEach(k=>$('#'+k).addEventListener('change',()=>{
  if(!['upper','lower','nums','syms'].some(x=>$('#'+x).checked))$('#'+k).checked=true;
  generate();
}));
$('#amb').addEventListener('change',generate);
$('#len').addEventListener('input',generate);
$('#gen').addEventListener('click',generate);
$('#copy').addEventListener('click',async()=>{
  const b=$('#copy');if(!current)return;
  try{await navigator.clipboard.writeText(current);}
  catch(e){const t=document.createElement('textarea');t.value=current;document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(_){}t.remove();}
  b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1500);
});
generate();
