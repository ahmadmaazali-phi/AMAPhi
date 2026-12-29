'use strict';
const labels=Object.fromEntries(DOMAINS.map(d=>[d[0],d[1]]));
Object.assign(labels,{home:'Home',journal:'Journal',atlas:'Atlas',timeline:'Timeline',labs:'Labs',learn:'Academy',institute:'Institute',saved:'My Atlas',sources:'Visual sources & evidence'});
const pages=[...document.querySelectorAll('main#main > [data-page]')], pageBy=new Map(pages.map(p=>[p.dataset.page,p]));
let current='home',currentSection='',lastProgress=0;
function readStore(key,fallback){try{return JSON.parse(localStorage.getItem('phi-vnext-'+key))??fallback}catch{return fallback}}
function writeStore(key,val){try{localStorage.setItem('phi-vnext-'+key,JSON.stringify(val));return true}catch{return false}}
let saves=readStore('saved',[]),recent=readStore('recent',{}),pathActive=readStore('path',null);
if(!Array.isArray(saves))saves=[];if(!recent||typeof recent!=='object')recent={};
function create(tag,text,cl){const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cl)el.className=cl;return el}
function link(to,text,cl='v-link'){const a=create('a',text,cl+' route-link');a.href='#'+to;a.dataset.route=to;return a}
function button(text,cl='v-btn v-outline'){const b=create('button',text,cl);b.type='button';return b}
function parseRoute(value){let raw=String(value||'home').replace(/^#/,'');try{raw=decodeURIComponent(raw)}catch{}let [slug,id]=raw.split('/');if(!pageBy.has(slug)){const h=document.getElementById(raw);const p=h?.closest('[data-page]');if(p){slug=p.dataset.page;id=raw}else{slug='home';id=''}}return [slug,id||'']}
function route(value,scrollTop=true,historyMode='push'){
 const [slug,id]=parseRoute(value);current=slug;currentSection=id;
 pages.forEach(p=>{let visible=p.dataset.page===slug;p.classList.toggle('active',visible);p.setAttribute('aria-hidden',String(!visible));p.inert=!visible;});
 document.querySelectorAll('#v-nav-links a,.v-nav-tools a').forEach(a=>{let on=a.dataset.route===slug||(a.dataset.route==='atlas'&&DOMAINS.some(d=>d[0]===slug));on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const address='#'+slug+(id?'/'+id:'');if(location.hash!==address&&historyMode!=='none'){history[historyMode==='replace'?'replaceState':'pushState']({slug,id},'',address)}
 document.title=(slug==='home'?'PolyHistors Institute — Science, Culture and Human Enquiry':labels[slug]+' — PolyHistors Institute');
 const p=pageBy.get(slug);buildToc(p);
 if(DOMAINS.some(d=>d[0]===slug)){
  recent[slug]={...(recent[slug]||{}),time:Date.now()};writeStore('recent',recent);
  const out=p.querySelector('.read-time'), count=(p.querySelector('.article-paper')?.textContent.match(/\S+/g)||[]).length;
  if(out)out.textContent=Math.max(1,Math.round(count/230))+' min read · '+count.toLocaleString()+' words';
 }
 if(slug==='saved')renderSaved();
 refreshSave();closeMenu();lastProgress=0;
 if(id){requestAnimationFrame(()=>{const h=document.getElementById(id);if(h&&p.contains(h)){h.scrollIntoView({block:'start',behavior:'instant'});h.tabIndex=-1;h.focus({preventScroll:true})}})}
 else if(scrollTop)window.scrollTo({top:0,left:0,behavior:'instant'});
 requestAnimationFrame(updateProgress);
}
function buildToc(p){
 const toc=p.querySelector('.page-toc');if(!toc)return;
 if(toc.dataset.ready)return;toc.dataset.ready='true';toc.innerHTML='';
 const title=create('strong','In this article');toc.append(title);
 p.querySelectorAll('.article-paper h2,.article-paper h3').forEach((h,i)=>{if(!h.id)h.id=p.dataset.page+'-section-'+i;const a=link(p.dataset.page+'/'+h.id,h.textContent.trim(),h.tagName==='H3'?'sub':'');toc.append(a)});
}
function updateProgress(){
 const paper=pageBy.get(current)?.querySelector('.article-paper'),bar=document.getElementById('read-progress');
 if(!paper){if(bar)bar.style.width='0';return}
 const r=paper.getBoundingClientRect(),max=Math.max(1,paper.offsetHeight-innerHeight+100);const pct=Math.min(100,Math.max(0,Math.round(Math.max(0,90-r.top)/max*100)));
 if(bar)bar.style.width=pct+'%';
 if(pct!==lastProgress){lastProgress=pct;const old=recent[current]||{};recent[current]={...old,progress:Math.max(old.progress||0,pct),time:Date.now()};writeStore('recent',recent)}
 let active=null;paper.querySelectorAll('h2[id],h3[id]').forEach(h=>{if(h.getBoundingClientRect().top<130)active=h.id});
 if(active&&recent[current]&&recent[current].section!==active){recent[current].section=active;writeStore('recent',recent)};pageBy.get(current).querySelectorAll('.page-toc a').forEach(a=>a.classList.toggle('is-current',a.dataset.route===current+'/'+active))
}
let ticking=false;window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;updateProgress()})}},{passive:true});
function showToast(t){const el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1700)}
function refreshSave(){document.querySelectorAll('[data-save]').forEach(b=>{const on=saves.includes(b.dataset.save);b.setAttribute('aria-pressed',String(on));b.textContent=on?'Saved ✓':(b.closest('.v-article-head')?'Save article':'Save')})}
function toggleSave(s){if(!labels[s])return;saves=saves.includes(s)?saves.filter(x=>x!==s):[...saves,s];const ok=writeStore('saved',saves);refreshSave();if(current==='saved')renderSaved();showToast(ok?(saves.includes(s)?'Saved to My Atlas':'Removed from My Atlas'):'Saved for this session only')}
function savedCard(s){
 const c=create('article',null,'saved-card'),d=DOMAINS.find(x=>x[0]===s);if(!d)return c;
 c.append(create('p',d[2],'v-kicker'),create('h3',labels[s]),create('p',d[4]));
 const p=create('progress');p.max=100;p.value=recent[s]?.progress||0;p.setAttribute('aria-label','Reading progress');c.append(create('p',p.value+'% read'),p);
 const row=create('div',null,'v-actions'),rm=button(saves.includes(s)?'Saved ✓':'Save','save-button');rm.dataset.save=s;rm.setAttribute('aria-pressed',String(saves.includes(s)));row.append(link(s+(recent[s]?.section?'/'+recent[s].section:''),'Continue reading →'),rm);c.append(row);return c
}
function renderSaved(){
 const out=document.getElementById('saved-items'),last=document.getElementById('recent-items'),path=document.getElementById('path-current');
 out.replaceChildren();last.replaceChildren();path.replaceChildren();
 saves.filter(s=>DOMAINS.some(d=>d[0]===s)).forEach(s=>out.append(savedCard(s)));
 if(!out.children.length)out.append(create('p','Nothing saved yet. Save a field from the Atlas or an article to keep it here.'));
 Object.keys(recent).filter(s=>DOMAINS.some(d=>d[0]===s)).sort((a,b)=>(recent[b].time||0)-(recent[a].time||0)).slice(0,6).forEach(s=>last.append(savedCard(s)));
 if(!last.children.length)last.append(create('p','Your reading history appears here after opening an article.'));
 if(pathActive!=null&&PATHWAYS[pathActive]){
  const p=PATHWAYS[pathActive];path.append(create('p','Current pathway','v-kicker'),create('h2',p[0]),create('p',p[1]));
  const list=create('div',null,'path-steps');p[2].forEach((s,i)=>{const b=button((recent[s]?.progress>=90?'✓ ':i+1+'. ')+labels[s]);b.dataset.route=s;b.classList.add('route-link');list.append(b)});path.append(list);
  const clear=button('Clear pathway');clear.onclick=()=>{pathActive=null;writeStore('path',null);renderSaved()};path.append(clear);
 }
 refreshSave();
}
const menu=document.getElementById('menu-toggle'),nav=document.getElementById('v-nav-links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(on))});
document.addEventListener('click',e=>{
 const skip=e.target.closest('.skip-link');if(skip){e.preventDefault();document.getElementById('main').focus();document.getElementById('main').scrollIntoView();return}
 const r=e.target.closest('.route-link,[data-route]');if(r&&r.dataset.route){e.preventDefault();route(r.dataset.route);return}
 const b=e.target.closest('[data-save]');if(b){toggleSave(b.dataset.save);return}
 const f=e.target.closest('[data-filter]');if(f){const scope=f.closest('[data-page]');scope.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===f)));scope.querySelectorAll('.atlas-grid [data-category]').forEach(c=>c.hidden=f.dataset.filter!=='All'&&c.dataset.category!==f.dataset.filter);return}
 const journey=e.target.closest('.journey-start');if(journey){pathActive=Number(journey.dataset.path);writeStore('path',pathActive);route(PATHWAYS[pathActive][2][0]);showToast('Pathway saved in My Atlas');return}
 const copy=e.target.closest('.copy-link');if(copy){navigator.clipboard?.writeText(location.href).then(()=>showToast('Link copied')).catch(()=>showToast('Copy the address from your browser'));return}
 const a=e.target.closest('.article-paper a[href^="#"]');if(a){const ref=a.getAttribute('href').slice(1),h=document.getElementById(ref);if(h){e.preventDefault();route(h.closest('[data-page]').dataset.page+'/'+ref)}}
});
window.addEventListener('popstate',()=>route(location.hash||'home',true,'none'));
window.addEventListener('hashchange',()=>{const [s,id]=parseRoute(location.hash);if(s!==current||id!==currentSection)route(location.hash,true,'none')});
const notes=document.getElementById('atlas-notes');notes.value=readStore('notes','');notes.addEventListener('input',()=>document.getElementById('note-status').textContent=writeStore('notes',notes.value)?'Saved on this device.':'Storage unavailable; notes are not saved.');
// Full-text index: headings, paragraphs, quotations, lists and table rows; rank heading matches higher.
const index=[];
function norm(s){return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()}
for(const d of DOMAINS){
 const p=pageBy.get(d[0]);buildToc(p);const article=p.querySelector('.article-paper .legacy-content')||p.querySelector('.article-paper');let r={slug:d[0],title:d[1],id:'',parts:[d[3],d[4]]};index.push(r);
 article?.querySelectorAll('h2,h3,p,li,blockquote,tr,figcaption').forEach(n=>{
  if(n.matches('h2,h3')){if(!n.id)n.id=d[0]+'-search-'+index.length;r={slug:d[0],title:n.textContent.trim(),id:n.id,parts:[]};index.push(r)}
  else{const raw=n.textContent.replace(/\s+/g,' ').trim();if(raw.length>4&&raw.length<14000)r.parts.push(raw)}
 });
}
index.forEach(r=>{r.text=r.parts.join(' ');r.normal=norm(r.text);r.head=norm(r.title+' '+labels[r.slug])});
const search=document.getElementById('search-panel'),si=document.getElementById('site-search'),scope=document.getElementById('search-scope'),result=document.getElementById('search-results'),sc=document.getElementById('search-count');
DOMAINS.forEach(d=>{const o=create('option',d[1]);o.value=d[0];scope.append(o)});
function searchNow(){
 const q=norm(si.value),terms=q.split(' ').filter(Boolean),hits=index.filter(r=>!scope.value||r.slug===scope.value).map(r=>{
  if(!q)return{r,score:r.id?0:1};
  if(!terms.every(t=>r.head.includes(t)||r.normal.includes(t)))return{r,score:0};
  let score=(r.head.includes(q)?25:0)+(r.normal.includes(q)?10:0);for(const t of terms)score+=(r.head.includes(t)?9:0)+(r.normal.includes(t)?2:0);return{r,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);result.replaceChildren();sc.textContent=q?hits.length+' matching section'+(hits.length===1?'':'s'):'Browse fields or enter a search term.';
 for(const {r} of hits.slice(0,35)){
  const b=button('','search-hit');b.append(create('small',labels[r.slug]),create('strong',r.title));
  if(q&&r.text){let i=r.normal.indexOf(q);if(i<0)i=Math.max(0,r.normal.indexOf(terms[0]));const start=Math.max(0,i-70);b.append(create('span',(start?'…':'')+r.text.slice(start,start+220)+(r.text.length>start+220?'…':'')))}
  b.addEventListener('click',()=>{search.close();route(r.slug+(r.id?'/'+r.id:''))});result.append(b)
 }
 if(q&&!hits.length)result.append(create('p','No matching sections. Try fewer words or another field.'));
}
function openSearch(){if(search.open)return;search.showModal();si.focus();searchNow()}
document.getElementById('search-trigger').addEventListener('click',openSearch);
document.getElementById('search-close').addEventListener('click',()=>search.close());
search.addEventListener('click',e=>{if(e.target===search)search.close()});
si.addEventListener('input',searchNow);scope.addEventListener('change',searchNow);
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}});
document.querySelectorAll('.v-map').forEach(map=>{
 const data=JSON.parse(map.dataset.map),info=map.querySelector('.v-map-detail');let active=-1;
 const select=idx=>{
  active=idx;const [name,lat,lon,date,cat,desc]=data[idx];info.replaceChildren(create('strong',name+' · '+date),create('p',desc),create('small',cat+' · '+Math.abs(lat).toFixed(2)+(lat>=0?'° N':'° S')+', '+Math.abs(lon).toFixed(2)+(lon>=0?'° E':'° W')));
  map.querySelectorAll('[data-map-index]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.mapIndex)===idx)));
 };
 map.addEventListener('click',e=>{const f=e.target.closest('[data-map-filter]');if(f){const filter=f.dataset.mapFilter;map.querySelectorAll('[data-map-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===f)));map.querySelectorAll('[data-map-index]').forEach(x=>{const hide=filter!=='All'&&x.dataset.mapCat!==filter;if(hide)x.setAttribute('hidden','');else x.removeAttribute('hidden')});if(active>=0&&filter!=='All'&&data[active][4]!==filter){active=-1;info.textContent='Select a place in this category.';map.querySelectorAll('[data-map-index]').forEach(x=>x.setAttribute('aria-pressed','false'))}return}
 const b=e.target.closest('[data-map-index]');if(b)select(Number(b.dataset.mapIndex))});
 map.addEventListener('keydown',e=>{const b=e.target.closest('g[data-map-index]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(Number(b.dataset.mapIndex))}});
});
const poster=document.getElementById('poster-dialog'),openPoster=document.getElementById('poster-open');
if(poster&&openPoster){openPoster.addEventListener('click',()=>{document.getElementById('poster-large').src=document.getElementById('tuition-poster').src;poster.showModal()});document.getElementById('poster-close').addEventListener('click',()=>poster.close());poster.addEventListener('click',e=>{if(e.target===poster)poster.close()})}
route(location.hash||'home',false,'replace');

/* The Observatory is always reachable, including standalone articles. */
(()=>{const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('editorial.css?v=github-5',document.baseURI).href;document.head.append(css);
 const header=document.querySelector('.v-nav-inner');if(!header||header.querySelector('.phi-ring-return'))return;
 const local=location.pathname.includes('/library/');const dest=local?new URL('../',document.baseURI):new URL('observatory.html',document.baseURI);
 const a=document.createElement('a');a.className='phi-ring-return';a.href=dest.href;a.innerHTML='<span class="ring-icon" aria-hidden="true">Φ</span><span>Observatory</span>';a.setAttribute('aria-label','Return to the Observatory rings');
 const brand=header.querySelector('.v-brand');brand?.after(a);
 if(local&&brand){brand.href=dest.href;brand.removeAttribute('data-route');brand.classList.remove('route-link')}
})();
