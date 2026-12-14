const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

let type='text',timer;
const frame=$('#frame'),box=$('#qr'),dl=$('#dl'),note=$('#note');
const esc=s=>s.replace(/([\\;,:"])/g,'\\$1');

function payload(){
  if(type==='text')return $('#t-text').value.trim();
  if(type==='wifi'){
    const ssid=$('#w-ssid').value.trim(),pass=$('#w-pass').value,sec=$('#w-sec').value;
    if(!ssid)return '';
    return 'WIFI:T:'+sec+';S:'+esc(ssid)+';'+(sec==='nopass'?'':'P:'+esc(pass)+';')+';';
  }
  if(type==='email'){
    const to=$('#e-to').value.trim();if(!to)return '';
    const q=[];const s=$('#e-sub').value.trim(),b=$('#e-body').value.trim();
    if(s)q.push('subject='+encodeURIComponent(s));if(b)q.push('body='+encodeURIComponent(b));
    return 'mailto:'+to+(q.length?'?'+q.join('&'):'');
  }
  const p=$('#ph').value.replace(/[^\d+]/g,'');return p?'tel:'+p:'';
}

function lum(h){const n=parseInt(h.slice(1),16),c=[n>>16&255,n>>8&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2];}

function render(){
  const data=payload(),fg=$('#fg').value,bg=$('#bg').value,size=+$('#size').value;
  box.innerHTML='';note.textContent='';
  const l1=lum(fg),l2=lum(bg);
  const contrast=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
  if(contrast<3)note.textContent='Low contrast. Some phones may not scan this code.';
  else if(l1>l2)note.textContent='Tip: a dark code on a light background generally scans best.';
  if(!data){frame.classList.add('blank');dl.disabled=true;return;}
  try{
    new QRCode(box,{text:data,width:size,height:size,colorDark:fg,colorLight:bg,correctLevel:QRCode.CorrectLevel[$('#ec').value]});
    frame.classList.remove('blank');frame.style.background=bg;dl.disabled=false;
    frame.classList.remove('scan');void frame.offsetWidth;frame.classList.add('scan');
  }catch(e){
    frame.classList.add('blank');dl.disabled=true;
    note.textContent='That is too much for one QR code. Shorten the text or lower the error correction.';
  }
}
const queue=()=>{clearTimeout(timer);timer=setTimeout(render,250);};

document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
  type=t.dataset.type;
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));
  document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id==='p-'+type));
  render();
}));
document.querySelectorAll('input,textarea,select').forEach(el=>{el.addEventListener('input',queue);el.addEventListener('change',queue);});

dl.addEventListener('click',()=>{
  const src=box.querySelector('canvas')||box.querySelector('img');if(!src)return;
  const s=+$('#size').value,m=Math.round(s*.08),c=document.createElement('canvas');
  c.width=c.height=s+m*2;const x=c.getContext('2d');
  x.fillStyle=$('#bg').value;x.fillRect(0,0,c.width,c.height);x.imageSmoothingEnabled=false;x.drawImage(src,m,m,s,s);
  const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='fixertools-qr-code.png';document.body.appendChild(a);a.click();a.remove();
});
$('#clear').addEventListener('click',()=>{
  document.querySelectorAll('input[type=text],input[type=password],input[type=email],input[type=tel],textarea').forEach(i=>i.value='');
  render();
});
render();
