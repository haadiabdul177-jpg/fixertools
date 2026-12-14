(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var MAX_FILES=20,MAX_BYTES=30*1024*1024;
var items=[],uid=0,runId=0,timer=null;
var drop=$('drop'),input=$('file'),list=$('files'),msg=$('msg'),qEl=$('quality'),qVal=$('qval'),fmtEl=$('format'),dimEl=$('maxdim'),tbar=$('tbar'),tsum=$('tsum'),dlall=$('dlall');

var webpOK=(function(){try{var c=document.createElement('canvas');c.width=c.height=1;return c.toDataURL('image/webp').indexOf('data:image/webp')===0}catch(e){return false}})();
if(!webpOK){var wo=fmtEl.querySelector('option[value="image/webp"]');wo.disabled=true;wo.textContent='WebP (not supported on this browser)'}

function size(b){return b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(2)+' MB'}
function h(tag,p,kids){var e=document.createElement(tag);if(p)for(var k in p){if(k==='class')e.className=p[k];else if(k==='text')e.textContent=p[k];else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),p[k]);else e.setAttribute(k,p[k])}(kids||[]).forEach(function(c){if(c)e.append(c)});return e}
function notice(t,kind){msg.textContent=t||'';msg.className='msg'+(t?' show '+(kind||''):'')}
function save(blob,name){var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}

/* ---------- adding files ---------- */
function addFiles(fl){
  var skipped=[];
  [].slice.call(fl).forEach(function(f){
    var t=(f.type||'').toLowerCase();
    var ok=/^image\/(jpeg|png|webp|bmp|avif)$/.test(t)||(!t&&/\.(jpe?g|png|webp|bmp|avif)$/i.test(f.name));
    if(!ok){skipped.push(f.name+' (unsupported type)');return}
    if(f.size>MAX_BYTES){skipped.push(f.name+' (over 30 MB)');return}
    if(items.length>=MAX_FILES){skipped.push(f.name+' (limit is '+MAX_FILES+' images)');return}
    var it={id:++uid,file:f,state:'loading',dirty:true};items.push(it);load(it);
  });
  notice(skipped.length?'Skipped: '+skipped.join(', ')+'.':'',skipped.length?'warn':'');
  render();
  if(items.length&&window.innerWidth<800)setTimeout(function(){tbar.scrollIntoView({behavior:'smooth',block:'start'})},150);
}
function load(it){
  var img=new Image();it.srcUrl=URL.createObjectURL(it.file);
  img.onload=function(){if(it.removed){if(it.srcUrl)URL.revokeObjectURL(it.srcUrl);it.srcUrl=null;return;}it.img=img;it.w=img.naturalWidth;it.h=img.naturalHeight;if(!it.w||!it.h||it.w*it.h>40000000){it.state='error';it.err='This image is too large to process safely (maximum 40 megapixels).';it.dirty=false;URL.revokeObjectURL(it.srcUrl);it.srcUrl=null;render();return;}it.state='queued';render();schedule(0)};
  img.onerror=function(){if(it.removed)return;it.state='error';it.err='Could not open this image. It may be damaged or in an unsupported format.';it.dirty=false;if(it.srcUrl){URL.revokeObjectURL(it.srcUrl);it.srcUrl=null;}render()};
  img.src=it.srcUrl;
}

/* ---------- compression ---------- */
function encode(it,q,type,maxd){
  return new Promise(function(resolve,reject){
    var w=it.w,hh=it.h;
    if(maxd&&Math.max(w,hh)>maxd){var s=maxd/Math.max(w,hh);w=Math.max(1,Math.round(w*s));hh=Math.max(1,Math.round(hh*s))}
    var c=document.createElement('canvas');c.width=w;c.height=hh;
    var cx=c.getContext('2d');if(!cx){reject(new Error('canvas'));return}
    if(type==='image/jpeg'){cx.fillStyle='#fff';cx.fillRect(0,0,w,hh)}
    cx.imageSmoothingQuality='high';
    try{cx.drawImage(it.img,0,0,w,hh)}catch(e){reject(e);return}
    c.toBlob(function(b){
      c.width=c.height=0;
      if(!b){reject(new Error('encode'));return}
      if(b.type&&b.type!==type){reject(new Error('format'));return}
      resolve({blob:b,w:w,h:hh});
    },type,q);
  });
}
function baseName(n){return n.replace(/\.[^.]+$/,'')||'image'}
async function run(){
  var my=++runId,q=qEl.value/100,type=fmtEl.value,maxd=+dimEl.value||0;
  for(var i=0;i<items.length;i++){
    var it=items[i];if(!it.img||!it.dirty)continue;
    it.state='working';render();
    try{
      var r=await encode(it,q,type,maxd);
      if(my!==runId)return;
      if(items.indexOf(it)===-1)continue;
      if(it.outUrl)URL.revokeObjectURL(it.outUrl);
      it.keep=r.blob.size>=it.file.size;
      it.final=it.keep?it.file:r.blob;
      it.name=it.keep?it.file.name:baseName(it.file.name)+'-compressed.'+(type==='image/webp'?'webp':'jpg');
      it.outUrl=URL.createObjectURL(it.final);it.ow=it.keep?it.w:r.w;it.oh=it.keep?it.h:r.h;it.state='done';it.dirty=false;it.err='';
    }catch(e){
      if(my!==runId)return;
      if(items.indexOf(it)===-1)continue;
      it.state='error';it.dirty=false;
      it.err=(e&&e.message==='format')?'Your browser could not create this format. Try JPEG.':'This image is too large for your device to process. Try a smaller maximum size.';
    }
    render();
  }
}
function schedule(ms){clearTimeout(timer);timer=setTimeout(run,ms)}
function markAll(){items.forEach(function(i){if(i.img)i.dirty=true});}

/* ---------- ui ---------- */
function render(){
  var done=items.filter(function(i){return i.state==='done'});
  list.replaceChildren();
  items.forEach(function(it){
    var meta=h('div',{class:'fmeta'});
    if(it.state==='loading'||it.state==='queued'||it.state==='working'){meta.append(h('span',{},[h('i',{class:'spin'}),document.createTextNode('Compressing…')]))}
    else if(it.state==='error'){meta.append(h('span',{class:'err',text:it.err}))}
    else{
      var pct=Math.round((1-it.final.size/it.file.size)*100);
      meta.append(h('span',{text:size(it.file.size)+' → '+size(it.final.size)}));
      meta.append(it.keep?h('span',{class:'pill neutral',text:'Already optimized'}):h('span',{class:'pill good',text:'−'+pct+'%'}));
      if(!it.keep&&(it.ow!==it.w||it.oh!==it.h))meta.append(h('span',{text:it.w+'×'+it.h+' → '+it.ow+'×'+it.oh+' px'}));
    }
    var thumb=h('img',{class:'thumb',alt:'Preview of '+it.file.name,src:it.outUrl||it.srcUrl||''});
    var act=h('div',{class:'fact'});
    if(it.state==='done')act.append(h('button',{class:'primary sm',type:'button',onclick:function(){save(it.final,it.name)}},[document.createTextNode('⬇ Download')]));
    act.append(h('button',{class:'x',type:'button','aria-label':'Remove '+it.file.name,title:'Remove',onclick:function(){remove(it.id)}},[document.createTextNode('✕')]));
    list.append(h('div',{class:'file'},[thumb,h('div',{style:'min-width:0'},[h('div',{class:'fname',title:it.file.name,text:it.file.name}),meta]),act]));
  });
  tbar.hidden=!items.length;
  dlall.hidden=done.length<2;
  if(done.length){
    var a=0,b=0;done.forEach(function(i){a+=i.file.size;b+=i.final.size});
    var p=Math.max(0,Math.round((1-b/a)*100));
    tsum.replaceChildren(document.createTextNode(done.length+(done.length===1?' image':' images')+' · '+size(a)+' → '),h('b',{text:size(b)}),document.createTextNode(' · saved '),h('b',{text:p+'%'}));
  }else{tsum.textContent=items.length?'Working on your images…':''}
}
function remove(id){
  var i=items.findIndex(function(x){return x.id===id});if(i<0)return;
  var it=items[i];it.removed=true;it.img=null;if(it.srcUrl)URL.revokeObjectURL(it.srcUrl);if(it.outUrl)URL.revokeObjectURL(it.outUrl);
  items.splice(i,1);render();
}
function clearAll(){runId++;clearTimeout(timer);items.forEach(function(it){if(it.srcUrl)URL.revokeObjectURL(it.srcUrl);if(it.outUrl)URL.revokeObjectURL(it.outUrl)});items=[];notice('');render()}

/* ---------- ZIP (stored, no external library) ---------- */
var CRC=(function(){var t=new Uint32Array(256);for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u){var c=0xFFFFFFFF;for(var i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
async function makeZip(files){
  var enc=new TextEncoder(),parts=[],central=[],offset=0,d=new Date();
  var time=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),date=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  for(var i=0;i<files.length;i++){
    var data=new Uint8Array(await files[i].blob.arrayBuffer()),name=enc.encode(files[i].name),crc=crc32(data);
    var lh=new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);lh.setUint16(10,time,true);lh.setUint16(12,date,true);lh.setUint32(14,crc,true);lh.setUint32(18,data.length,true);lh.setUint32(22,data.length,true);lh.setUint16(26,name.length,true);lh.setUint16(28,0,true);
    parts.push(lh.buffer,name,data);
    var ch=new DataView(new ArrayBuffer(46));
    ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);ch.setUint16(10,0,true);ch.setUint16(12,time,true);ch.setUint16(14,date,true);ch.setUint32(16,crc,true);ch.setUint32(20,data.length,true);ch.setUint32(24,data.length,true);ch.setUint16(28,name.length,true);ch.setUint32(42,offset,true);
    central.push(ch.buffer,name);
    offset+=30+name.length+data.length;
  }
  var cs=0;central.forEach(function(p){cs+=p.byteLength});
  var end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,cs,true);end.setUint32(16,offset,true);
  return new Blob(parts.concat(central,[end.buffer]),{type:'application/zip'});
}
window.__makeZip=makeZip;
dlall.addEventListener('click',async function(){
  var done=items.filter(function(i){return i.state==='done'}),used={},files=[];
  done.forEach(function(it){var n=it.name,k=n.toLowerCase(),c=1;while(used[k]){var dot=it.name.lastIndexOf('.');n=it.name.slice(0,dot)+'-'+(++c)+it.name.slice(dot);k=n.toLowerCase()}used[k]=1;files.push({name:n,blob:it.final})});
  var old=dlall.textContent;dlall.textContent='Preparing ZIP…';dlall.disabled=true;
  try{save(await makeZip(files),'fixertools-compressed-images.zip')}catch(e){notice('Could not create the ZIP file. Please download the images one by one.','warn')}
  dlall.textContent=old;dlall.disabled=false;
});

/* ---------- related tools section ---------- */
(function(){
  const relatedTools = [
    {name: 'Image Compressor', url: '/image-compressor', desc: 'Reduce image file size for easier sharing and upload.'},
    {name: 'QR Code Generator', url: '/qr-code-generator', desc: 'Create a QR code from text or a website link.'}
  ];
  const relatedContainer = document.createElement('section');
  relatedContainer.className = 'related-tools-section';
  const heading = document.createElement('h3');
  heading.textContent = 'Related Tools';
  const list = document.createElement('ul');
  relatedTools.forEach(function (tool) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = tool.url;
    link.textContent = tool.name;
    link.style.cssText = 'color:var(--ink);text-decoration:none;font-weight:600;display:block;padding:8px 0;';
    const description = document.createElement('span');
    description.textContent = tool.desc;
    description.style.cssText = 'color:var(--muted);font-size:.85rem;';
    item.append(link, description);
    list.appendChild(item);
  });
  relatedContainer.append(heading, list);
  const main = document.querySelector('main');
  if(main) main.appendChild(relatedContainer);
})();
/* ---------- events ---------- */
input.addEventListener('change',function(){if(input.files.length)addFiles(input.files);input.value=''});
drop.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}});
['dragenter','dragover'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over')})});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over')})});
drop.addEventListener('drop',function(e){if(e.dataTransfer&&e.dataTransfer.files.length)addFiles(e.dataTransfer.files)});
['dragover','drop'].forEach(function(ev){window.addEventListener(ev,function(e){if(e.target!==drop&&!drop.contains(e.target))e.preventDefault()})});
function presetMark(){[].forEach.call(document.querySelectorAll('.preset'),function(b){b.classList.toggle('on',b.dataset.q===qEl.value)})}
qEl.addEventListener('input',function(){qVal.textContent=qEl.value+'%';presetMark();markAll();schedule(300)});
[].forEach.call(document.querySelectorAll('.preset'),function(b){b.addEventListener('click',function(){qEl.value=b.dataset.q;qVal.textContent=qEl.value+'%';presetMark();markAll();schedule(0)})});
fmtEl.addEventListener('change',function(){markAll();schedule(0)});dimEl.addEventListener('change',function(){markAll();schedule(0)});
$('clear').addEventListener('click',clearAll);
})();
