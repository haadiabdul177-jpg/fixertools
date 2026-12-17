(function(){
"use strict";
const $=id=>document.getElementById(id),page=document.body.dataset.page,file=$("imageFile"),canvas=$("imageCanvas"),ctx=canvas.getContext("2d");
let image=null,sourceFile=null,objectUrl=null,rotation=0,flipH=false,flipV=false;
const transformPages=["image-cropper","image-rotator","image-flipper","image-filters","image-format-converter"];
function message(text){const el=$("toolMessage");if(el)el.textContent=text;}
function clipboard(text){if(!text||text==="—")return message("Choose or select a value first.");if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(()=>message("Copied to clipboard."),()=>message("Clipboard access unavailable. Select and copy the value manually."));}else message("Clipboard access unavailable. Select and copy the value manually.");}
function draw(){
 if(!image)return;
 const w=image.naturalWidth,h=image.naturalHeight;
 try{
  if(page==="image-cropper"){
   const x=Math.max(0,Math.min(w-1,Math.floor(+$("cropX").value||0))),y=Math.max(0,Math.min(h-1,Math.floor(+$("cropY").value||0)));
   const cw=Math.max(1,Math.min(w-x,Math.floor(+$("cropW").value||w))),ch=Math.max(1,Math.min(h-y,Math.floor(+$("cropH").value||h)));
   $("cropX").value=x;$("cropY").value=y;$("cropW").value=cw;$("cropH").value=ch;
   canvas.width=cw;canvas.height=ch;ctx.drawImage(image,x,y,cw,ch,0,0,cw,ch);
  }else{
   const rotated=page==="image-rotator"&&Math.abs(rotation%180)===90,ow=rotated?h:w,oh=rotated?w:h;
   canvas.width=ow;canvas.height=oh;ctx.save();
   if(page==="image-rotator"){ctx.translate(ow/2,oh/2);ctx.rotate(rotation*Math.PI/180);ctx.drawImage(image,-w/2,-h/2);}
   else if(page==="image-flipper"){ctx.translate(flipH?w:0,flipV?h:0);ctx.scale(flipH?-1:1,flipV?-1:1);ctx.drawImage(image,0,0);}
   else if(page==="image-filters"){ctx.filter="brightness("+$("brightness").value+"%) contrast("+$("contrast").value+"%) saturate("+$("saturation").value+"%) grayscale("+($("grayscale").checked?1:0)+")";ctx.drawImage(image,0,0);}
   else ctx.drawImage(image,0,0);
   ctx.restore();
  }
  canvas.style.display="block";$("previewWrap").hidden=false;
  const dl=$("downloadImage");if(dl)dl.disabled=false;
 }catch(e){message("This image is too large or could not be processed by your browser.");}
}
file.addEventListener("change",()=>{
 const f=file.files&&file.files[0];if(!f)return;
 if(!f.type.startsWith("image/")){message("Please choose a valid image file.");return;}
 sourceFile=f;if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(f);image=new Image();
 image.onload=()=>{
  $("imageStatus").textContent=f.name+" · "+image.naturalWidth+" × "+image.naturalHeight+" px";
  const reset=$("resetImage");if(reset)reset.disabled=false;
  if(page==="image-cropper"){$("cropX").value=0;$("cropY").value=0;$("cropW").value=image.naturalWidth;$("cropH").value=image.naturalHeight;}
  if(page==="image-metadata-viewer"){
   $("metaName").value=f.name;$("metaType").value=f.type||"Unknown";$("metaDimensions").value=image.naturalWidth+" × "+image.naturalHeight+" px";$("metaSize").value=f.size>=1048576?(f.size/1048576).toFixed(2)+" MB":(f.size/1024).toFixed(1)+" KB";$("metaModified").value=f.lastModified?new Date(f.lastModified).toLocaleString():"Unavailable";
  }
  draw();message("");
 };
 image.onerror=()=>message("This image could not be opened. Try another file.");
 image.src=objectUrl;
});
function saveCanvas(){
 if(!image||!sourceFile)return;
 const mime=page==="image-format-converter"?$("outputFormat").value:"image/png",quality=page==="image-format-converter"?Number($("outputQuality").value)/100:.92;
 const finish=blob=>{
  if(!blob){message("This output format is not supported by your browser.");return;}
  const url=URL.createObjectURL(blob),a=document.createElement("a"),ext={"image/png":"png","image/jpeg":"jpg","image/webp":"webp"}[blob.type]||"png";
  a.href=url;a.download=sourceFile.name.replace(/\.[^.]+$/,"")+"-fixertools."+ext;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);message("Your image is ready to download.");
 };
 if(mime==="image/jpeg"){
  const temp=document.createElement("canvas");temp.width=canvas.width;temp.height=canvas.height;const c=temp.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,temp.width,temp.height);c.drawImage(canvas,0,0);temp.toBlob(finish,mime,quality);
 }else canvas.toBlob(finish,mime,quality);
}
const dl=$("downloadImage");if(dl)dl.addEventListener("click",saveCanvas);
const reset=$("resetImage");if(reset)reset.addEventListener("click",()=>{
 rotation=0;flipH=false;flipV=false;
 ["brightness","contrast","saturation"].forEach(id=>{const e=$(id);if(e)e.value=100;});
 ["brightnessValue","contrastValue","saturationValue"].forEach(id=>{const e=$(id);if(e)e.textContent="100%";});
 const gray=$("grayscale");if(gray)gray.checked=false;
 if(page==="image-cropper"&&image){$("cropX").value=0;$("cropY").value=0;$("cropW").value=image.naturalWidth;$("cropH").value=image.naturalHeight;}
 draw();message("Original image restored.");
});
function on(id,event,fn){const e=$(id);if(e)e.addEventListener(event,fn);}
["rotateLeft","rotateRight","flipH","flipV"].forEach(id=>on(id,"click",()=>{
 if(id==="rotateLeft")rotation=(rotation+270)%360;if(id==="rotateRight")rotation=(rotation+90)%360;
 if(id==="flipH")flipH=!flipH;if(id==="flipV")flipV=!flipV;draw();
}));
["cropX","cropY","cropW","cropH","brightness","contrast","saturation","grayscale"].forEach(id=>on(id,"input",()=>{
 if(id==="brightness"||id==="contrast"||id==="saturation"){const out=$(id+"Value");if(out)out.textContent=$(id).value+"%";}draw();
}));
if(page==="image-color-picker"){
 canvas.addEventListener("click",e=>{
  const r=canvas.getBoundingClientRect(),x=Math.max(0,Math.min(canvas.width-1,Math.floor((e.clientX-r.left)*canvas.width/r.width))),y=Math.max(0,Math.min(canvas.height-1,Math.floor((e.clientY-r.top)*canvas.height/r.height))),p=ctx.getImageData(x,y,1,1).data;
  $("pickedHex").value="#"+[p[0],p[1],p[2]].map(v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();$("pickedRgb").value="rgb("+p[0]+", "+p[1]+", "+p[2]+")";
 });
 on("copyColor","click",()=>clipboard($("pickedHex").value));
}
if(page==="image-to-base64"){
 let mode="data";
 function encode(){if(!sourceFile)return message("Choose an image first.");const reader=new FileReader();reader.onload=()=>{$("base64Output").value=mode==="data"?String(reader.result):String(reader.result).split(",")[1];message("Image encoded successfully.");};reader.onerror=()=>message("The image could not be encoded.");reader.readAsDataURL(sourceFile);}
 on("base64Data","click",()=>{mode="data";encode();});on("base64Raw","click",()=>{mode="raw";encode();});on("copyBase64","click",()=>clipboard($("base64Output").value));
}
if(page==="image-palette-extractor")on("extractPalette","click",()=>{
 if(!image)return message("Choose an image first.");
 try{
  const temp=document.createElement("canvas"),tctx=temp.getContext("2d");temp.width=64;temp.height=Math.max(1,Math.round(64*image.naturalHeight/image.naturalWidth));tctx.drawImage(image,0,0,temp.width,temp.height);
  const data=tctx.getImageData(0,0,temp.width,temp.height).data,bins=new Map();
  for(let i=0;i<data.length;i+=16){if(data[i+3]<100)continue;const key=[0,1,2].map(j=>Math.min(255,Math.round(data[i+j]/32)*32)).join(",");bins.set(key,(bins.get(key)||0)+1);}
  const result=$("paletteResult");result.replaceChildren();
  [...bins.entries()].sort((a,b)=>b[1]-a[1]).slice(0,Number($("paletteCount").value)).forEach(([key])=>{
   const hex="#"+key.split(",").map(v=>Number(v).toString(16).padStart(2,"0")).join("").toUpperCase(),item=document.createElement("div");item.className="palette-swatch";
   const swatch=document.createElement("span");swatch.className="palette-color";swatch.style.backgroundColor=hex;
   const value=document.createElement("code");value.textContent=hex;
   const copy=document.createElement("button");copy.className="secondary";copy.type="button";copy.textContent="Copy";copy.addEventListener("click",()=>clipboard(hex));item.append(swatch,value,copy);result.append(item);
  });message("Palette extracted. Select Copy to copy a HEX value.");
 }catch(e){message("The palette could not be extracted from this image.");}
});
on("outputQuality","input",()=>{$("qualityValue").textContent=$("outputQuality").value+"%";});
window.addEventListener("beforeunload",()=>{if(objectUrl)URL.revokeObjectURL(objectUrl);});
})();