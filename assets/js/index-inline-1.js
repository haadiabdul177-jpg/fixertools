(function(){
  const $=id=>document.getElementById(id), topIn=$('toolSearch'),results=$('results'),grid=$('toolGrid');
  const safeRead=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback}catch(_){return fallback}};
  let TOOLS=[],q='',activeFilter='All',idx=-1,view='all';
  let recent=safeRead('fixertools:recent',[]);
  const OTHER='Other Tools';
  const iconPaths={
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    percent:'<path d="m19 5-14 14M7 7h.01M17 17h.01"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
    tag:'<path d="M20 13 11 22l-9-9V2h11l9 9a1.4 1.4 0 0 1-2 2Z"/><circle cx="7.5" cy="7.5" r="1"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    scale:'<path d="M12 3v18M5 7h14M7 7l-3 7h6L7 7Zm10 0-3 7h6l-3-7ZM5 21h14"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
    text:'<path d="M4 7V4h16v3M12 4v16M8 20h8"/>',
    lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
    qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v2M17 20h4M20 18v3"/>',
    braces:'<path d="M8 4H6a2 2 0 0 0-2 2v3a3 3 0 0 1-2 3 3 3 0 0 1 2 3v3a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v3a3 3 0 0 0 2 3 3 3 0 0 0-2 3v3a2 2 0 0 1-2 2h-2"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.1 8.1 12.8 12.8M14 6l-3 3 9-7"/>',
    spark:'<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3ZM19 16l1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z"/>',
    arrow:'<path d="M7 17 17 7M7 7h10v10"/>'
  };
  function iconFor(id,category){
    if(/age|days-between/.test(id))return 'calendar';
    if(/percentage|discount|gst/.test(id))return 'percent';
    if(/tip/.test(id))return 'tag';
    if(/time/.test(id))return 'clock';
    if(/bmi/.test(id))return 'scale';
    if(/pdf/.test(id))return 'file';
    if(/word|text|case|spaces|duplicate/.test(id))return 'text';
    if(/password/.test(id))return 'lock';
    if(/qr/.test(id))return 'qr';
    if(/json/.test(id))return 'braces';
    if(/image|youtube/.test(id))return 'image';
    if(/volume/.test(id))return 'scale';
    return category==='Image Tools'?'image':category==='Developer Tools'?'braces':'spark';
  }
  function icon(name){return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(iconPaths[name]||iconPaths.spark)+'</svg>'}
  function makeCard(t){
    const shell=document.createElement('article');shell.className='tool-card-wrap';
    const a=document.createElement('a');a.className='tool-card';a.dataset.category=t.cat;a.href=t.href;
    const i=document.createElement('span');i.className='tool-icon';i.innerHTML=icon(iconFor(t.id,t.cat));
    const h=document.createElement('h3');h.textContent=t.name;
    const p=document.createElement('p');p.textContent=t.desc;
    const l=document.createElement('span');l.className='tool-link';l.innerHTML='Use tool <span aria-hidden="true">→</span>';
    a.append(i,h,p,l);
    a.addEventListener('click',()=>recordRecent(t.id));
    shell.append(a);t.el=shell;t.link=a;return shell;
  }
  function recordRecent(id){recent=[id,...recent.filter(x=>x!==id)].slice(0,8);try{localStorage.setItem('fixertools:recent',JSON.stringify(recent))}catch(_){}}
  function fromData(d){
    if(!d||!Array.isArray(d.tools)||!Array.isArray(d.categories))return null;
    const names=d.categories.map(c=>c&&c.name).filter(Boolean),seenId=new Set(),seenUrl=new Set(),list=[];
    d.tools.forEach(x=>{
      if(!x||x.status!=='active'||!x.id||!x.name||typeof x.url!=='string'||x.url.charAt(0)!=='/')return;
      if(seenId.has(x.id)||seenUrl.has(x.url))return;seenId.add(x.id);seenUrl.add(x.url);
      const t={id:x.id,href:x.url,name:String(x.name),desc:String(x.description||''),cat:names.includes(x.category)?x.category:OTHER,keywords:Array.isArray(x.keywords)?x.keywords.map(String):[]};
      t.el=makeCard(t);list.push(t);
    });return list.length?{list,names}:null;
  }
  function fromPage(){return [...grid.querySelectorAll('.tool-card')].map(a=>({id:a.getAttribute('href').replace(/^\//,''),el:a.closest('.tool-card-wrap')||a,link:a,href:a.getAttribute('href'),name:a.querySelector('h3').textContent,desc:a.querySelector('p').textContent,cat:a.dataset.category,keywords:[]}))}
  const tokens=t=>t.tok||(t.tok=(t.name+' '+t.desc+' '+t.cat+' '+t.keywords.join(' ')).toLowerCase().split(/[^a-z0-9]+/));
  const match=t=>q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>tokens(t).some(x=>x.startsWith(w)));
  function row(t){const a=document.createElement('a');a.className='ritem';a.href=t.href;a.setAttribute('role','option');const i=document.createElement('span');i.className='ri';i.innerHTML=icon(iconFor(t.id,t.cat));const m=document.createElement('span'),b=document.createElement('b'),s=document.createElement('small');b.textContent=t.name;s.textContent=t.desc;m.append(b,s);const c=document.createElement('span');c.className='rcat';c.textContent=t.cat;a.append(i,m,c);a.addEventListener('click',()=>recordRecent(t.id));return a}
  function fill(box,list){box.replaceChildren();if(!list.length){const d=document.createElement('div');d.className='rempty';d.textContent='No tools found. Try another word.';box.append(d);return}list.forEach(t=>box.append(row(t)))}
  const filterButtons=()=>[...document.querySelectorAll('.filter')];
  function render(){
    const found=TOOLS.filter(match);idx=-1;fill(results,found);
    let visible=TOOLS.filter(t=>(activeFilter==='All'||t.cat===activeFilter)&&match(t));
    if(view==='recent')visible=visible.filter(t=>recent.includes(t.id)).sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
    grid.replaceChildren(...visible.map(t=>t.el));
    $('emptyState').style.display=visible.length?'none':'block';
    $('emptyState').textContent=view==='recent'?'Your recently used tools will appear here.':'No tools found. Try another search.';
  }
  function setFilter(f){if(!filterButtons().some(b=>b.dataset.filter===f))f='All';activeFilter=f;view='all';document.querySelectorAll('.library-view').forEach(b=>{const on=b.dataset.view==='all';b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});filterButtons().forEach(b=>{const on=b.dataset.filter===f;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});render()}
  function setQ(v){q=v.trim();render()}
  const showRes=on=>results.classList.toggle('show',on);
  function start(){
    const built=fromData(window.FIXERTOOLS);
    if(built){
      TOOLS=built.list;const wrap=document.querySelector('.filters');wrap.replaceChildren();
      [['All','All tools']].concat(built.names.filter(n=>TOOLS.some(t=>t.cat===n)).map(n=>[n,n])).forEach(([k,label])=>{const b=document.createElement('button');b.type='button';b.className='filter';b.dataset.filter=k;b.textContent=label;b.addEventListener('click',()=>setFilter(k));wrap.append(b)});
      topIn.placeholder='Search '+TOOLS.length+' tools: age, QR, JSON, BMI, PDF...';
    }else TOOLS=fromPage();
    document.querySelectorAll('[data-jump]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();if(topIn)topIn.value='';q='';showRes(false);setFilter(link.dataset.jump);$('tools').scrollIntoView({behavior:'smooth',block:'start'});}));
    document.querySelectorAll('[data-count]').forEach(el=>{const k=el.dataset.count,n=TOOLS.filter(t=>t.cat===k).length;el.textContent=n+(n===1?' tool':' tools')});
    document.querySelectorAll('.feature').forEach(el=>{const n=TOOLS.filter(t=>t.cat===el.dataset.jump).length;el.hidden=n===0;const count=el.querySelector('[data-count]');if(count)count.textContent=n+(n===1?' tool':' tools')});
    setFilter('All');
    document.querySelectorAll('.library-view').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;document.querySelectorAll('.library-view').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});render()}));
  }
  topIn.addEventListener('input',()=>{setQ(topIn.value);showRes(!!q)});topIn.addEventListener('focus',()=>showRes(!!q));
  document.addEventListener('click',e=>{if(!e.target.closest('.sbox'))showRes(false)});
  topIn.addEventListener('keydown',e=>{const items=[...results.querySelectorAll('.ritem')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!q)return;showRes(true);if(!items.length)return;idx=(idx+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items.forEach((x,i)=>x.classList.toggle('active',i===idx));items[idx].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'){const t=items[idx]||items[0];if(t&&t.href)location.href=t.getAttribute('href')}else if(e.key==='Escape'){showRes(false);topIn.blur()}});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();topIn.focus()}});
  // Normalize legacy homepage fragments so stale/duplicated controls cannot reappear.
  function normalizeHomepage(){
    const chipNavs=[...document.querySelectorAll('.hero-copy > .hero-tool-chips, .hero-copy > .hero-chips')];
    chipNavs.slice(1).forEach(node=>node.remove());
    if(chipNavs[0]){
      const seen=new Set();
      [...chipNavs[0].querySelectorAll('a')].forEach(link=>{
        const key=link.getAttribute('href')||link.textContent.trim();
        if(seen.has(key))link.remove();else seen.add(key);
      });
    }
    document.querySelectorAll('.theme-toggle').forEach(node=>node.remove());
    document.querySelectorAll('button').forEach(node=>{
      if(node.textContent.trim()==='◐')node.remove();
    });
    document.documentElement.dataset.theme='light';
  }
  normalizeHomepage();
  const menuBtn=$('menuBtn'),sidebar=$('sidebar');
  function openSide(on){document.body.classList.toggle('side-open',on);sidebar.setAttribute('aria-hidden',String(!on));menuBtn.setAttribute('aria-expanded',String(on));if(!on)menuBtn.focus()}
  menuBtn.addEventListener('click',()=>openSide(true));$('sideClose').addEventListener('click',()=>openSide(false));$('overlay').addEventListener('click',()=>openSide(false));sidebar.addEventListener('click',e=>{if(e.target.closest('a'))openSide(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('side-open'))openSide(false)});
  document.documentElement.dataset.theme='light';
  $('year').textContent=new Date().getFullYear();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* Load one Adsterra Popunder on the homepage. */
(function(){
  if (window.__fixerToolsPopunderLoader) return;
  window.__fixerToolsPopunderLoader = true;
  var script = document.createElement("script");
  script.setAttribute("data-cfasync", "false");
  script.src = "https://abscloud.org/1/a580bd7e895a0c8e831f2c818015f199";
  document.head.appendChild(script);
})();

/* Load the shared Adsterra Native Banner on this non-legal page. */
(function(){
  if (window.__fixerToolsNativeBannerLoader) return;
  window.__fixerToolsNativeBannerLoader = true;
  var load = function(){
    if (document.querySelector(".ft-native-ad")) return;
    var script = document.createElement("script");
    script.src = "/assets/js/native-banner.js?v=20261219native2";
    script.async = true;
    document.head.appendChild(script);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load, {once:true});
  else load();
})();

/* Load Adsterra Social Bar at the end of the page body. */
(function(){
  if (window.__fixerToolsSocialBarLoader) return;
  window.__fixerToolsSocialBarLoader = true;
  var load = function(){
    if (document.querySelector('script[src="https://bauval.org/14/aab1a3cf789fd215a772fd0605ecce65"]')) return;
    var script = document.createElement("script");
    script.setAttribute("data-cfasync", "false");
    script.src = "https://bauval.org/14/aab1a3cf789fd215a772fd0605ecce65";
    document.body.appendChild(script);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load, {once:true});
  else load();
})();
