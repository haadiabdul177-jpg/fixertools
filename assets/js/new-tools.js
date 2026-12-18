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
on("svgFile","change",()=>{file=$("svgFile").files[0]||null;$("svgConvert").disabled=!file;$("svgDownload").hidden=true;if(previewUrl)URL.revokeObjectURL(previewUrl);if(!file){msg("svgStatus","No SVG selected.");return;}if(file.size>10*1024*1024){file=null;$("svgConvert").disabled=true;msg("svgStatus","Choose an SVG smaller than 10 MB.",true);return;}const r=new FileReader();r.onload=()=>{try{const d=new DOMParser().parseFromString(String(r.result),"image/svg+xml"),svg=d.documentElement;if(svg.nodeName.toLowerCase()!=="svg"||d.querySelector("parsererror"))throw Error();const vb=(svg.getAttribute("viewBox")||"").trim().split(/[ ,]+/).map(Number),w=parseFloat(svg.getAttribute("width"))||(vb[2]>0?vb[2]:1200),h=parseFloat(svg.getAttribute("height"))||(vb[3]>0?vb[3]:1200);$("svgWidth").value=Math.min(10000,Math.round(w));$("svgHeight").value=Math.min(10000,Math.round(h));previewUrl=URL.createObjectURL(new Blob([r.result],{type:"image/svg+xml"}));$("svgPreview").src=previewUrl;$("svgPreview").hidden=false;msg("svgStatus",file.name+" selected.");}catch(e){file=null;$("svgConvert").disabled=true;msg("svgStatus","This does not appear to be a valid SVG file.",true);}};r.readAsText(file);});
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

/* FixerTools — handlers for the 13 tools added on 2026-12-18. */
(function(){
"use strict";
const page=document.body&&document.body.dataset.page;
const $=id=>document.getElementById(id);
const on=(id,ev,fn)=>{const el=$(id);if(el)el.addEventListener(ev,fn);};
const status=(s,bad=false)=>{const el=$("status");if(el){el.textContent=s;el.style.color=bad?"#b42318":"";}};
const copy=async()=>{try{await navigator.clipboard.writeText($("output").value);status("Copied to clipboard.");}catch(e){$("output").select();status("Clipboard unavailable. Result selected—copy it manually.",true);}};
const clear=()=>{["input","output","title","description","keywords","robots","url","image","type","card","host","path","sitemap"].forEach(id=>{if($(id))$(id).value="";});status("Cleared.");};
const download=(name,text,type="text/plain")=>{const a=document.createElement("a"),u=URL.createObjectURL(new Blob([text],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
if(page==="invisible-character-generator"){
 const chars={zwsp:"\u200b",zwnj:"\u200c",zwj:"\u200d",nbsp:"\u00a0",wordjoin:"\u2060"};
 on("generate","click",()=>{const v=$("input").value;if(!v){status("Enter some text first.",true);return;}const c=chars[$("kind").value];$("output").value=Array.from(v).join(c);status("Invisible characters inserted.");});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="text-to-binary-converter"){
 on("generate","click",()=>{const v=$("input").value;if(!v){status("Enter text first.",true);return;}const bytes=new TextEncoder().encode(v);$("output").value=Array.from(bytes,b=>b.toString(2).padStart(8,"0")).join(" ");status("Converted "+bytes.length+" UTF-8 byte(s).");});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="binary-to-text-converter"){
 on("generate","click",()=>{const v=$("input").value.trim();if(!v){status("Enter binary bytes first.",true);return;}try{const parts=v.split(/\s+/);if(parts.some(x=>! /^[01]{8}$/.test(x)))throw Error();$("output").value=new TextDecoder("utf-8",{fatal:true}).decode(new Uint8Array(parts.map(x=>parseInt(x,2))));status("Binary decoded successfully.");}catch(e){status("Invalid input. Use 8-bit binary bytes separated by spaces.",true);}});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="keyword-density-checker"){
 const run=()=>{const words=($("input").value.toLowerCase().match(/[\p{L}\p{N}']+/gu)||[]);if(!words.length){$("output").replaceChildren();$("summary").textContent="Enter text to analyze word frequency.";status("No words found.",true);return;}const counts=new Map();words.forEach(w=>counts.set(w,(counts.get(w)||0)+1));const sorted=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));$("output").replaceChildren(...sorted.slice(0,100).map(([w,n])=>{const tr=document.createElement("tr");[w,n,(n/words.length*100).toFixed(2)+"%"].forEach(t=>{const td=document.createElement("td");td.textContent=t;tr.append(td);});return tr;}));$("summary").textContent=words.length+" words · "+counts.size+" unique words";status("Analysis complete.");};
 on("generate","click",run);on("clear","click",()=>{clear();$("output").replaceChildren();$("summary").textContent="Enter text to analyze word frequency.";});
}
if(page==="meta-tag-generator"){
 on("generate","click",()=>{const t=$("title").value.trim(),d=$("description").value.trim();if(!t||!d){status("Enter both a page title and description.",true);return;}const lines=['<title>'+esc(t)+'</title>','<meta name="description" content="'+esc(d)+'">'];if($("keywords").value.trim())lines.push('<meta name="keywords" content="'+esc($("keywords").value.trim())+'">');if($("robots").value.trim())lines.push('<meta name="robots" content="'+esc($("robots").value.trim())+'">');$("output").value=lines.join("\n");status("Meta tags generated.");});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="open-graph-generator"){
 on("generate","click",()=>{const t=$("title").value.trim(),d=$("description").value.trim(),u=$("url").value.trim(),im=$("image").value.trim();if(!t||!d||!u||!im){status("Complete title, description, page URL and image URL.",true);return;}try{new URL(u);new URL(im);}catch(e){status("Enter valid absolute URLs.",true);return;}const type=$("type").value.trim()||"website";$("output").value=[['og:title',t],['og:description',d],['og:url',u],['og:image',im],['og:type',type]].map(([k,v])=>'<meta property="'+k+'" content="'+esc(v)+'">').join("\n");status("Open Graph tags generated.");});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="twitter-card-generator"){
 on("generate","click",()=>{const t=$("title").value.trim(),d=$("description").value.trim(),im=$("image").value.trim();if(!t||!d||!im){status("Complete title, description and image URL.",true);return;}try{new URL(im);}catch(e){status("Enter a valid absolute image URL.",true);return;}const c=$("card").value.trim()||"summary_large_image";if(!["summary","summary_large_image"].includes(c)){status("Card type must be summary or summary_large_image.",true);return;}$("output").value=[['twitter:card',c],['twitter:title',t],['twitter:description',d],['twitter:image',im]].map(([k,v])=>'<meta name="'+k+'" content="'+esc(v)+'">').join("\n");status("Twitter Card tags generated.");});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="robots-txt-generator"){
 on("generate","click",()=>{let host=$("host").value.trim(),p=$("path").value.trim();if(!host){status("Enter your website origin.",true);return;}try{host=new URL(host).origin;}catch(e){status("Enter a valid website URL.",true);return;}if(p&&!p.startsWith("/"))p="/"+p;const lines=["User-agent: *"];if(p)lines.push($("rule").value+": "+p);const sm=$("sitemap").value.trim();if(sm){try{new URL(sm);}catch(e){status("Enter a valid sitemap URL.",true);return;}lines.push("","Sitemap: "+sm);} $("output").value=lines.join("\n");status("robots.txt content generated for "+host+". Save it at the website root.");});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="html-viewer"){
 const preview=()=>{const frame=$("preview");if(!frame)return;frame.srcdoc=$("input").value;status("Preview updated in a sandboxed frame.");};
 on("generate","click",preview);on("input","input",()=>{if($("live").checked)preview();});on("clear","click",()=>{$("input").value="";$("preview").srcdoc="";status("Cleared.");});
}
if(page==="fake-name-generator"){
 const first=["Aiden","Amelia","Ava","Alexander","Aria","Aaron","Abigail","Adam","Adrian","Aaliyah","Benjamin","Bella","Caleb","Charlotte","Chloe","Daniel","David","Dylan","Eleanor","Elijah","Ella","Emily","Emma","Ethan","Evelyn","Ezra","Gabriel","Grace","Hannah","Henry","Isabella","Jack","Jackson","Jacob","James","Jasmine","Jayden","Joseph","Joshua","Layla","Leo","Liam","Lily","Lucas","Lucy","Madison","Mason","Mia","Michael","Nora","Noah","Oliver","Olivia","Owen","Penelope","Ryan","Samuel","Scarlett","Sebastian","Sofia","Theodore","Victoria","William","Zoe","Zara","Ibrahim","Omar","Yusuf","Aisha","Fatima","Zain","Hassan","Hamza","Ali","Maryam","Sara","Usman","Bilal","Haris","Daniyal","Anaya","Areeba","Hania","Mahnoor","Rayyan","Ayaan","Rayan","Musa","Zoya","Mariam","Sana","Khadija","Ammar","Saad","Taha","Farhan","Emaan","Inaya","Noor","Rida","Mehreen"];
 const last=["Anderson","Bennett","Brooks","Carter","Collins","Cooper","Davis","Edwards","Foster","Garcia","Gray","Green","Hall","Harris","Hayes","Hill","Howard","Hughes","Jackson","Johnson","Jones","Kelly","King","Lewis","Long","Martin","Miller","Mitchell","Morgan","Morris","Nelson","Parker","Perez","Perry","Phillips","Price","Reed","Richardson","Rivera","Roberts","Robinson","Rogers","Ross","Russell","Sanders","Scott","Stewart","Taylor","Thomas","Thompson","Turner","Walker","Ward","Watson","White","Williams","Wilson","Wood","Young","Adams","Allen","Bailey","Baker","Barnes","Bell","Bishop","Bryant","Butler","Campbell","Chavez","Clark","Coleman","Cook","Cox","Diaz","Evans","Flores","Gonzalez","Griffin","Henderson","Jenkins","Khan","Ahmed","Malik","Sheikh","Hussain","Raza","Qureshi","Siddiqui","Chaudhry","Iqbal","Abbasi","Mirza","Farooq","Butt","Javed","Khalid","Mehmood","Shah","Aslam","Akhtar","Rana","Baig","Nawaz","Saeed","Younis","Ansari","Hashmi","Awan","Dar","Mughal","Tariq","Latif","Saleem","Rehman","Sohail","Zafar","Bashir","Nadeem","Khan"];
 let previous="";
 on("generate","click",()=>{
  const n=Number($("count").value);
  if(!Number.isInteger(n)||n<1||n>100){status("Choose a number from 1 to 100.",true);return;}
  const names=new Set();
  while(names.size<n){
   const a=first[Math.floor(Math.random()*first.length)];
   const b=last[Math.floor(Math.random()*last.length)];
   names.add(a+" "+b);
  }
  let result=Array.from(names).join("\n");
  if(result===previous){
   const a=first[Math.floor(Math.random()*first.length)];
   const b=last[Math.floor(Math.random()*last.length)];
   result=a+" "+b+"\n"+result.split("\n").slice(1).join("\n");
  }
  previous=result;
  $("output").value=result;
  status(n+" fresh fictional name(s) generated. Each batch contains unique names.");
 });
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="favicon-generator"){
 let pngUrl="";
 const draw=()=>{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");x.fillStyle=$("bg").value;x.fillRect(0,0,256,256);x.fillStyle=$("fg").value;x.textAlign="center";x.textBaseline="middle";x.font="bold "+($("text").value.length>2?104:142)+"px Arial";x.fillText($("text").value.trim().slice(0,3)||"FT",128,133);c.toBlob(b=>{if(pngUrl)URL.revokeObjectURL(pngUrl);pngUrl=URL.createObjectURL(b);$("preview").src=pngUrl;$("download").disabled=false;status("Favicon preview generated.");},"image/png");};
 on("generate","click",draw);on("text","input",()=>{});on("download","click",()=>{if(pngUrl){const a=document.createElement("a");a.href=pngUrl;a.download="favicon.png";a.click();}});draw();
}
if(page==="xml-sitemap-generator"){
 on("generate","click",()=>{const urls=$("input").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(!urls.length){status("Enter at least one absolute URL.",true);return;}const out=[];for(const u of urls){try{const x=new URL(u);if(!["http:","https:"].includes(x.protocol))throw Error();out.push("  <url><loc>"+esc(x.href)+"</loc></url>");}catch(e){status("Invalid URL: "+u,true);return;}}$("output").value='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+out.join("\n")+"\n</urlset>";status(urls.length+" URL(s) added.");});
 on("copy","click",copy);on("clear","click",clear);
}
if(page==="pdf-merger"){
 const loadPdfLib=async()=>{
  if(window.PDFLib&&window.PDFLib.PDFDocument)return window.PDFLib;
  const sources=[
   "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
   "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js",
   "https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js"
  ];
  let lastError;
  for(const src of sources){
   try{
    await new Promise((resolve,reject)=>{
     const script=document.createElement("script");script.src=src;script.async=true;
     script.onload=()=>window.PDFLib&&window.PDFLib.PDFDocument?resolve():reject(new Error("PDF library loaded but unavailable"));
     script.onerror=()=>reject(new Error("Could not load PDF library from "+new URL(src).hostname));
     document.head.appendChild(script);
    });
    if(window.PDFLib&&window.PDFLib.PDFDocument)return window.PDFLib;
   }catch(e){lastError=e;}
  }
  throw new Error("PDF engine could not load. Check your internet connection or try again. "+(lastError?lastError.message:""));
 };
 on("generate","click",async()=>{
  const files=Array.from($("files").files||[]);
  if(files.length<2){status("Select at least two PDF files.",true);return;}
  if(files.some(f=>!f.name.toLowerCase().endsWith(".pdf"))){status("Only .pdf files are supported.",true);return;}
  const btn=$("generate");btn.disabled=true;
  try{
   status("Loading PDF engine…");
   const lib=await loadPdfLib();
   const merged=await lib.PDFDocument.create();
   for(let i=0;i<files.length;i++){
    const file=files[i];
    if(!file.size)throw new Error(file.name+" is empty.");
    status("Reading "+(i+1)+" of "+files.length+": "+file.name);
    const bytes=await file.arrayBuffer();
    const signature=new TextDecoder().decode(bytes.slice(0,5));
    if(signature!=="%PDF-")throw new Error(file.name+" does not appear to be a valid PDF file.");
    let doc;
    try{doc=await lib.PDFDocument.load(bytes);}
    catch(e){
     const msg=String(e&&e.message||e);
     if(/encrypt|password/i.test(msg))throw new Error(file.name+" is password-protected or encrypted. Remove its password and try again.");
     throw new Error("Could not read "+file.name+": "+msg);
    }
    const pages=await merged.copyPages(doc,doc.getPageIndices());
    pages.forEach(p=>merged.addPage(p));
   }
   const bytes=await merged.save();
   const blob=new Blob([bytes],{type:"application/pdf"});
   const url=URL.createObjectURL(blob);
   const a=document.createElement("a");a.href=url;a.download="merged.pdf";document.body.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),10000);
   status("Successfully merged "+files.length+" PDF files ("+merged.getPageCount()+" pages). Download started.");
  }catch(e){
   status((e&&e.message)?e.message:"An unexpected error occurred while merging PDFs.",true);
  }finally{btn.disabled=false;}
 });
}
})();