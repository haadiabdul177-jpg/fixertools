const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

const cap1=s=>s.replace(/\p{L}/u,c=>c.toUpperCase());
const words=s=>s.replace(/([\p{Ll}\p{N}])(\p{Lu})/gu,'$1 $2').match(/[\p{L}\p{N}]+/gu)||[];
const SMALL=new Set('a an the and but or nor for so yet as at by in of off on per to up via with from into over'.split(' '));
const lines=fn=>t=>t.split('\n').map(fn).join('\n');

const C={
  upper:t=>t.toUpperCase(),
  lower:t=>t.toLowerCase(),
  cap:t=>t.toLowerCase().replace(/(^|[\s(\["“‘\-–—\/])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()),
  title:lines(l=>{
    const tk=l.toLowerCase().split(/(\s+)/);
    const idx=tk.map((x,i)=>/\S/.test(x)?i:-1).filter(i=>i>=0);
    const first=idx[0],last=idx[idx.length-1];
    return tk.map((x,i)=>{
      if(!/\S/.test(x))return x;
      const bare=x.replace(/[^\p{L}]/gu,'');
      return(SMALL.has(bare)&&i!==first&&i!==last)?x:cap1(x);
    }).join('');
  }),
  sentence:t=>t.toLowerCase().replace(/(^\s*|[.!?…]\s+|\n\s*)(\p{L})/gu,(m,a,b)=>a+b.toUpperCase()).replace(/\bi\b/g,'I'),
  alt:t=>{let i=0;return[...t].map(c=>/\p{L}/u.test(c)?((i++%2)?c.toUpperCase():c.toLowerCase()):c).join('');},
  inverse:t=>[...t].map(c=>{const u=c.toUpperCase(),l=c.toLowerCase();return(c===u&&c!==l)?l:u;}).join(''),
  camel:lines(l=>words(l).map((w,i)=>{w=w.toLowerCase();return i?cap1(w):w;}).join('')),
  pascal:lines(l=>words(l).map(w=>cap1(w.toLowerCase())).join('')),
  snake:lines(l=>words(l).map(w=>w.toLowerCase()).join('_')),
  kebab:lines(l=>words(l).map(w=>w.toLowerCase()).join('-')),
  constant:lines(l=>words(l).map(w=>w.toUpperCase()).join('_'))
};

const ta=$('#text'),undoBtn=$('#undo');
let hist=[];
function count(){
  const t=ta.value;
  $('#count').textContent=[...t].length.toLocaleString()+' characters · '+(t.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[]).length.toLocaleString()+' words';
}
function mark(c){document.querySelectorAll('.tile').forEach(b=>b.classList.toggle('on',b.dataset.c===c));}
document.querySelectorAll('.tile').forEach(b=>b.addEventListener('click',()=>{
  const t=ta.value;if(!t)return;
  const out=C[b.dataset.c](t);
  if(out!==t){hist.push(t);if(hist.length>50)hist.shift();ta.value=out;undoBtn.disabled=false;}
  mark(b.dataset.c);count();
}));
ta.addEventListener('input',()=>{mark('');count();});
undoBtn.addEventListener('click',()=>{if(!hist.length)return;ta.value=hist.pop();undoBtn.disabled=!hist.length;mark('');count();});
$('#clear').addEventListener('click',()=>{if(ta.value){hist.push(ta.value);undoBtn.disabled=false;}ta.value='';mark('');count();ta.focus();});
$('#copy').addEventListener('click',async()=>{
  const t=ta.value,b=$('#copy');if(!t)return;
  try{await navigator.clipboard.writeText(t);}catch(e){ta.select();try{document.execCommand('copy');}catch(_){}}
  b.textContent='Copied';setTimeout(()=>b.textContent='Copy text',1500);
});
count();
