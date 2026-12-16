(()=>{"use strict";
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,"0");
const localISO=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const addDays=(iso,n)=>{const d=new Date(iso+"T00:00:00");d.setDate(d.getDate()+n);return localISO(d);};
const fmtDate=iso=>{if(!iso)return "—";const d=new Date(iso+"T00:00:00");return isNaN(d)?"—":d.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=id=>$("#"+id)?.value?.trim()||"";
const num=v=>Math.max(0,Number(v)||0);
const FIELDS=["currency","documentType","issueDate","terms","dueDate","invoiceNo","poNumber","vatNumber","taxRate","fromDetails","billTo","memo","brandColor","signatureName","signatureFont","amountPaid"];
const KEY="fixertools.invoice.draft.v1";
const state={items:[],logo:null,logoRatio:1,coverImage:null,coverPdf:null,cover:"none",discount:false,discountValue:0,discountType:"percent"};
let noSave=false,saveTimer=0;

/* ---------- currency ---------- */
const codes=(()=>{try{return Intl.supportedValuesOf("currency");}catch(e){return ["AED","AFN","ALL","AMD","ARS","AUD","BDT","BHD","BRL","CAD","CHF","CNY","EUR","GBP","HKD","IDR","INR","IQD","IRR","JPY","KES","KWD","LKR","MAD","MXN","MYR","NGN","NOK","NPR","NZD","OMR","PHP","PKR","PLN","QAR","RUB","SAR","SEK","SGD","THB","TRY","TWD","UAH","USD","VND","ZAR"];}})();
let names;try{names=new Intl.DisplayNames(["en"],{type:"currency"});}catch(e){names={of:c=>c};}
const currency=$("#currency");
function makeOpt(code){const o=document.createElement("option");o.value=code;let sym;try{sym=new Intl.NumberFormat("en",{style:"currency",currency:code,currencyDisplay:"narrowSymbol"}).formatToParts(0).find(p=>p.type==="currency")?.value||code;}catch(e){sym=code;}let name;try{name=names.of(code)||code;}catch(e){name=code;}o.textContent=name+" ("+code+" · "+sym+")";return o;}
(()=>{const popular=["USD","EUR","GBP","INR","AED","PKR","BDT","CAD","AUD","SGD","SAR","JPY"].filter(c=>codes.includes(c));const g1=document.createElement("optgroup");g1.label="Popular";popular.forEach(c=>g1.append(makeOpt(c)));const g2=document.createElement("optgroup");g2.label="All currencies";codes.slice().sort().forEach(c=>g2.append(makeOpt(c)));currency.append(g1,g2);})();
(()=>{let region="";try{region=new Intl.Locale(navigator.language||"en-US").region||"";}catch(e){}const guess={IN:"INR",PK:"PKR",BD:"BDT",AE:"AED",GB:"GBP",SA:"SAR",CA:"CAD",AU:"AUD",SG:"SGD",JP:"JPY"}[region]||"USD";currency.value=guess;if(currency.value!==guess)currency.value="USD";})();
function digits(){try{return new Intl.NumberFormat("en",{style:"currency",currency:currency.value||"USD"}).resolvedOptions().maximumFractionDigits;}catch(e){return 2;}}
const r2=n=>{const f=Math.pow(10,digits());return Math.round(((Number(n)||0)+Number.EPSILON)*f)/f;};
function money(n,display="symbol",locale){const c=currency.value||"USD";try{return new Intl.NumberFormat(locale,{style:"currency",currency:c,currencyDisplay:display}).format(Number(n)||0);}catch(e){return c+" "+(Number(n)||0).toFixed(2);}}
const pdfMoney=n=>money(n,"code","en-US").replace(/[\u00a0\u202f]/g," ");

/* ---------- items & calculations ---------- */
const lineAmt=i=>r2(num(i.qty)*num(i.price));
function pushItem(desc="",qty=1,price=0,taxable=true){state.items.push({id:Date.now()+Math.random(),desc,qty,price,taxable});}
function addItem(desc="",qty=1,price=0,focus=false){pushItem(desc,qty,price);renderItems();if(focus){const rows=document.querySelectorAll(".invoice-item .item-desc");rows[rows.length-1]?.focus();}update();}
function calculations(){
  const subtotal=r2(state.items.reduce((s,i)=>s+lineAmt(i),0));
  const dv=num(state.discountValue);
  const rawDiscount=state.discount?(state.discountType==="percent"?subtotal*Math.min(dv,100)/100:dv):0;
  const discount=r2(Math.min(subtotal,rawDiscount));
  const taxableBase=state.items.reduce((s,i)=>s+(i.taxable?lineAmt(i):0),0);
  const rate=Math.min(100,num(val("taxRate")));
  const taxableAfterDiscount=subtotal?taxableBase*(subtotal-discount)/subtotal:0;
  const tax=r2(taxableAfterDiscount*rate/100);
  const total=r2(subtotal-discount+tax);
  const paid=r2(Math.min(total,num(val("amountPaid"))));
  return {subtotal,discount,tax,total,paid,balance:r2(total-paid),rate};
}
function renderItems(){
  const host=$("#invoiceItems");host.replaceChildren();
  state.items.forEach((item,idx)=>{
    const row=document.createElement("div");row.className="invoice-item";row.dataset.id=item.id;
    const n=idx+1;
    row.innerHTML='<div class="f item-desc-wrap"><label>Item description</label><input class="item-desc" type="text" aria-label="Item '+n+' description" placeholder="Enter an item or service" value="'+esc(item.desc)+'"></div>'
    +'<div class="f"><label>Qty</label><input class="item-qty" type="number" inputmode="decimal" min="0" step="any" aria-label="Item '+n+' quantity" value="'+esc(item.qty)+'"></div>'
    +'<div class="f"><label>Unit price</label><input class="item-price" type="number" inputmode="decimal" min="0" step="any" aria-label="Item '+n+' unit price" value="'+esc(item.price)+'"></div>'
    +'<div class="f item-amt-wrap"><label>Amount</label><div class="line-amount">'+money(lineAmt(item))+'</div></div>'
    +'<button class="item-remove" type="button" aria-label="Remove item '+n+'" title="Remove item">×</button>'
    +'<label class="taxable-line"><input class="item-taxable" type="checkbox" '+(item.taxable?"checked":"")+'> Taxable (uses the tax rate above)</label>';
    row.querySelector(".item-desc").addEventListener("input",e=>{item.desc=e.target.value;update();});
    row.querySelector(".item-qty").addEventListener("input",e=>{item.qty=e.target.value;update();});
    row.querySelector(".item-price").addEventListener("input",e=>{item.price=e.target.value;update();});
    row.querySelector(".item-taxable").addEventListener("change",e=>{item.taxable=e.target.checked;update();});
    row.querySelector(".item-remove").addEventListener("click",()=>{state.items=state.items.filter(x=>x.id!==item.id);if(!state.items.length)pushItem("",1,0);renderItems();update();});
    host.append(row);
  });
}
function totalsHTML(c,cls){
  const isInv=(val("documentType")||"Invoice")==="Invoice";
  return '<div><span>Subtotal</span><b>'+money(c.subtotal)+'</b></div>'
  +(state.discount&&c.discount>0?'<div><span>Discount</span><b>− '+money(c.discount)+'</b></div>':'')
  +(c.rate>0&&c.tax>0?'<div><span>Tax ('+esc(String(c.rate))+'%)</span><b>'+money(c.tax)+'</b></div>':'')
  +'<div class="'+cls+'"><span>Total</span><b>'+money(c.total)+'</b></div>'
  +(isInv&&c.paid>0?'<div><span>Amount paid</span><b>− '+money(c.paid)+'</b></div><div class="balance"><span>Balance due</span><b>'+money(c.balance)+'</b></div>':'');
}

/* ---------- dates ---------- */
function dateProblem(){const a=val("issueDate"),b=val("dueDate");return !!(a&&b&&b<a);}
function applyTerms(){const t=val("terms");if(t==="custom")return;const base=val("issueDate")||localISO(new Date());$("#dueDate").value=addDays(base,+t||0);}
function syncLabels(){
  const isInv=(val("documentType")||"Invoice")==="Invoice";
  $("#dueLabel").textContent=isInv?"Due date":"Valid until";
  $("#termsLabel").textContent=isInv?"Payment terms":"Validity";
  $("#paidField").hidden=!isInv;
  $("#previewDueLabel").textContent=isInv?"Due":"Valid until";
  const w=$("#dateWarning");const bad=dateProblem();w.hidden=!bad;
  w.textContent=isInv?"The due date is before the issue date.":"The valid-until date is before the issue date.";
}

/* ---------- preview ---------- */
function signatureFont(){return {script:'"Brush Script MT", "Segoe Script", cursive',hand:'"Lucida Handwriting", "Comic Sans MS", cursive',classic:'"Times New Roman", serif',casual:'"Comic Sans MS", cursive'}[val("signatureFont")||"script"]||"cursive";}
function safeColor(){const c=val("brandColor");return /^#[0-9a-f]{6}$/i.test(c)?c:"#183b63";}
function renderPreview(){
  const type=val("documentType")||"Invoice",num_=val("invoiceNo")||"001",from=val("fromDetails"),bill=val("billTo"),c=calculations(),col=safeColor();
  const fromLines=from.split("\n"),rest=fromLines.slice(1).join("\n").trim();
  $("#previewDocType").textContent=type.toUpperCase();
  $("#previewNumber").textContent="#"+num_;
  $("#previewIssued").textContent=fmtDate(val("issueDate"));
  $("#previewDue").textContent=fmtDate(val("dueDate"));
  $("#previewFromName").textContent=(fromLines[0].trim()||"Your Business");
  $("#previewFromText").textContent="";
  $("#previewFromAddress").textContent=rest;
  $("#fromBlock").style.visibility=rest?"visible":"hidden";
  $("#previewBillTo").textContent=bill||"Customer name and address";
  $("#previewMemo").textContent=val("memo");
  const signature=val("signatureName"),sb=$("#previewSignature");
  sb.hidden=!signature;$("#previewSignatureText").textContent=signature;$("#previewSignatureText").style.fontFamily=signatureFont();$("#previewSignatureText").style.fontStyle=(val("signatureFont")==="classic"?"italic":"normal");$("#previewSignatureName").textContent=signature;
  $("#previewLogo").hidden=!state.logo;if(state.logo)$("#previewLogo").src=state.logo;
  const extra=[];if(val("poNumber"))extra.push("PO #: "+val("poNumber"));if(val("vatNumber"))extra.push("VAT #: "+val("vatNumber"));$("#previewExtra").textContent=extra.join("   ·   ");
  const body=$("#previewItems");body.replaceChildren();
  state.items.forEach(i=>{const tr=document.createElement("tr");[i.desc||"Item",String(Number(i.qty)||0),money(num(i.price)),money(lineAmt(i))].forEach(t=>{const td=document.createElement("td");td.textContent=t;tr.append(td);});body.append(tr);});
  const tot=$("#previewTotals");tot.className="paper-totals";tot.innerHTML=totalsHTML(c,"total");
  const cover=$("#previewCover");cover.className="paper-cover";cover.style.backgroundImage="";
  if(state.coverImage){cover.classList.add("cover-on","cover-upload");cover.style.backgroundImage="url("+state.coverImage+")";}else if(state.cover!=="none"){cover.classList.add("cover-on","cover-"+state.cover);}
  $("#previewFromName").style.color=col;$("#previewDocType").style.color=col;const t=tot.querySelector(".total");if(t)t.style.color=col;
  $("#editorTotals").innerHTML=totalsHTML(c,"grand");
}
function update(){
  document.querySelectorAll(".invoice-item").forEach(row=>{const i=state.items.find(x=>String(x.id)===row.dataset.id);if(i)row.querySelector(".line-amount").textContent=money(lineAmt(i));});
  syncLabels();renderPreview();save();
}

/* ---------- drafts (stored only in this browser) ---------- */
function save(){
  if(noSave)return;clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>{try{const f={};FIELDS.forEach(id=>f[id]=$("#"+id).value);localStorage.setItem(KEY,JSON.stringify({f,items:state.items.map(({desc,qty,price,taxable})=>({desc,qty,price,taxable})),discount:state.discount,dv:state.discountValue,dt:state.discountType,cover:state.cover,logo:state.logo,lr:state.logoRatio}));}catch(e){}},400);
}
function restore(){
  try{
    const d=JSON.parse(localStorage.getItem(KEY)||"null");if(!d||!d.f)return false;
    FIELDS.forEach(id=>{if(["issueDate","dueDate"].includes(id))return;if(d.f[id]!=null&&$("#"+id)){$("#"+id).value=d.f[id];}});
    if($("#terms").value==="custom")$("#terms").value="14";
    state.items=[];(d.items||[]).forEach(i=>pushItem(i.desc||"",i.qty??1,i.price??0,i.taxable!==false));
    state.discount=!!d.discount;state.discountValue=d.dv||0;state.discountType=d.dt==="fixed"?"fixed":"percent";
    state.cover=d.cover||"none";
    if(typeof d.logo==="string"&&d.logo.startsWith("data:image/")){state.logo=d.logo;state.logoRatio=d.lr||1;$("#logoName").textContent="Saved logo";}
    $("#discountValue").value=state.discountValue;$("#discountType").value=state.discountType;
    $("#discountControls").hidden=!state.discount;$("#addDiscount").hidden=state.discount;
    document.querySelectorAll(".cover-choice").forEach(b=>b.classList.toggle("selected",b.dataset.cover===state.cover));
    return true;
  }catch(e){return false;}
}
const nextNo=s=>{const m=String(s).match(/^(.*?)(\d+)$/);return m?m[1]+String(+m[2]+1).padStart(m[2].length,"0"):s;};

/* ---------- images ---------- */
function setStatus(msg,isError){const n=$("#invoiceStatus");n.textContent=msg;n.classList.toggle("error",!!isError);}
function readImage(file,opt,cb){
  if(!file)return;
  if(file.size>8*1024*1024){setStatus("That image is larger than 8 MB. Please choose a smaller one.",true);return;}
  const reader=new FileReader();
  reader.onerror=()=>setStatus("Could not read that image. Please try another file.",true);
  reader.onload=()=>{const img=new Image();img.onerror=()=>setStatus("That file could not be opened as an image.",true);
    img.onload=()=>{const s=Math.min(1,opt.max/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*s)),h=Math.max(1,Math.round(img.height*s)),cv=document.createElement("canvas");cv.width=w;cv.height=h;const ctx=cv.getContext("2d");if(opt.type==="image/jpeg"){ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);}ctx.drawImage(img,0,0,w,h);cb(cv.toDataURL(opt.type,.88),w,h);setStatus("Your document is generated in your browser. No account is required.");};
    img.src=reader.result;};
  reader.readAsDataURL(file);
}
function cropCover(dataUrl,cb){const img=new Image();img.onload=()=>{const cw=1680,ch=256,cv=document.createElement("canvas");cv.width=cw;cv.height=ch;const ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,cw,ch);const s=Math.max(cw/img.width,ch/img.height),w=img.width*s,h=img.height*s;ctx.drawImage(img,(cw-w)/2,(ch-h)/2,w,h);cb(cv.toDataURL("image/jpeg",.9));};img.src=dataUrl;}

/* ---------- PDF ---------- */
function download(){
  if(!window.jspdf?.jsPDF){setStatus("The PDF library could not be loaded. Check your internet connection and try again.",true);return;}
  const c=calculations();
  if(!state.items.some(i=>lineAmt(i)>0)){setStatus("Add at least one item with a quantity and price before downloading.",true);return;}
  if(dateProblem()){setStatus($("#dateWarning").textContent+" Please fix it before downloading.",true);return;}
  const {jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),left=16,right=194,width=178;
  const type=val("documentType")||"Invoice",isInv=type==="Invoice";
  const hex=safeColor();const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const color=rgb(hex);
  let y=20,inTable=false;
  const line=yy=>{doc.setDrawColor(225,231,238);doc.line(left,yy,right,yy);};
  const textLines=(text,x,yy,max,fs=9)=>{doc.setFontSize(fs);const lines=doc.splitTextToSize(String(text||""),max);doc.text(lines,x,yy);return yy+lines.length*(fs*.48);};
  const drawHead=()=>{doc.setFillColor(241,245,249);doc.rect(left,y-5,width,9,"F");doc.setFont("helvetica","bold");doc.setFontSize(8);doc.setTextColor(40,55,72);doc.text("DESCRIPTION",left+2,y);doc.text("QTY",135,y,{align:"right"});doc.text("PRICE",162,y,{align:"right"});doc.text("AMOUNT",right-2,y,{align:"right"});y+=9;doc.setFont("helvetica","normal");};
  const ensure=h=>{if(y+h>278){doc.addPage();y=20;if(inTable)drawHead();}};
  const coverImg=state.coverPdf||state.coverImage;
  if(coverImg){doc.addImage(coverImg,"JPEG",0,0,210,32);}
  else if(state.cover!=="none"){const p={a:["#142b49","#2c6581"],b:["#1d4ed8","#7dd3fc"],c:["#0f766e","#99f6e4"],d:["#9a3412","#fdba74"],e:["#e2e8f0","#ffffff"]}[state.cover];doc.setFillColor(...rgb(p[0]));doc.rect(0,0,210,32,"F");doc.setFillColor(...rgb(p[1]));doc.rect(155,0,55,32,"F");}
  if(coverImg||state.cover!=="none")y=42;
  /* header: logo + business name (left), document info (right) */
  const fromLines=val("fromDetails").split("\n"),bizName=fromLines[0].trim(),fromRest=fromLines.slice(1).join("\n").trim();
  let hy=y;
  if(state.logo){let w=40,h=w/state.logoRatio;if(h>20){h=20;w=h*state.logoRatio;}try{doc.addImage(state.logo,"PNG",left,y,w,h);}catch(e){}hy=y+h+5;}else{hy=y+5;}
  if(bizName){doc.setFont("helvetica","bold");doc.setFontSize(12);doc.setTextColor(...color);doc.text(doc.splitTextToSize(bizName,100)[0],left,hy);}
  doc.setFont("helvetica","bold");doc.setTextColor(...color);doc.setFontSize(22);doc.text(type.toUpperCase(),right,y+6,{align:"right"});
  doc.setFontSize(10);doc.setTextColor(45,57,70);doc.text("#"+(val("invoiceNo")||"001"),right,y+13,{align:"right"});
  doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(90,103,118);
  doc.text("Issued: "+fmtDate(val("issueDate")),right,y+19,{align:"right"});
  doc.text((isInv?"Due: ":"Valid until: ")+fmtDate(val("dueDate")),right,y+24,{align:"right"});
  y=Math.max(hy+(bizName?3:0),y+24)+10;
  /* parties */
  doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(45,57,70);
  if(fromRest)doc.text("FROM",left,y);
  doc.text("BILL TO",108,y);y+=6;doc.setFont("helvetica","normal");
  const fromEnd=fromRest?textLines(fromRest,left,y,82,9):y;
  const billEnd=val("billTo")?textLines(val("billTo"),108,y,82,9):y;
  y=Math.max(fromEnd,billEnd)+5;
  const extra=[];if(val("poNumber"))extra.push("PO #: "+val("poNumber"));if(val("vatNumber"))extra.push("VAT #: "+val("vatNumber"));
  if(extra.length){doc.setFontSize(8);doc.setTextColor(90,103,118);doc.text(extra.join("     "),left,y);y+=6;}
  line(y);y+=8;
  /* items */
  inTable=true;drawHead();
  state.items.forEach(i=>{if(!(i.desc||lineAmt(i)>0))return;const lines=doc.splitTextToSize(i.desc||"Item",95),h=Math.max(7,lines.length*4.5);ensure(h+2);doc.setFontSize(9);doc.setTextColor(40,52,66);doc.text(lines,left+2,y);doc.text(String(Number(i.qty)||0),135,y,{align:"right"});doc.text(pdfMoney(num(i.price)),162,y,{align:"right"});doc.text(pdfMoney(lineAmt(i)),right-2,y,{align:"right"});y+=h;line(y-3);});
  inTable=false;y+=8;ensure(46);
  /* totals */
  const x=right-72;
  const totalLine=(label,amount,bold=false)=>{doc.setFont("helvetica",bold?"bold":"normal");doc.setFontSize(bold?12:9);doc.setTextColor(...(bold?color:[65,78,91]));doc.text(label,x,y);doc.text(pdfMoney(amount),right-2,y,{align:"right"});y+=bold?9:6;};
  totalLine("Subtotal",c.subtotal);
  if(state.discount&&c.discount>0)totalLine("Discount",-c.discount);
  if(c.rate>0&&c.tax>0)totalLine("Tax ("+c.rate+"%)",c.tax);
  y+=4;line(y-3);y+=4;totalLine("TOTAL",c.total,true);
  if(isInv&&c.paid>0){totalLine("Amount paid",-c.paid);totalLine("BALANCE DUE",c.balance,true);}
  y+=5;
  /* memo */
  if(val("memo")){ensure(18);doc.setFont("helvetica","bold");doc.setFontSize(9);doc.setTextColor(40,52,66);doc.text("MEMO",left,y);y+=5;doc.setFont("helvetica","normal");y=textLines(val("memo"),left,y,width,9)+3;}
  /* signature */
  if(val("signatureName")){
    ensure(34);doc.setFont("helvetica","bold");doc.setFontSize(7);doc.setTextColor(110,120,130);doc.text("AUTHORIZED SIGNATURE",left,y);y+=5;
    const cv=document.createElement("canvas");cv.width=900;cv.height=170;const ctx=cv.getContext("2d");ctx.clearRect(0,0,900,170);
    const fm={script:'"Brush Script MT", "Segoe Script", cursive',hand:'"Lucida Handwriting", "Comic Sans MS", cursive',classic:'"Times New Roman", serif',casual:'"Comic Sans MS", cursive'};
    ctx.fillStyle=hex;ctx.font=(val("signatureFont")==="classic"?"italic ":"")+"110px "+(fm[val("signatureFont")]||"cursive");ctx.textBaseline="middle";ctx.fillText(val("signatureName"),18,88,860);
    doc.addImage(cv.toDataURL("image/png"),"PNG",left,y,Math.min(78,Math.max(42,val("signatureName").length*4.5)),15);y+=21;
    doc.setDrawColor(174,185,197);doc.line(left,y,right-105,y);y+=6;doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(90,103,118);doc.text(val("signatureName"),left,y);y+=5;
  }
  /* page numbers */
  const pages=doc.getNumberOfPages();
  if(pages>1){for(let p=1;p<=pages;p++){doc.setPage(p);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(140,150,160);doc.text("Page "+p+" of "+pages,105,290,{align:"center"});}}
  doc.save(type.toLowerCase()+"-"+(val("invoiceNo")||"001").replace(/[^a-z0-9_-]/gi,"-")+".pdf");
  setStatus("Your PDF has been downloaded successfully.");
}

/* ---------- wiring ---------- */
function onField(e){
  const id=e.target.id;
  if(id==="terms")applyTerms();
  else if(id==="issueDate"){if(val("terms")!=="custom")applyTerms();}
  else if(id==="dueDate"){$("#terms").value="custom";}
  update();
}
FIELDS.forEach(id=>{const el=$("#"+id);el.addEventListener("input",onField);el.addEventListener("change",onField);});
$("#addItem").addEventListener("click",()=>addItem("",1,0,true));
$("#addDiscount").addEventListener("click",()=>{state.discount=true;$("#discountControls").hidden=false;$("#addDiscount").hidden=true;$("#discountValue").focus();update();});
$("#removeDiscount").addEventListener("click",()=>{state.discount=false;state.discountValue=0;$("#discountValue").value=0;$("#discountControls").hidden=true;$("#addDiscount").hidden=false;update();});
$("#discountValue").addEventListener("input",e=>{state.discountValue=e.target.value;update();});
$("#discountType").addEventListener("change",e=>{state.discountType=e.target.value;update();});
$("#downloadInvoice").addEventListener("click",download);
$("#logoUpload").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;readImage(f,{max:600,type:"image/png"},(data,w,h)=>{state.logo=data;state.logoRatio=w/h;$("#logoName").textContent=f.name;update();});});
$("#coverUpload").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;readImage(f,{max:1800,type:"image/jpeg"},data=>{state.coverImage=data;state.coverPdf=null;state.cover="none";$("#coverName").textContent=f.name;document.querySelectorAll(".cover-choice").forEach(b=>b.classList.remove("selected"));cropCover(data,p=>{state.coverPdf=p;});update();});});
$("#coverChoices").addEventListener("click",e=>{const b=e.target.closest("[data-cover]");if(!b)return;state.cover=b.dataset.cover;state.coverImage=null;state.coverPdf=null;$("#coverUpload").value="";$("#coverName").textContent="No file chosen";document.querySelectorAll(".cover-choice").forEach(x=>x.classList.toggle("selected",x===b));update();});
$("#clearBranding").addEventListener("click",()=>{state.logo=null;state.coverImage=null;state.coverPdf=null;state.cover="none";$("#logoUpload").value="";$("#coverUpload").value="";$("#logoName").textContent="No file chosen";$("#coverName").textContent="No file chosen";$("#brandColor").value="#183b63";document.querySelectorAll(".cover-choice").forEach(b=>b.classList.toggle("selected",b.dataset.cover==="none"));update();});
$("#newDoc").addEventListener("click",()=>{
  if(!window.confirm("Start a new document? Your business details, branding and settings are kept; items and customer details are cleared."))return;
  state.items=[];pushItem("",1,0);state.discount=false;state.discountValue=0;$("#discountValue").value=0;$("#discountControls").hidden=true;$("#addDiscount").hidden=false;
  $("#billTo").value="";$("#poNumber").value="";$("#amountPaid").value="";$("#invoiceNo").value=nextNo(val("invoiceNo")||"001");
  $("#issueDate").value=localISO(new Date());if($("#terms").value==="custom")$("#terms").value="14";applyTerms();
  renderItems();update();setStatus("New document ready. The document number was increased by one.");
});
$("#clearAll").addEventListener("click",()=>{
  if(!window.confirm("Clear everything, including the saved draft in this browser?"))return;
  noSave=true;clearTimeout(saveTimer);try{localStorage.removeItem(KEY);}catch(e){}location.reload();
});
const menu=$("#menuBtn"),nav=$("#navlinks");if(menu&&nav)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
$("#year").textContent=new Date().getFullYear();

/* ---------- init ---------- */
$("#issueDate").value=localISO(new Date());
const restored=restore();
if(!state.items.length)pushItem(restored?"":"Service",1,restored?0:100);
applyTerms();renderItems();update();
if(restored)setStatus("Your last draft was restored from this browser. Use “Start new” for a fresh document.");
})();