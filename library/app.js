
'use strict';
/* Mount the collaboration destination before the library router indexes pages. */
(()=>{const nav=document.querySelector('#v-nav-links');if(nav&&!nav.querySelector('[data-route="chronicles"]')){const a=document.createElement('a');a.className='route-link chronicles-nav';a.href='#chronicles';a.dataset.route='chronicles';a.textContent='Φ × Chronicles';nav.append(a)}
 const main=document.querySelector('main#main');if(main&&!main.querySelector('[data-page="chronicles"]')){main.insertAdjacentHTML('beforeend', "<section class=\"site-page chronicles-page\" data-page=\"chronicles\" aria-hidden=\"true\" aria-labelledby=\"chronicles-title\">\n  <div class=\"v-wrap chronicles-wrap\">\n    <header class=\"chronicles-heading\">\n      <h1 id=\"chronicles-title\">Φ × The Chronicles</h1>\n      <p>Two independent knowledge projects, working together on the origins of humanity and the history of religious thought.</p>\n      <div class=\"chronicles-credit\"><span>Collaborative authors</span><strong>Ahmad Maaz Ali &amp; Chaudhry Muhammad Rayyan Shahid</strong></div>\n    </header>\n    <h2 class=\"chronicles-subhead\">Co-authored works</h2>\n    <div class=\"chronicles-grid\">\n      <article class=\"chronicles-work\">\n        <a class=\"chronicles-art\" href=\"https://thechronicles.live/before_adam\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Read Before Adam on The Chronicles (opens in a new tab)\"><img src=\"assets/galaxy-960.webp\" width=\"960\" alt=\"\" loading=\"lazy\"><span>Cosmology · Deep time</span></a>\n        <div class=\"chronicles-copy\"><h3>Before Adam</h3><p>Scientific accounts of the universe, Earth, life and human origins, read alongside the Qur’an, hadith and Biblical traditions. The work distinguishes evidence, interpretation and unresolved questions.</p><a class=\"chronicles-read\" href=\"https://thechronicles.live/before_adam\" target=\"_blank\" rel=\"noopener noreferrer\">Read Before Adam <span class=\"sr-only\"> (opens in a new tab)</span></a></div>\n      </article>\n      <article class=\"chronicles-work\">\n        <a class=\"chronicles-art\" href=\"https://thechronicles.live/comparative_religion\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Read Comparative Religion on The Chronicles (opens in a new tab)\"><img src=\"assets/codex-960.webp\" width=\"960\" alt=\"\" loading=\"lazy\"><span>Faith · Philosophy</span></a>\n        <div class=\"chronicles-copy\"><h3>Comparative Religion</h3><p>A study of religious traditions, their primary texts, beliefs and disagreements across cultures, including Abrahamic and Dharmic traditions.</p><a class=\"chronicles-read\" href=\"https://thechronicles.live/comparative_religion\" target=\"_blank\" rel=\"noopener noreferrer\">Read Comparative Religion <span class=\"sr-only\"> (opens in a new tab)</span></a></div>\n      </article>\n    </div>\n    <section class=\"chronicles-platform\" aria-labelledby=\"chronicles-platform-title\">\n      <div><h2 id=\"chronicles-platform-title\">Explore the wider timeline</h2><p>The Chronicles is a world-history platform created by Chaudhry Muhammad Rayyan Shahid. Its interactive timeline connects events across regions and centuries. The two works above are the specifically credited collaborations with PolyHistors Institute.</p></div>\n      <a href=\"https://thechronicles.live/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"chronicles-read chronicles-out\">Visit The Chronicles <span class=\"sr-only\"> (opens in a new tab)</span></a>\n    </section>\n    <p class=\"chronicles-footnote\">Illustrations: <a href=\"https://esawebb.org/images/weic2403c/\" target=\"_blank\" rel=\"noopener noreferrer\">NGC 628 (NASA, ESA, CSA, STScI, J. Lee, T. Williams, PHANGS)</a> · <a href=\"https://commons.wikimedia.org/wiki/File:Codex_Sinaiticus,_GA_01.jpg\" target=\"_blank\" rel=\"noopener noreferrer\">Codex Sinaiticus (British Library via CSNTM)</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener noreferrer\">CC BY-SA 4.0</a>. Images are cropped.</p>\n    <p class=\"chronicles-footnote\">Original publications and co-author credits are hosted on The Chronicles. Links open in a new tab.</p>\n  </div>\n</section>\n");}
 const style=document.createElement('style');style.textContent="/* Φ × The Chronicles — collaboration gateway */\nbody .chronicles-page{color:#f4f6fa!important;background:transparent!important}\nbody .chronicles-wrap{padding-top:clamp(40px,6vw,82px);padding-bottom:64px;max-width:1220px}\nbody .chronicles-heading{border-bottom:1px solid #737c8b;padding-bottom:32px;margin-bottom:30px}\nbody .chronicles-wordmark{display:flex;align-items:center;gap:15px;flex-wrap:wrap;margin-bottom:22px;color:#f4f6fa}\nbody .chronicles-wordmark span{display:grid;place-items:center;width:52px;height:52px;border:1px solid #b0bbc8;border-radius:50%;font:38px/1 Georgia,serif}\nbody .chronicles-wordmark i{font:400 26px/1 system-ui;color:#ff9d8d}\nbody .chronicles-wordmark b{font:700 25px/1.2 Georgia,serif;letter-spacing:.01em}\nbody .chronicles-heading h1{color:#f5f6f9!important;font:500 clamp(39px,6.5vw,78px)/1.04 Georgia,serif;letter-spacing:-.045em;margin:0 0 19px}\nbody .chronicles-heading p{font:400 clamp(17px,2vw,21px)/1.55 system-ui;color:#e3e6ec!important;max-width:760px;margin:0 0 23px}\nbody .chronicles-credit{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;max-width:100%;font:600 15px/1.5 system-ui}\nbody .chronicles-credit span{color:#ffac9e}\nbody .chronicles-credit strong{color:#f4f6fa;font-weight:600}\nbody .chronicles-subhead{font:600 23px/1.25 system-ui;color:#f4f6fa!important;margin:0 0 18px}\nbody .chronicles-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}\nbody .chronicles-work{display:flex;flex-direction:column;background:#343a47;border:1px solid #777f90;overflow:hidden;transition:border-color .2s,transform .2s}\nbody .chronicles-work:focus-within,body .chronicles-work:hover{border-color:#ff9d8d}\nbody .chronicles-art{position:relative;display:block;overflow:hidden;aspect-ratio:2.05;background:#252934;color:white!important}\nbody .chronicles-art img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .35s}\nbody .chronicles-art:hover img{transform:scale(1.035)}\nbody .chronicles-art span{position:absolute;bottom:12px;left:14px;background:#222631f2;padding:6px 10px;color:#f4f6fa;font:600 14px/1.4 system-ui}\nbody .chronicles-copy{padding:24px;display:flex;flex-direction:column;align-items:flex-start;flex:1}\nbody .chronicles-copy h3{font:500 clamp(26px,3.3vw,39px)/1.16 Georgia,serif;color:#f4f6fa!important;margin:0 0 14px}\nbody .chronicles-copy p,body .chronicles-platform p{font:400 16px/1.65 system-ui;color:#e0e4ec!important;margin:0 0 22px}\nbody .chronicles-read{display:inline-flex;min-height:46px;align-items:center;justify-content:center;gap:10px;text-decoration:none!important;background:#ff9b8b;color:#20232b!important;padding:11px 17px;font:700 15px/1.4 system-ui;max-width:100%;margin-top:auto;text-align:center}\nbody .chronicles-read:hover{background:#ffc1b7;color:#20232b!important}\nbody .chronicles-read:focus-visible,body .chronicles-art:focus-visible{outline:3px solid #fff;outline-offset:-3px}\nbody .chronicles-new{font-size:18px}\nbody .chronicles-platform{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:22px;align-items:center;border-top:1px solid #777f90;border-bottom:1px solid #777f90;padding:28px 0;margin-top:34px}\nbody .chronicles-platform h2{font:500 27px/1.25 Georgia,serif;color:#f4f6fa!important;margin:0 0 12px}\nbody .chronicles-platform p{max-width:790px;margin:0}\nbody .chronicles-platform .chronicles-out{margin-top:0;background:transparent;color:#ffb2a3!important;border:1px solid #ffb2a3}\nbody .chronicles-platform .chronicles-out:hover{background:#ff9b8b;color:#20232b!important}\nbody .chronicles-footnote{color:#c9ced7!important;font:400 14px/1.5 system-ui;margin:16px 0 0}\nbody #v-nav-links a.chronicles-nav{white-space:nowrap}\n@media(max-width:1380px) and (min-width:761px){body .v-nav-inner{flex-wrap:wrap}body #v-nav-links{order:3;flex:1 1 100%;justify-content:center;margin:0!important;gap:clamp(12px,2.4vw,29px)!important}}\n@media(max-width:760px){body .chronicles-grid{grid-template-columns:1fr;gap:20px}body .chronicles-copy{padding:20px}body .chronicles-platform{grid-template-columns:1fr;gap:18px}body .chronicles-platform .chronicles-out{justify-self:start}}\n@media(prefers-reduced-motion:reduce){body .chronicles-work,body .chronicles-art img{transition:none}body .chronicles-art:hover img{transform:none}}\n\nbody .chronicles-heading{background:transparent!important;padding-inline:0!important;box-shadow:none!important}body .chronicles-footnote a{color:#ffb2a3!important;text-decoration:underline}body .chronicles-page .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n@media(max-width:1380px) and (min-width:761px){body .v-nav-tools{margin-left:auto!important}}\n";document.head.append(style);
})();

const labels=Object.fromEntries(DOMAINS.map(d=>[d[0],d[1]]));
Object.assign(labels,{home:'Home',journal:'Journal',atlas:'Atlas',timeline:'Timeline',labs:'Labs',learn:'Academy',institute:'Institute',chronicles:'Φ × The Chronicles',saved:'My Atlas',sources:'Visual sources & evidence'});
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
index.push({slug:"chronicles",title:"Φ × The Chronicles",id:"",parts:["Co-authored works: Before Adam and Comparative Religion. Ahmad Maaz Ali and Chaudhry Muhammad Rayyan Shahid."]});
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
