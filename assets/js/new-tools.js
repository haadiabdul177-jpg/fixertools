/* FixerTools shared browser utilities — 10 new tools. */
(function(){
"use strict";
const page=document.body&&document.body.dataset.page;
const $=id=>document.getElementById(id);
const on=(id,ev,fn)=>{const el=$(id);if(el)el.addEventListener(ev,fn);};
const msg=(id,s,bad=false)=>{const el=$(id);if(el){el.textContent=s;el.style.color=bad?"#b42318":"";}};
const copy=async(v,id)=>{try{await navigator.clipboard.writeText(v);msg(id,"Copied to clipboard.");}catch(e){msg(id,"Clipboard access unavailable. Select and copy the result manually.",true);}};
const integer=(v,min,max)=>{const n=Number(v);return Number.isSafeInteger(n)&&n>=min&&n<=max?n:null;};
function randomInt(min,max){const range=max-min+1,limit=Math.floor(4294967296/range)*range,a=new Uint32Array(1);let x;do{crypto.getRandomValues(a);x=a[0];}while(x>=limit);return min+x%range;}
if(page==="online-stopwatch"){
let start=0,elapsed=0,timer=null,laps=0;
const fmt=ms=>{const cs=Math.floor(ms/10),m=Math.floor(cs/6000),s=Math.floor(cs/100)%60,c=cs%100;return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(c).padStart(2,"0");};
const draw=()=>{$("swDisplay").textContent=fmt(elapsed+(start?performance.now()-start:0));};
on("swStart","click",()=>{if(start){elapsed+=performance.now()-start;start=0;clearInterval(timer);timer=null;$("swStart").textContent="Resume";msg("swStatus","Stopwatch paused.");}else{start=performance.now();timer=setInterval(draw,30);$("swStart").textContent="Pause";$("swLap").disabled=false;msg("swStatus","Stopwatch running.");}draw();});
on("swLap","click",()=>{if(!start)return;const p=document.createElement("p");p.textContent="Lap "+(++laps)+" — "+fmt(elapsed+performance.now()-start);$("swLaps").prepend(p);$("swLapCount").textContent=String(laps);});
on("swReset","click",()=>{clearInterval(timer);timer=null;start=elapsed=laps=0;$("swDisplay").textContent="00:00.00";$("swLapCount").textContent="0";$("swLaps").replaceChildren();$("swStart").textContent="Start";$("swLap").disabled=true;msg("swStatus","Stopwatch reset.");});
}
if(page==="pomodoro-timer"){
let phase="work",remaining=1500,done=0,timer=null;
const val=(id,min,max)=>integer($(id).value,min,max);
const duration=()=> (phase==="work"?val("workMinutes",1,180):phase==="short"?val("shortMinutes",1,60):val("longMinutes",1,90))*60;
const draw=()=>{$("pomDisplay").textContent=String(Math.floor(remaining/60)).padStart(2,"0")+":"+String(remaining%60).padStart(2,"0");$("pomPhase").textContent=phase==="work"?"Work session":phase==="short"?"Short break":"Long break";$("pomCount").textContent=String(done);};
const stop=()=>{clearInterval(timer);timer=null;$("pomStart").textContent="Resume";};
const next=()=>{if(phase==="work"){done++;const every=val("longEvery",2,8)||4;phase=done%every===0?"long":"short";}else phase="work";remaining=duration();draw();msg("pomStatus",phase==="work"?"Time to focus.":"Break time.");};
const start=()=>{if(timer)return;timer=setInterval(()=>{remaining--;if(remaining<=0){stop();next();}draw();},1000);$("pomStart").textContent="Pause";msg("pomStatus","Timer running.");};
remaining=duration();draw();
on("pomStart","click",()=>{if(timer){stop();msg("pomStatus","Timer paused.");}else start();});
on("pomReset","click",()=>{stop();phase="work";done=0;remaining=duration();$("pomStart").textContent="Start";draw();msg("pomStatus","Timer reset.");});
on("pomSkip","click",()=>{stop();next();$("pomStart").textContent="Start";});
["workMinutes","shortMinutes","longMinutes","longEvery"].forEach(id=>on(id,"change",()=>{if(!timer&&phase==="work"){remaining=duration();draw();}}));
}
if(page==="random-number-generator"){
on("randGenerate","click",()=>{const min=Number($("randMin").value),max=Number($("randMax").value),qty=integer($("randQty").value,1,1000),unique=$("randUnique").value==="yes";
if(!Number.isSafeInteger(min)||!Number.isSafeInteger(max)||min>max||max-min>1000000000){msg("randStatus","Enter a valid whole-number range.",true);return;}
if(!qty){msg("randStatus","Choose between 1 and 1,000 results.",true);return;}
if(unique&&qty>max-min+1){msg("randStatus","There are not enough unique numbers in this range.",true);return;}
const out=[],seen=new Set();while(out.length<qty){const n=randomInt(min,max);if(!unique||!seen.has(n)){out.push(n);seen.add(n);}}
$("randOutput").value=out.join("\n");msg("randStatus",out.length+" number(s) generated.");});
on("randCopy","click",()=>copy($("randOutput").value,"randStatus"));
}
if(page==="fancy-text-generator"){
const ranges={bold:[0x1d400,0x1d41a],italic:[0x1d434,0x1d44e],boldItalic:[0x1d468,0x1d482],script:[0x1d49c,0x1d4b6],double:[0x1d538,0x1d552],mono:[0x1d670,0x1d68a]};
const special={script:{B:"ℬ",E:"ℰ",F:"ℱ",H:"ℋ",I:"ℐ",L:"ℒ",M:"ℳ",R:"ℛ",e:"ℯ",g:"ℊ",o:"ℴ"},double:{C:"ℂ",H:"ℍ",N:"ℕ",P:"ℙ",Q:"ℚ",R:"ℝ",Z:"ℤ"}};
const transform=(s,k)=>Array.from(s).map(ch=>{const c=ch.codePointAt(0),r=ranges[k];if(r&&c>=65&&c<=90)return String.fromCodePoint(r[0]+c-65);if(r&&c>=97&&c<=122)return String.fromCodePoint(r[1]+c-97);return special[k]?.[ch]||ch;}).join("");
const update=()=>{$("fancyOutput").value=transform($("fancyInput").value,$("fancyStyle").value);};
on("fancyInput","input",update);on("fancyStyle","change",update);on("fancyCopy","click",()=>copy($("fancyOutput").value,"fancyStatus"));on("fancyClear","click",()=>{$("fancyInput").value="";update();msg("fancyStatus","Text cleared.");});
}
if(page==="lorem-ipsum-generator"){
const words="lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(" ");
const sentence=()=>{const n=randomInt(8,18),a=Array.from({length:n},()=>words[randomInt(0,words.length-1)]);a[0]=a[0][0].toUpperCase()+a[0].slice(1);return a.join(" ")+ ".";};
const generate=()=>{const p=integer($("loremParas").value,1,30),s=integer($("loremSentences").value,1,20);if(!p||!s){msg("loremStatus","Choose 1–30 paragraphs and 1–20 sentences.",true);return;}const out=Array.from({length:p},()=>Array.from({length:s},sentence).join(" "));if($("loremStart").value==="yes")out[0]="Lorem ipsum dolor sit amet, consectetur adipiscing elit. "+out[0];$("loremOutput").value=out.join("\n\n");msg("loremStatus",p+" paragraph(s) generated.");};
on("loremGenerate","click",generate);on("loremCopy","click",()=>copy($("loremOutput").value,"loremStatus"));generate();
}
if(page==="url-encoder-decoder"){
const run=enc=>{const v=$("urlInput").value,mode=$("urlMode").value;try{$("urlOutput").value=enc?(mode==="uri"?encodeURI(v):encodeURIComponent(v)):(mode==="uri"?decodeURI(v):decodeURIComponent(v));msg("urlStatus",enc?"Text encoded successfully.":"Text decoded successfully.");}catch(e){msg("urlStatus","Invalid encoded text. Check the percent-encoded characters.",true);}};
on("urlEncode","click",()=>run(true));on("urlDecode","click",()=>run(false));on("urlCopy","click",()=>copy($("urlOutput").value,"urlStatus"));
}
if(page==="base64-encoder-decoder"){
const encode=s=>{const bytes=new TextEncoder().encode(s);let bin="";for(let i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(bin);};
const decode=s=>{const bin=atob(s.replace(/\s+/g,"")),bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));return new TextDecoder("utf-8",{fatal:true}).decode(bytes);};
on("b64Encode","click",()=>{try{$("b64Output").value=encode($("b64Input").value);msg("b64Status","Text encoded to Base64.");}catch(e){msg("b64Status","Could not encode this text.",true);}});
on("b64Decode","click",()=>{try{$("b64Output").value=decode($("b64Input").value);msg("b64Status","Base64 decoded successfully.");}catch(e){msg("b64Status","Invalid Base64 or decoded data is not valid UTF-8 text.",true);}});
on("b64Copy","click",()=>copy($("b64Output").value,"b64Status"));
}
if(page==="uuid-generator"){
const make=()=>{if(crypto.randomUUID)return crypto.randomUUID();const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=Array.from(b,x=>x.toString(16).padStart(2,"0")).join("");return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20);};
const generate=()=>{const n=integer($("uuidQty").value,1,500);if(!n){msg("uuidStatus","Choose between 1 and 500 UUIDs.",true);return;}if(!window.crypto?.getRandomValues){msg("uuidStatus","Secure random generation is unavailable in this browser.",true);return;}$("uuidOutput").value=Array.from({length:n},make).join("\n");msg("uuidStatus",n+" UUID(s) generated.");};
on("uuidGenerate","click",generate);on("uuidCopy","click",()=>copy($("uuidOutput").value,"uuidStatus"));generate();
}
if(page==="svg-to-png-converter"){
let file=null,previewUrl=null;
const formatSize=bytes=>bytes<1024*1024?Math.max(1,Math.round(bytes/1024))+" KB":(bytes/1024/1024).toFixed(2)+" MB";
const loadSvg=selectedFile=>{
 file=selectedFile||null;
 $("svgConvert").disabled=true;
 $("svgDownload").hidden=true;
 $("svgPreview").hidden=true;
 $("svgFileMeta").hidden=true;
 if(previewUrl){URL.revokeObjectURL(previewUrl);previewUrl=null;}
 if(!file){msg("svgStatus","No SVG selected yet.");return;}
 if(!/\.svg$/i.test(file.name)&&file.type!=="image/svg+xml"){file=null;$("svgFile").value="";msg("svgStatus","Please choose a valid .svg file.",true);return;}
 if(file.size>10*1024*1024){file=null;$("svgFile").value="";msg("svgStatus","This file is larger than 10 MB. Choose a smaller SVG.",true);return;}
 const selectedName=file.name,selectedSize=file.size,reader=new FileReader();
 reader.onload=()=>{
  try{
   const doc=new DOMParser().parseFromString(String(reader.result),"image/svg+xml"),svg=doc.documentElement;
   if(!svg||svg.nodeName.toLowerCase()!=="svg"||doc.querySelector("parsererror"))throw Error("invalid svg");
   const viewBox=(svg.getAttribute("viewBox")||"").trim().split(/[ ,]+/).map(Number);
   const width=parseFloat(svg.getAttribute("width"))||(viewBox[2]>0?viewBox[2]:1200);
   const height=parseFloat(svg.getAttribute("height"))||(viewBox[3]>0?viewBox[3]:1200);
   previewUrl=URL.createObjectURL(new Blob([reader.result],{type:"image/svg+xml"}));
   $("svgPreview").src=previewUrl;
   $("svgPreview").hidden=false;
   $("svgWidth").value=Math.min(10000,Math.max(1,Math.round(width)));
   $("svgHeight").value=Math.min(10000,Math.max(1,Math.round(height)));
   $("svgFileName").textContent=selectedName;
   $("svgFileSize").textContent=formatSize(selectedSize)+" · Ready to convert";
   $("svgFileMeta").hidden=false;
   $("svgConvert").disabled=false;
   msg("svgStatus","SVG file is ready.");
  }catch(error){
   file=null;$("svgFile").value="";
   msg("svgStatus","This file doesn't contain a valid SVG image. Please choose another file.",true);
  }
 };
 reader.onerror=()=>{file=null;$("svgFile").value="";msg("svgStatus","The selected file could not be read. Please try again.",true);};
 reader.readAsText(file);
};
on("svgFile","change",()=>loadSvg($("svgFile").files[0]||null));
on("svgDrop","dragenter",event=>{event.preventDefault();$("svgDrop").classList.add("is-dragging");});
on("svgDrop","dragover",event=>{event.preventDefault();$("svgDrop").classList.add("is-dragging");});
on("svgDrop","dragleave",event=>{if(!$("svgDrop").contains(event.relatedTarget))$("svgDrop").classList.remove("is-dragging");});
on("svgDrop","drop",event=>{event.preventDefault();$("svgDrop").classList.remove("is-dragging");loadSvg(event.dataTransfer&&event.dataTransfer.files[0]);});
on("svgConvert","click",()=>{if(!file)return;const w=integer($("svgWidth").value,1,10000),h=integer($("svgHeight").value,1,10000);if(!w||!h||w*h>40000000){msg("svgMessage","Choose dimensions up to 40 million pixels.",true);return;}const r=new FileReader();r.onload=()=>{const url=URL.createObjectURL(new Blob([r.result],{type:"image/svg+xml"})),img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);c.toBlob(blob=>{URL.revokeObjectURL(url);if(!blob){msg("svgMessage","PNG export failed in this browser.",true);return;}const a=$("svgDownload");a.href=URL.createObjectURL(blob);a.hidden=false;msg("svgMessage","PNG ready ("+Math.round(blob.size/1024)+" KB).");},"image/png");};img.onerror=()=>{URL.revokeObjectURL(url);msg("svgMessage","Could not render this SVG. It may use unsupported external resources.",true);};img.src=url;};r.readAsText(file);});
}
if(page==="image-resizer"){
let image=null,objectUrl=null;
on("resizeFile","change",()=>{const f=$("resizeFile").files[0];if(!f)return;if(!f.type.startsWith("image/")){msg("resizeStatus","Choose a supported image file.",true);return;}if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(f);image=new Image();image.onload=()=>{$("resizeWidth").value=image.naturalWidth;$("resizeHeight").value=image.naturalHeight;$("resizeDownload").disabled=false;$("resizeReset").disabled=false;const preview=$("resizePreview");preview.width=image.naturalWidth;preview.height=image.naturalHeight;preview.hidden=false;preview.getContext("2d").drawImage(image,0,0);msg("resizeStatus",f.name+" — "+image.naturalWidth+" × "+image.naturalHeight+" px");};image.onerror=()=>msg("resizeStatus","This image could not be opened.",true);image.src=objectUrl;});
on("resizeWidth","input",()=>{if(image&&$("resizeKeep").value==="yes"){const w=integer($("resizeWidth").value,1,10000);if(w)$("resizeHeight").value=Math.max(1,Math.round(w*image.naturalHeight/image.naturalWidth));}});
on("resizeHeight","input",()=>{if(image&&$("resizeKeep").value==="yes"){const h=integer($("resizeHeight").value,1,10000);if(h)$("resizeWidth").value=Math.max(1,Math.round(h*image.naturalWidth/image.naturalHeight));}});
on("resizeReset","click",()=>{if(!image)return;$("resizeWidth").value=image.naturalWidth;$("resizeHeight").value=image.naturalHeight;$("resizeFormat").value="image/png";$("resizeKeep").value="yes";msg("resizeMessage","Original dimensions restored.");});
on("resizeDownload","click",()=>{if(!image)return;const w=integer($("resizeWidth").value,1,10000),h=integer($("resizeHeight").value,1,10000),type=$("resizeFormat").value;if(!w||!h||w*h>40000000){msg("resizeMessage","Choose dimensions up to 40 million pixels.",true);return;}const c=document.createElement("canvas");c.width=w;c.height=h;const ctx=c.getContext("2d");if(type==="image/jpeg"){ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);}ctx.drawImage(image,0,0,w,h);c.toBlob(blob=>{if(!blob){msg("resizeMessage","This output format is not supported by your browser.",true);return;}const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download="resized-image."+({"image/png":"png","image/jpeg":"jpg","image/webp":"webp"}[type]);a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);msg("resizeMessage","Resized image downloaded — "+w+" × "+h+" px.");},type,type==="image/jpeg"||type==="image/webp"?0.92:undefined);});
}
})();