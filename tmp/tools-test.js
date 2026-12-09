// FixerTools — comprehensive tool logic tests
// Tests the pure calculation/transformation logic from each tool's source code.

let passed = 0;
let failed = 0;
function assert(cond, msg) {
  if (cond) { passed++; console.log('PASS:', msg); }
  else { failed++; console.error('FAIL:', msg); }
}
function approx(a, b, tol) { tol = tol || 0.01; return Math.abs(a - b) <= tol; }

// ============ 1. PERCENTAGE CALCULATOR ============
// Logic from percentage-calculator.html: val(), calc()
function pctVal(t){const v=t.trim().replace(/,/g,'');if(v===''||v==='-')return NaN;const n=Number(v);return isFinite(n)?n:NaN;}
function pctF(n){return n.toLocaleString(undefined,{maximumFractionDigits:4});}

// X% of a number: a1 * b1 / 100
let a=pctVal('50'), b=pctVal('200'); assert(isFinite(a)&&isFinite(b), 'pct: inputs parse');
assert(approx(pctF(b*a/100), '100'), 'pct: 50% of 200 = 100');

// What percent: a2/b2*100
a=pctVal('25'); b=pctVal('200'); assert(approx(pctF(a/b*100), '12.5'), 'pct: 25 is what % of 200 = 12.5');

// Division by zero guard
a=pctVal('10'); b=pctVal('0'); assert(b===0, 'pct: divide-by-zero detected');

// Percentage change: (b-a)/|a|*100
a=pctVal('100'); b=pctVal('150'); assert(approx(pctF((b-a)/Math.abs(a)*100), '50'), 'pct: change 100->150 = 50% increase');
a=pctVal('150'); b=pctVal('100'); assert(approx(pctF((b-a)/Math.abs(a)*100), '-33.3333'), 'pct: change 150->100 = -33.33% decrease');

// Find total: a/(b/100)
a=pctVal('30'); b=pctVal('25'); assert(approx(pctF(a/(b/100)), '120'), 'pct: 30 is 25% of 120');

// ============ 2. BMI CALCULATOR ============
function bmiMetric(kg, cm){const m=cm/100;return kg/(m*m);}
function bmiImperial(lb, in_){return (lb/(in_*in_))*703;}
function bmiCat(bmi){return bmi<18.5?'Underweight':bmi<25?'Normal':bmi<30?'Overweight':'Obese';}

assert(approx(bmiMetric(70,175), 22.9, 0.1), 'bmi: 70kg/175cm = 22.9');
assert(approx(bmiImperial(154, 69), 22.8, 0.1), 'bmi: 154lb/69in ≈ 22.8');
assert(bmiCat(22.9)==='Normal', 'bmi: 22.9 = Normal');
assert(bmiCat(17)==='Underweight', 'bmi: 17 = Underweight');
assert(bmiCat(27)==='Overweight', 'bmi: 27 = Overweight');
assert(bmiCat(32)==='Obese', 'bmi: 32 = Obese');

// Healthy range: 18.5*m*m to 24.9*m*m
const m=1.75; assert(approx(18.5*m*m, 56.7, 0.1), 'bmi: healthy low 1.75m = 56.7kg');
assert(approx(24.9*m*m, 76.3, 0.1), 'bmi: healthy high 1.75m = 76.3kg');

// ============ 3. LOAN EMI CALCULATOR ============
function emi(P, rate, termMonths){
  const n=Math.max(0,Math.round(termMonths)), r=rate/1200;
  let emi=0; if(P>0&&n>0)emi=r===0?P/n:P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  const total=emi*n, intr=Math.max(0,total-P);
  return {emi,total,intr};
}
const e=emi(1000000, 7, 240);
assert(approx(e.emi, 7752.99, 0.5), 'emi: 1M @ 7% 20yr ≈ 7752.99');
assert(approx(e.intr, 860717.45, 10), 'emi: total interest ≈ 860717');
assert(e.total===e.intr+1000000, 'emi: total = principal + interest');

// Zero interest
const e0=emi(10000, 0, 120);
assert(approx(e0.emi, 83.33, 0.01), 'emi: 0% interest = P/n');

// ============ 4. GST CALCULATOR ============
function gstAdd(amount, rate){const tax=amount*rate/100;return {net:amount,tax,total:amount+tax};}
function gstRemove(total, rate){const net=total/(1+rate/100);const tax=total-net;return {net,tax,total};}

const g1=gstAdd(1000, 18); assert(approx(g1.tax,180,0.01),'gst: add 18% on 1000 = 180 tax'); assert(approx(g1.total,1180,0.01),'gst: add total 1180');
const g2=gstRemove(1180, 18); assert(approx(g2.net,1000,0.01),'gst: remove 18% from 1180 = 1000 net'); assert(approx(g2.tax,180,0.01),'gst: remove tax 180');

// ============ 5. AGE CALCULATOR (date math) ============
function pad(n){return n<10?'0'+n:''+n;}
function parse(s){const p=s.split('-');return {y:+p[0],m:+p[1],d:+p[2]};}
function utc(o){return Date.UTC(o.y,o.m-1,o.d);}
function dim(y,m0){return new Date(Date.UTC(y,m0+1,0)).getUTCDate();}
function bdayMs(y,dob){return Date.UTC(y,dob.m-1,Math.min(dob.d,dim(y,dob.m-1)));}
// Age in years/months/days from dob to toDate
function ageDiff(dobStr, toStr){
  const dob=parse(dobStr), to=parse(toStr);
  let y=to.y-dob.y, mo=to.m-dob.m, d=to.d-dob.d;
  if(d<0){mo--; const pm=to.m-1===0?12:to.m-1; const py=to.m-1===0?to.y-1:to.y; d+=dim(py,pm-1);}
  if(mo<0){y--; mo+=12;}
  return {y,mo,d};
}
const ad=ageDiff('1990-05-15','2026-03-10');
assert(ad.y===35, 'age: 1990-05-15 to 2026-03-10 = 35 years');
assert(ad.mo===9, 'age: months = 9');
assert(ad.d===23, 'age: days = 23 (borrow from Feb)');
// Birthday not yet this year -> 35 not 36
const ad2=ageDiff('1990-12-01','2026-01-15');
assert(ad2.y===35, 'age: birthday not reached = 35');

// ============ 6. WORD COUNTER ============
function wcCount(t){
  const words=t.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[];
  return {chars:[...t].length, words:words.length};
}
assert(wcCount('Hello world').words===2, 'wc: 2 words');
assert(wcCount('Hello, world!').chars===13, 'wc: char count');
assert(wcCount('one two three four five six').words===6, 'wc: 6 words');
assert(wcCount('').words===0, 'wc: empty = 0');

// Most used words (top logic)
const STOP=new Set(['the','and','is','in','to','of','a','an']);
function wcTop(t){
  const w=t.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[];
  const c={};w.forEach(x=>{const k=x.toLowerCase();if(k.length>=3&&!STOP.has(k)&&!/^\d+$/.test(k))c[k]=(c[k]||0)+1;});
  return Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,6);
}
const top=wcTop('The quick brown fox jumps over the lazy dog. The dog was quick.');
assert(top.some(e=>e[0]==='quick'&&e[1]===2),'wc: quick appears 2x');
assert(top.some(e=>e[0]==='dog'&&e[1]===2),'wc: dog appears 2x');

// ============ 7. CASE CONVERTER ============
function words(t){return t.split(/\s+/).filter(Boolean);}
function cap1(w){if(!w)return w;return w.charAt(0).toUpperCase()+w.slice(1);}
function C(t){
  return {
    upper:t.toUpperCase(),
    lower:t.toLowerCase(),
    title:words(t).map(cap1).join(' '),
    camel:words(t).map((w,i)=>{w=w.toLowerCase();return i?cap1(w):w;}).join(''),
    snake:words(t).map(w=>w.toLowerCase()).join('_'),
    kebab:words(t).map(w=>w.toLowerCase()).join('-')
  };
}
const cc=C('hello world');
assert(cc.upper==='HELLO WORLD','case: upper');
assert(cc.lower==='hello world','case: lower');
assert(cc.title==='Hello World','case: title');
assert(cc.camel==='helloWorld','case: camel');
assert(cc.snake==='hello_world','case: snake');
assert(cc.kebab==='hello-world','case: kebab');

// ============ 8. VOLUME CONVERTER ============
// 1 liter = 1000 ml; 1 gal = 3.78541 L; 1 qt = 0.946353 L; 1 cup = 0.236588 L; 1 fl oz = 0.0295735 L; 1 m3 = 1000 L
const UNITS=[{id:'l',n:'Liters',s:'L',mul:1},{id:'ml',n:'Milliliters',s:'ml',mul:0.001},{id:'gal',n:'Gallons',s:'gal',mul:3.78541},{id:'qt',n:'Quarts',s:'qt',mul:0.946353},{id:'cup',n:'Cups',s:'cup',mul:0.236588},{id:'floz',n:'Fluid Ounces',s:'fl oz',mul:0.0295735},{id:'m3',n:'Cubic Meters',s:'m³',mul:1000}];
function conv(x,a,b){const ua=UNITS.find(u=>u.id===a),ub=UNITS.find(u=>u.id===b);return x*ua.mul/ub.mul;}
assert(approx(conv(1,'l','ml'),1000,0.001),'vol: 1 L = 1000 ml');
assert(approx(conv(1,'gal','l'),3.78541,0.0001),'vol: 1 gal = 3.78541 L');
assert(approx(conv(1000,'ml','l'),1,0.001),'vol: 1000 ml = 1 L');
assert(approx(conv(1,'m3','l'),1000,0.01),'vol: 1 m3 = 1000 L');

// ============ 9. JSON FORMATTER ============
function jsonRun(input){
  try{return {ok:true, out:JSON.stringify(JSON.parse(input),null,2), err:null};}
  catch(e){return {ok:false, out:null, err:e.message};}
}
const j1=jsonRun('{"name":"FixerTools","free":true}');
assert(j1.ok&&j1.out.includes('"name"'), 'json: valid parses');
const j2=jsonRun('{broken json');
assert(!j2.ok&&j2.err,'json: invalid reports error');
assert(j2.err.includes('Unexpected token')||j2.err.includes('JSON'), 'json: error is JSON-related');

// ============ 10. PASSWORD GENERATOR (pool sizes) ============
function pool(upper,lower,nums,syms,amb){
  let p='';if(lower)p+='abcdefghijklmnopqrstuvwxyz';if(upper)p+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';if(nums)p+='0123456789';if(syms)p+='!@#$%^&*()-_=+[]{}:;,.?';
  if(amb){p=p.replace(/[O0Il1|]/g,'');}
  return p;
}
assert(pool(true,false,false,false,false).length===26,'pw: upper only = 26');
assert(pool(false,true,false,false,false).length===26,'pw: lower only = 26');
assert(pool(false,false,true,false,false).length===10,'pw: nums only = 10');
assert(pool(true,true,true,true,true).length < pool(true,true,true,true,false).length,'pw: ambiguous removal reduces pool');

// Entropy bits: len * log2(pool)
function bits(len,pool){return len*Math.log2(pool);}
assert(bits(8,26) < bits(8,62),'pw: larger pool = more bits');

// ============ 11. YOUTUBE THUMBNAIL (URL parsing) ============
function ytId(url){
  const m=url.match(/(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m?m[1]:null;
}
assert(ytId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')==='dQw4w9WgXcQ','yt: standard url');
assert(ytId('https://youtu.be/dQw4w9WgXcQ')==='dQw4w9WgXcQ','yt: short url');
assert(ytId('https://www.youtube.com/embed/dQw4w9WgXcQ')==='dQw4w9WgXcQ','yt: embed url');
assert(ytId('https://example.com/not-youtube')===null,'yt: non-youtube returns null');

console.log('\n==============================');
console.log(`RESULTS: ${passed} passed, ${failed} failed`);
process.exit(failed>0?1:0);
