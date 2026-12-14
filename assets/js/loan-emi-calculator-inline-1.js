const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

const D={amount:100000,rate:8,term:5,unit:'y'};
const num=v=>{const s=String(v).replace(/,/g,'').trim();if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return 0;const n=Number(s);return Number.isFinite(n)&&n>0?n:0;};
const f0=n=>n.toLocaleString(undefined,{maximumFractionDigits:0});
const f2=n=>n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
let unit='y';

function calc(){
  const P=num($('#amount').value),R=num($('#rate').value),T=num($('#term').value);
  const maxTerm=unit==='y'?40:480;const safeT=Math.min(T,maxTerm);if(T>maxTerm){$('#term').value=safeT;$('#termR').value=safeT;}const n=Math.max(0,Math.round(unit==='y'?safeT*12:safeT)),r=R/1200;
  let emi=0;
  if(P>0&&n>0)emi=r===0?P/n:(P*r)/(1-Math.pow(1+r,-n));const total=emi*n,intr=Math.max(0,total-P),ip=total>0?intr/total*100:0;
  if(![emi,total,intr,ip].every(Number.isFinite)){
    $('#calcError').hidden=false;
    $('#emi').textContent='—';$('#prin').textContent='—';$('#int').textContent='—';$('#total').textContent='—';
    $('#ipct').textContent='—';$('#ringI').style.width='0%';
    $('#bars').textContent='';$('#sched').textContent='';$('#ax1').textContent='';$('#ax2').textContent='';
    $('#copy').disabled=true;
    return {P,R,n,emi:NaN,total:NaN,intr:NaN};
  }
  $('#calcError').hidden=true;$('#copy').disabled=false;
  $('#emi').textContent=f2(emi);$('#emiNote').textContent='for '+n+' month'+(n===1?'':'s');
  $('#prin').textContent=f0(P);$('#int').textContent=f0(intr);$('#total').textContent=f0(total);
  $('#ipct').textContent=Math.round(ip)+'%';
  $('#ringI').style.width=ip+'%';

  // yearly schedule
  const rows=[];let bal=P,py=0,iy=0;
  for(let m=1;m<=n;m++){
    const i=bal*r,pr=Math.min(bal,emi-i);bal=Math.max(0,bal-pr);py+=pr;iy+=i;
    if(m%12===0||m===n){rows.push({y:Math.ceil(m/12),p:py,i:iy,b:bal});py=0;iy=0;}
  }
  const mx=Math.max(1,...rows.map(x=>x.p+x.i));
  $('#bars').innerHTML=rows.map(x=>'<div title="Year '+x.y+': principal '+f0(x.p)+', interest '+f0(x.i)+'"><i class="n" style="height:'+(x.i/mx*100)+'%"></i><i class="p" style="height:'+(x.p/mx*100)+'%"></i></div>').join('');
  $('#ax1').textContent=rows.length?'Year 1':'';$('#ax2').textContent=rows.length>1?'Year '+rows.length:'';
  $('#sched').innerHTML=rows.map(x=>'<tr><td>'+x.y+'</td><td>'+f0(x.p)+'</td><td>'+f0(x.i)+'</td><td>'+f0(x.b)+'</td></tr>').join('');
  return {P,R,n,emi,total,intr};
}

function link(t,rg,fn){
  $(t).addEventListener('input',()=>{$(rg).value=$(t).value;calc();});
  $(rg).addEventListener('input',()=>{$(t).value=$(rg).value;calc();});
}
link('#amount','#amountR');link('#rate','#rateR');link('#term','#termR');

document.querySelectorAll('#unit button').forEach(b=>b.addEventListener('click',()=>{
  const u=b.dataset.u;if(u===unit)return;
  const t=num($('#term').value);
  const v=u==='m'?Math.round(t*12):Math.max(1,Math.round(t/12));
  unit=u;document.querySelectorAll('#unit button').forEach(x=>x.classList.toggle('on',x===b));
  $('#termR').max=u==='y'?40:480;$('#termR').step=1;$('#term').value=v;$('#termR').value=v;
  $('#uTxt').textContent=u==='y'?'years':'months';calc();
}));

$('#copy').addEventListener('click',async()=>{
  const d=calc();
  const txt=['Loan summary','Loan amount: '+f0(d.P),'Interest rate: '+d.R+'% per year','Tenure: '+d.n+' months','Monthly payment (EMI): '+f2(d.emi),'Total interest: '+f0(d.intr),'Total payment: '+f0(d.total),'fixertools.online/loan-emi-calculator'].join('\n'),b=$('#copy');
  try{await navigator.clipboard.writeText(txt);}catch(e){const t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(_){}t.remove();}
  b.textContent='Copied';setTimeout(()=>b.textContent='Copy summary',1500);
});
$('#reset').addEventListener('click',()=>{
  unit='y';document.querySelectorAll('#unit button').forEach(x=>x.classList.toggle('on',x.dataset.u==='y'));
  $('#uTxt').textContent='years';$('#termR').max=40;
  $('#amount').value=$('#amountR').value=D.amount;$('#rate').value=$('#rateR').value=D.rate;$('#term').value=$('#termR').value=D.term;calc();
});
calc();
