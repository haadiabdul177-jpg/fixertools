const $=s=>document.querySelector(s);
const menuBtn=$('#menuBtn'),nav=$('#navlinks');
menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(o));});
$('#year').textContent=new Date().getFullYear();

let mode='format',result='';
const size=s=>{const b=new TextEncoder().encode(s).length;return b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(2)+' MB';};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function sortKeys(v){
  if(Array.isArray(v))return v.map(sortKeys);
  if(v&&typeof v==='object'){const o=Object.create(null);Object.keys(v).sort().forEach(k=>o[k]=sortKeys(v[k]));return o;}
  return v;
}
function highlight(t){
  return esc(t).replace(/("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,m=>{
    let c='n';
    if(m[0]==='"')c=/:$/.test(m)?'k':'s';else if(/true|false|null/.test(m))c='b';
    return '<span class="'+c+'">'+m+'</span>';
  });
}
function errInfo(e,src){
  let msg=String(e.message||e),line,col;
  let m=msg.match(/line (\d+) column (\d+)/i);
  if(m){line=+m[1];col=+m[2];}
  else if((m=msg.match(/position (\d+)/i))){
    const pre=src.slice(0,+m[1]).split('\n');line=pre.length;col=pre[pre.length-1].length+1;
  }
  msg=msg.replace(/^JSON\.parse:\s*/i,'').replace(/\s*\(line \d+ column \d+\)/,'');
  return {msg,line,col};
}
function setStatus(cls,sym,message){const s=$('#status');s.className='status '+cls;s.textContent='';const b=document.createElement('b');b.textContent=sym;const span=document.createElement('span');span.textContent=message;s.append(b,span);}

function run(){
  const src=$('#inp').value;
  $('#inSize').textContent=size(src);
  const out=$('#out');
  if(!src.trim()){
    result='';out.innerHTML='<span class="ph">Your result appears here.</span>';$('#outSize').textContent='0 B';
    $('#edIn').classList.remove('bad');setStatus('','·','Paste JSON above to check it.');
    $('#copy').disabled=$('#dl').disabled=true;return;
  }
  try{
    let v=JSON.parse(src);
    if($('#sort').checked)v=sortKeys(v);
    const ind=$('#indent').value;
    result=mode==='min'?JSON.stringify(v):JSON.stringify(v,null,ind==='tab'?'\t':+ind);
    out.innerHTML=result.length>400000?esc(result):highlight(result);
    $('#outSize').textContent=size(result);$('#edIn').classList.remove('bad');
    $('#copy').disabled=$('#dl').disabled=false;
    const n=Array.isArray(v)?v.length+' item'+(v.length===1?'':'s'):(v&&typeof v==='object')?Object.keys(v).length+' key'+(Object.keys(v).length===1?'':'s'):'a single value';
    setStatus('ok','✓','Valid JSON. Top level: '+n+'.');
  }catch(e){
    const i=errInfo(e,src);
    result='';out.innerHTML='<span class="ph">Fix the error above to see the result.</span>';$('#outSize').textContent='0 B';
    $('#edIn').classList.add('bad');$('#copy').disabled=$('#dl').disabled=true;
    setStatus('err','!','Invalid JSON. '+i.msg+(i.line?' Check line '+i.line+', column '+i.col+'.':''));
  }
}
function setMode(m){mode=m;$('#bFormat').classList.toggle('main',m==='format');$('#bMin').classList.toggle('on',m==='min');$('#outTab').textContent=m==='min'?'minified.json':'output.json';run();}
$('#bFormat').addEventListener('click',()=>setMode('format'));
$('#bMin').addEventListener('click',()=>setMode('min'));
['inp'].forEach(id=>$('#'+id).addEventListener('input',run));
$('#indent').addEventListener('change',()=>{if(mode==='min')mode='format';setMode('format');});
$('#sort').addEventListener('change',run);
$('#clear').addEventListener('click',()=>{$('#inp').value='';run();$('#inp').focus();});
$('#sample').addEventListener('click',()=>{$('#inp').value='{"name":"FixerTools","free":true,"tools":[{"id":1,"title":"JSON Formatter","tags":["dev","text"]},{"id":2,"title":"QR Code Generator","tags":["dev"]}],"rating":4.8,"owner":null}';run();});
$('#paste').addEventListener('click',async()=>{
  try{$('#inp').value=await navigator.clipboard.readText();run();}
  catch(e){$('#inp').focus();const b=$('#paste');b.textContent='Long-press to paste';setTimeout(()=>b.textContent='Paste',2500);}
});
$('#copy').addEventListener('click',async()=>{
  const b=$('#copy');if(!result)return;
  try{await navigator.clipboard.writeText(result);}
  catch(e){const t=document.createElement('textarea');t.value=result;document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(_){}t.remove();}
  b.textContent='Copied';setTimeout(()=>b.textContent='Copy result',1500);
});
$('#dl').addEventListener('click',()=>{
  if(!result)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([result],{type:'application/json'}));
  a.download=mode==='min'?'minified.json':'formatted.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
});
run();
