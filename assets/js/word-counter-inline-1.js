const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

const WORD=/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu;
const STOP=new Set('the and for are but not you your yours with that this these those have has had was were been will would could should from they them their there then than into about over also can its our out who what when where which while his her she him how any all one may just more some such very too off per via get got let own yet nor did does done'.split(' '));
const fmt=n=>n.toLocaleString();
function time(words,wpm){
  const s=Math.round(words/wpm*60);
  if(s<60)return s+' sec';
  const m=Math.floor(s/60),r=s%60;
  return m+' min'+(r?' '+r+' sec':'');
}
function update(){
  const t=$('#text').value;
  const w=t.match(WORD)||[];
  const chars=[...t].length,nospace=[...t.replace(/\s/g,'')].length;
  const sent=t.split(/[.!?…]+/).filter(s=>/[\p{L}\p{N}]/u.test(s)).length;
  const para=t.split(/\n+/).filter(l=>l.trim()).length;
  $('#words').textContent=fmt(w.length);$('#chars').textContent=fmt(chars);$('#nospace').textContent=fmt(nospace);
  $('#sent').textContent=fmt(sent);$('#para').textContent=fmt(para);
  $('#read').textContent=time(w.length,200);$('#speak').textContent=time(w.length,130);

  const c={};
  w.forEach(x=>{const k=x.toLowerCase();if(k.length>=3&&!STOP.has(k)&&!/^\d+$/.test(k))c[k]=(c[k]||0)+1;});
  const top=Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,6);
  const total=w.length||1;
  $('#kwNone').style.display=top.length?'none':'block';
  const list=$('#kwList');list.innerHTML='';
  top.forEach(([k,n])=>{
    const li=document.createElement('li'),a=document.createElement('span'),bar=document.createElement('span'),i=document.createElement('i'),b=document.createElement('b');
    a.textContent=k;bar.className='bar';i.style.width=(n/top[0][1]*100)+'%';bar.appendChild(i);
    b.textContent=n+' · '+(n/total*100).toFixed(1)+'%';
    li.append(a,bar,b);list.appendChild(li);
  });
}
$('#text').addEventListener('input',update);
$('#clear').addEventListener('click',()=>{$('#text').value='';update();$('#text').focus();});
$('#copy').addEventListener('click',async()=>{
  const t=$('#text').value,b=$('#copy');if(!t)return;
  try{await navigator.clipboard.writeText(t);}catch(e){$('#text').select();try{document.execCommand('copy');}catch(_){}}
  b.textContent='Copied';setTimeout(()=>b.textContent='Copy text',1500);
});
$('#paste').addEventListener('click',async()=>{
  try{const t=await navigator.clipboard.readText();$('#text').value=t;update();}
  catch(e){$('#text').focus();const b=$('#paste');b.textContent='Press and hold to paste';setTimeout(()=>b.textContent='Paste',2500);}
});
update();
