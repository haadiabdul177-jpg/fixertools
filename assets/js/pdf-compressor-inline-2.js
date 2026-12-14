(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

var MAX_MB=50;
var LEVELS={
  low:{label:'Low',scale:1.0,quality:0.85},
  rec:{label:'Recommended',scale:0.75,quality:0.65},
  high:{label:'High',scale:0.55,quality:0.45}
};

var state={file:null,level:'rec',busy:false,outBytes:null,outName:'',method:'',previewUrl:null};

function fmt(b){if(b==null)return '—';if(b<1024)return b+' B';if(b<1048576)return (b/1024).toFixed(1)+' KB';return (b/1048576).toFixed(2)+' MB';}
function pct(saved,orig){return orig>0?Math.max(0,Math.round(saved/orig*100)):0;}
function dataUrlToU8(d){var b64=d.split(',')[1];var bin=atob(b64);var u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;}

function showMsg(text,kind){var m=$('msg');m.textContent=text;m.className='msg show'+(kind?' '+kind:'');}
function clearMsg(){$('msg').className='msg';$('msg').textContent='';}
function setProgress(p){$('progBar').style.width=p+'%';$('progTxt').textContent='Compressing… '+p+'%';}

function resetUI(){
  state.file=null;state.outBytes=null;state.outName='';state.method='';
  if(state.previewUrl){URL.revokeObjectURL(state.previewUrl);state.previewUrl=null;}
  $('file').value='';$('fmeta').hidden=true;$('pdfPreview').hidden=true;$('pdfFrame').removeAttribute('src');$('drop').hidden=false;$('result').hidden=true;$('selectPdfLabel').textContent='Select PDF';
  $('prog').hidden=true;$('progTxt').hidden=true;
  $('progBar').style.width='0%';clearMsg();
}

function setFile(file){
  if(state.file){showMsg('Clear the selected PDF before choosing another file.','err');return;}
  var name=file.name,ext=(name.split('.').pop()||'').toLowerCase();
  if(file.type!=='application/pdf'&&ext!=='pdf'){showMsg('That file is not a PDF. Please choose a file that ends in .pdf.','err');return;}
  if(file.size>MAX_MB*1048576){showMsg('This PDF is larger than 50 MB. Please choose a smaller file.','err');return;}
  state.file=file;
  $('selectPdfLabel').textContent='Selected PDF';
  $('fname').textContent=name;$('fsize').textContent=fmt(file.size);$('fmeta').hidden=false;
  $('previewName').textContent=name+' · '+fmt(file.size);
  state.previewUrl=URL.createObjectURL(file);$('pdfFrame').src=state.previewUrl;
  $('pdfPreview').hidden=false;$('drop').hidden=true;
  $('result').hidden=true;clearMsg();
}

function compress(){
  if(state.busy)return;
  if(!state.file){showMsg('Please choose a PDF first.','err');return;}
  state.busy=true;
  var btn=$('start');btn.disabled=true;btn.innerHTML='<span class="spin"></span>Compressing…';
  $('reset').disabled=true;$('again').disabled=true;$('clearPdf').disabled=true;
  $('result').hidden=true;$('prog').hidden=false;$('progTxt').hidden=false;setProgress(0);clearMsg();

  var cfg=LEVELS[state.level];var orig=state.file.size;
  (async function(){
    try{
      var file=state.file;
      var buf=await file.arrayBuffer();
      var jsDoc=null,canvas=null;
      try{jsDoc=await pdfjsLib.getDocument({data:buf.slice(0)}).promise;}
      catch(e){throw new Error('Could not read this PDF. It may be password-protected or corrupted.');}
      var numPages=jsDoc.numPages;
      if(!numPages)throw new Error('This PDF has no pages to compress.');
       if(numPages>100){await jsDoc.destroy();throw new Error('This PDF has more than 100 pages. Please split it into smaller files to protect your browser memory.');}
      var out=await PDFLib.PDFDocument.create();
      var rendered=false,totalPixels=0;
      for(var i=1;i<=numPages;i++){
        var page=await jsDoc.getPage(i);
        var vp=page.getViewport({scale:cfg.scale});
        var pagePixels=Math.ceil(vp.width)*Math.ceil(vp.height);
        if(!Number.isFinite(vp.width)||!Number.isFinite(vp.height)||pagePixels>20000000){throw new Error('A page is too large to render safely. Try a smaller PDF or split the document.');}
        totalPixels+=pagePixels;
        if(totalPixels>80000000){throw new Error('This PDF contains too many pixels to process safely in one batch. Split it into smaller PDFs and try again.');}
        canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.floor(vp.width));canvas.height=Math.max(1,Math.floor(vp.height));
        var ctx=canvas.getContext('2d');
        if(!ctx)throw new Error('Your browser could not allocate the memory needed to process this PDF.');
        await page.render({canvasContext:ctx,viewport:vp}).promise;
        var dataUrl=canvas.toDataURL('image/jpeg',cfg.quality);
        var jpg=await out.embedJpg(dataUrlToU8(dataUrl));
        canvas.width=0;canvas.height=0;canvas=null;
        await page.cleanup();
        var p=out.addPage([vp.width,vp.height]);
        p.drawImage(jpg,{x:0,y:0,width:vp.width,height:vp.height});
        rendered=true;
        setProgress(Math.round(i/numPages*100));
        await new Promise(function(r){setTimeout(r,0);});
      }
      var outBytes=await out.save({useObjectStreams:true});
      var method='render';
      if(outBytes.length>=orig){
        try{
          var src=await PDFLib.PDFDocument.load(buf,{ignoreEncryption:false});
          var alt=await src.save({useObjectStreams:true});
          if(alt.length<orig&&alt.length<outBytes.length){outBytes=alt;method='structural';}
          else{method='none';outBytes=buf;}
        }catch(e){method='none';outBytes=buf;}
      }
      state.outBytes=outBytes;state.method=method;state.outName=(method==='none'?file.name:file.name.replace(/\.pdf$/i,'')+'-compressed.pdf');
      var saved=orig-outBytes.length;
      $('rBefore').textContent=fmt(orig);
      $('rAfter').textContent=fmt(outBytes.length);
      var svEl=$('rSaved');
      if(saved>0){svEl.textContent='-'+fmt(saved)+' ('+pct(saved,orig)+'%)';svEl.className='v good';}
      else{svEl.textContent='No reduction';svEl.className='v bad';}
      var meta;
      if(method==='render')meta='Pages were re-encoded as optimized images. On image-heavy PDFs this gives the biggest reduction; note that text may no longer be selectable after this method.';
      else if(method==='structural')meta='The document structure was optimized without changing the text. This usually gives a modest reduction.';
      else meta='This PDF could not be made smaller. The download below is your original file, unchanged.';
      $('rMeta').textContent=meta;
      $('result').hidden=false;
      if(saved>0)showMsg('Done! Your PDF was reduced by '+pct(saved,orig)+'%.','ok');else showMsg('Compression finished, but no smaller file could be produced.','warn');
    }catch(err){
      showMsg(err.message||'Something went wrong while compressing this PDF.','err');
    }finally{
      if(canvas){canvas.width=0;canvas.height=0;canvas=null;}
      if(jsDoc){try{await jsDoc.destroy();}catch(e){}}
      state.busy=false;
      btn.disabled=false;btn.innerHTML='Compress PDF';
      $('reset').disabled=false;$('again').disabled=false;$('clearPdf').disabled=false;
      $('prog').hidden=true;$('progTxt').hidden=true;
    }
  })();
}

function download(){
  if(!state.outBytes)return;
  var blob=new Blob([state.outBytes],{type:'application/pdf'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');
  a.href=url;a.download=state.outName;
  document.body.appendChild(a);a.click();
  setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(url);},100);
}

$('file').addEventListener('change',function(){if(this.files&&this.files[0])setFile(this.files[0]);});
$('clearPdf').addEventListener('click',resetUI);
var drop=$('drop');
drop.addEventListener('click',function(){if(!state.file)$('file').click();});
drop.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!state.file){e.preventDefault();$('file').click();}});
['dragover','dragenter'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over');});});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over');});});
drop.addEventListener('drop',function(e){if(state.file)return;var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f)setFile(f);});

var levelBtns=Array.prototype.slice.call(document.querySelectorAll('.levelbtn'));
levelBtns.forEach(function(b){
  b.addEventListener('click',function(){
    levelBtns.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-checked','false');});
    b.classList.add('on');b.setAttribute('aria-checked','true');
    state.level=b.getAttribute('data-level');
  });
});

$('start').addEventListener('click',compress);
$('dl').addEventListener('click',download);
$('reset').addEventListener('click',resetUI);
$('again').addEventListener('click',function(){resetUI();$('file').click();});
})();
