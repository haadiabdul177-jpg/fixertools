const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

const S={mode:'add'};
const fmt=n=>n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
const num=v=>{const s=String(v).replace(/,/g,'').trim();if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return 0;const n=Number(s);return Number.isFinite(n)&&n>0?n:0;};
const pct=n=>String(+n.toFixed(2));

function calc(){
  const a=num($('#amount').value),r=num($('#rate').value);
  let net,tax,total;
  if(S.mode==='add'){net=a;tax=a*(r/100);total=net+tax;}
  else{total=a;net=total/(1+r/100);tax=total-net;}
  if(!Number.isFinite(net)||!Number.isFinite(tax)||!Number.isFinite(total)){
    $('#net').textContent='Value too large';$('#gst').textContent='Value too large';$('#total').textContent='Value too large';
    $('#bn').style.width='0%';$('#bt').style.width='0%';$('#pn').textContent='—';$('#pt').textContent='—';
    return {net:NaN,tax:NaN,total:NaN,r};
  }
  $('#net').textContent=fmt(net);$('#gst').textContent=fmt(tax);$('#total').textContent=fmt(total);
  $('#lTax').textContent='Tax '+pct(r)+'%';$('#stamp').textContent='TAX '+pct(r)+'%';
  $('#modeTxt').textContent=S.mode==='add'?'Tax added to price':'Tax removed from total';
  $('#amtLabel').textContent=S.mode==='add'?'Amount before tax':'Total including tax';
  const t=total>0?tax/total*100:0;
  $('#bn').style.width=(100-t)+'%';$('#bt').style.width=t+'%';
  $('#pn').textContent=pct(100-t)+'%';$('#pt').textContent=pct(t)+'%';
  document.querySelectorAll('#chips .chip').forEach(c=>c.classList.toggle('on',r>0&&+c.dataset.r===r));
  return {net,tax,total,r};
}
document.querySelectorAll('#mode button').forEach(b=>b.addEventListener('click',()=>{
  S.mode=b.dataset.v;document.querySelectorAll('#mode button').forEach(x=>x.classList.toggle('on',x===b));calc();
}));
document.querySelectorAll('#chips .chip').forEach(c=>c.addEventListener('click',()=>{$('#rate').value=c.dataset.r;calc();}));
$('#amount').addEventListener('input',calc);$('#rate').addEventListener('input',calc);

$('#copy').addEventListener('click',async()=>{
  const d=calc();
  if(!Number.isFinite(d.total)){ $('#copy').textContent='Values too large'; return; }
  const txt=['Tax summary','Amount before tax: '+fmt(d.net),'Tax '+pct(d.r)+'%: '+fmt(d.tax),'Total with tax: '+fmt(d.total),'fixertools.online/gst-calculator'].join('\n'),b=$('#copy');
  try{await navigator.clipboard.writeText(txt);}catch(e){const t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(_){}t.remove();}
  b.textContent='Copied';setTimeout(()=>b.textContent='Copy summary',1500);
});
$('#reset').addEventListener('click',()=>{$('#amount').value='';$('#rate').value='';calc();$('#amount').focus();});
calc();
