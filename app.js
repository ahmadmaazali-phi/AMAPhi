(() => {
'use strict';
const BASE=new URL('library/',location.href).href;
const Q=s=>document.querySelector(s), G=id=>document.getElementById(id);
const S=(tag,attrs={})=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I=(name,credit)=>({name,credit});
const imgs={galaxy:I('galaxy-960.webp','NGC 628 · NASA / ESA / CSA / STScI / PHANGS'),fossil:I('fossil-960.webp','Trilobite fossil · Wikimedia Commons'),science:I('diatoms-960.webp','Diatoms · scientific microscopy'),history:I('mohenjo-960.webp','Mohenjo-daro · archaeological remains'),religion:I('quran-960.webp','Qur’anic manuscript'),philosophy:I('aristotle-960.webp','Aristotle · classical portrait'),poetry:I('ghalib-960.webp','Mirza Ghalib · historical portrait'),academy:I('founder.webp','Ahmad Maaz Ali · Founder and teacher'),hegra:I('hegra-960.webp','Hegra · archaeological site')};
const link=(name,route)=>({name,href:BASE+'#'+route});
const article=(short,title,desc,route,img,related=[])=>({short,title,desc,route,img,related,type:'article'});
const special=(short,title,desc,type,config={})=>({short,title,desc,type,...config});
const initial=[
{id:'explore',name:'Atlas',short:'EXPLORE',fields:[
{name:'Cosmos & origins',short:'COSMOS',leaves:[
article('ASTRONOMY','What can the universe tell us?','Follow the evidence behind the stars, galaxies and the nature of the universe.', 'astronomy','galaxy',[link('How stars live and die','astronomy/astronomy-how-stars-die-and-why-you-are-made-of-the-debris'),link('Dark matter and dark energy','astronomy/astronomy-dark-matter-and-dark-energy-95-unaccounted-for')]),
article('DEEP TIME','What came before us?','Trace deep time from cosmology to life and humanity. Separate scientific evidence from interpretation.', 'before-adam','fossil',[link('Explore the chronology','before-adam/ba-timeline'),link('Compare scientific and scriptural interpretations','before-adam/ba-compare')]),
article('GALAXIES','Islands of stars','Discover galaxies, their structure, their formation and what their light reveals.', 'astronomy/astronomy-galaxies-the-universe-s-real-building-blocks','galaxy',[link('The universe as a whole','astronomy/astronomy-the-universe-as-a-whole')])]},
{name:'Science',short:'SCIENCE',leaves:[
article('SCIENCE','How did we find out?','Scientific thinking connects evidence, mathematics, biology and engineering.', 'stem','science',[link('The scientific method','stem/stem-method'),link('What we still do not know','stem/stem-unsolved')]),
article('PHYSICS','The laws behind the universe','Explore forces, fields and the problem of explaining the world through mathematics.','stem/stem-physics','galaxy',[link('Try an interactive experiment','labs')]),
article('BIOLOGY','The patterns of life','Investigate the principles that connect cells, evolution and living systems.','stem/stem-biology','science'),
article('ENGINEERING','Making knowledge useful','Explore engineering: choosing, designing and testing solutions under constraints.','stem/stem-engineering','science')]},
{name:'History & faith',short:'HISTORY',leaves:[
article('HISTORY','How civilisations connect','Explore the rise of agriculture, cities, empires and ideas across the world.','world','history',[link('World history timeline','timeline')]),
article('RELIGION','Religion across cultures','Study religious traditions, scripture and lived belief with attention to context.','religion','religion',[link('Compare religious traditions','religion/rel-compare')]),
article('PROPHETS','Stories of the messengers','Explore prophets and revelation across the traditions covered in Phi.','messengers','hegra',[link('Scriptural stories','stories')])]},
{name:'Ideas & literature',short:'IDEAS',leaves:[
article('PHILOSOPHY','What can we know?','Examine the nature and limits of knowledge, evidence, reason and belief.','philosophy/ph-knowledge','philosophy',[link('The branches of philosophy','philosophy/ph-branches')]),
article('POETRY','Language that lives','Explore the literary traditions and poetic works collected in Phi.','poetry','poetry',[link('Rekhta · Urdu poetry','rekhta'),link('Punjabi poetry','punjabi')]),
article('THEOLOGY','Faith, reason and meaning','Explore theological questions, concepts and arguments in their intellectual contexts.','theology','religion')]}]},
{id:'learn',name:'Academy',short:'LEARN',fields:[
{name:'Tuition',short:'TUITION',leaves:[
special('ONE TO ONE','Individual science & mathematics tuition','Personalised teaching centred on your goals, exam board and knowledge gaps.','academy',{img:'academy',links:[link('Visit Phi Academy and enquire','learn')]}),
special('GROUPS','Learn in a small group','Explore focused revision or problem-solving sessions with other learners. Discuss availability directly with Phi.','academy',{img:'academy',links:[link('Discuss tuition options','learn')]}),
special('ASSESSMENT','Find your starting point','Take the first step towards a learning plan built around your strengths and misconceptions.','academy',{img:'academy',links:[link('Enquire about a diagnostic session','learn')]})]},
{name:'Experiments',short:'LABS',leaves:[
article('SIMULATE','Test a scientific idea','Change variables, make predictions and compare outcomes in five interactive laboratories.','labs','science',[link('Circuit and I–V graph','labs/circuit-lab'),link('Projectile motion','labs/projectile-lab'),link('Travelling waves','labs/wave-lab')]),
article('BUILD','Learn by making','Discover practical projects matched to different learning stages, with safety guidance.','stem/stem-diy-projects','science'),
article('METHOD','Think like a scientist','Learn how to build, challenge and revise explanations.','stem/stem-method','science')]},
{name:'Study pathways',short:'PATHWAYS',leaves:[
article('COSMOS','A path from starlight to life','Start with astronomy and move through cosmic origins and the history of life.','astronomy','galaxy',[link('Continue through deep time','before-adam')]),
article('REASON','A path through ideas','Explore the connections between philosophy, science and faith.','philosophy','philosophy',[link('Comparative religion','religion')]),
article('CURRICULUM','Build a science foundation','Start with physics, chemistry, biology or mathematics.','stem','science',[link('Physics','stem/stem-physics'),link('Mathematics','stem/stem-maths')])]}]},
{id:'community',name:'Fellowship',short:'COMMUNITY',fields:[
{name:'Share expertise',short:'TEACH',leaves:[
special('TEACH','Teach what you know','Propose a short class or guided activity in a subject you know well.','contribute',{formKind:'Teaching proposal',img:'academy'}),
special('MENTOR','Mentor a learner','Propose a structured, reviewed mentoring activity. Applications involving minors require safeguards.','contribute',{formKind:'Mentoring proposal'}),
special('SKILL','Demonstrate a practical skill','Propose a practical demonstration or hands-on session.','contribute',{formKind:'Skill demonstration'})]},
{name:'Editorial work',short:'WRITE',leaves:[
special('ARTICLE','Write an evidence-led article','Propose a question, the subject and the sources you intend to use.','contribute',{formKind:'Article proposal',img:'philosophy'}),
special('TRANSLATE','Translate a resource','Make suitable resources accessible to another language community.','contribute',{formKind:'Translation proposal'}),
special('REVIEW','Help review the Atlas','Contribute your expertise to checking terminology, evidence and sources.','contribute',{formKind:'Editorial review'})]},
{name:'Collaborate',short:'BUILD',leaves:[
special('DESIGN','Create a scientific illustration','Propose an original diagram, data visualisation or educational resource.','contribute',{formKind:'Visual resource',img:'science'}),
special('LAB','Develop an interactive experiment','Propose a simulation or an educational tool with clear learning goals.','contribute',{formKind:'Simulation proposal'}),
special('RESEARCH','Explore a research question','Suggest an interdisciplinary investigation or collaboration.','contribute',{formKind:'Research proposal'})]}]},
{id:'support',name:'Support Phi',short:'SUPPORT',fields:[
{name:'Voluntary support',short:'GIVE',leaves:[
special('ONCE','Make a one-off contribution','Help sustain source verification, illustrations and Phi’s open educational resources.','amount',{monthly:false}),
special('MONTHLY','Become a regular supporter','A voluntary recurring contribution to support ongoing development.','amount',{monthly:true}),
special('SPONSOR','Sponsor a defined project','Propose support for a specific article, workshop or educational resource.','contribute',{formKind:'Project sponsorship'})]},
{name:'Paid learning',short:'LEARN',leaves:[
special('TUITION','Support Phi by learning','Book paid science or maths tuition through the current Academy.','academy',{img:'academy',links:[link('Visit Academy','learn')]}),
special('WORKSHOP','Future workshops','Registering interest in workshops will become available when the events system is connected.','unavailable'),
special('RESOURCES','Future learning resources','Phi may offer paid revision materials alongside the freely available Atlas.','unavailable')]},
{name:'Other ways',short:'OTHER',leaves:[
special('CONTRIB','Offer your time or knowledge','Contribute to Phi through editorial work, mentorship or learning resources.','jump',{destination:'community',f:0,l:0}),
special('SHARE','Share the Atlas','Introduce Phi to someone who values learning.','share'),
special('INSTITUTE','Get to know Phi','Learn more about the institute and the founder.','academy',{img:'academy',links:[link('About the Institute','institute')]})]}]},
{id:'account',name:'My Φ',short:'MY Φ',fields:[
{name:'Your library',short:'LIBRARY',leaves:[
special('SAVED','Your saved discoveries','Save Atlas topics in the preview and return to them from this device.','saved'),
special('RECENT','Continue exploring','Return to recent topics you opened inside the compass.','recent'),
special('COMPLETE','Completed readings','View manually marked readings on this device.','completed')]},
{name:'Your progress',short:'PROGRESS',leaves:[
special('MAP','Your knowledge map','See your progress across disciplines. The preview stores only local reading marks.','progress'),
special('GOAL','Set a reading goal','A small, useful commitment: choose a weekly reading target.','goal'),
special('STATS','Your reading activity','See the number of unique topic panels you explored during this preview.','personalstats')]},
{name:'Your account',short:'ACCOUNT',leaves:[
special('SIGN IN','Your Phi account','Real login and synchronised reading records require the connected authentication service.','unavailable'),
special('PRIVACY','Your information stays yours','The preview stores reading marks and drafts only in your device browser. Nothing is submitted to a server.','privacy'),
special('RESET','Reset local preview data','Clear the reading and draft data stored by this concept on this device.','reset')]}]},
{id:'live',name:'World Pulse',short:'WORLD PULSE',fields:[
{name:'Readership now',short:'LIVE',leaves:[
special('READERS','A living readership','A public, aggregate count of engaged reading sessions in the previous five minutes.','metrics'),
special('SESSIONS','Reading sessions today','Verified daily reading sessions would exclude automated and duplicate traffic where practical.','metrics'),
special('TRENDS','What readers explore','A public ranking of the most explored topics, based on verified engagement.','metrics')]},
{name:'Geography',short:'COUNTRIES',leaves:[
special('WORLD','A world of readers','Aggregate country-level readership will show where Phi is being explored, without exposing anyone’s identity.','metrics'),
special('MONTH','Reach this month','Number of countries with sufficiently large readership totals.','metrics'),
special('PRIVACY','Privacy-conscious analytics','Only aggregate counts; no individual location or personal reading records are made public.','privacy')]},
{name:'New discoveries',short:'UPDATES',leaves:[
article('JOURNAL','The Phi Journal','Read the latest published articles and discoveries.','journal','galaxy'),
article('TIMELINE','Explore time','Follow interconnected events and scientific discoveries through history.','timeline','history'),
article('ATLAS','The full Atlas','All of Phi’s fields are available in the existing Atlas.','atlas','galaxy')]}]}
];
const modes=initial, pos={mode:0,field:0,leaf:0}, storageKey='phi-observatory-preview-v2';
let data={saved:[],done:[],recent:[],goal:3,draft:''};try{const raw=JSON.parse(localStorage.getItem(storageKey)||'{}');data={...data,...raw}}catch{}
const store=()=>{try{localStorage.setItem(storageKey,JSON.stringify(data))}catch{}};
const getMode=()=>modes[pos.mode],getField=()=>getMode().fields[pos.field],getLeaf=()=>getField().leaves[pos.leaf];
const labelKey=m=>m.id;
const idFor=(i,j,k)=>i+':'+j+':'+k;
const activeKey=()=>idFor(pos.mode,pos.field,pos.leaf);
const selectionKey='phi-observatory-selection';
function saveSelection(){try{sessionStorage.setItem(selectionKey,JSON.stringify({key:activeKey(),rotation}))}catch{}}
function restoreSelection(){let saved;try{saved=JSON.parse(sessionStorage.getItem(selectionKey)||'null')}catch{};const qp=new URLSearchParams(location.search).get('topic');const key=qp||saved?.key;if(qp){const u=new URL(location.href);u.searchParams.delete('topic');history.replaceState(null,'',u)}const parts=typeof key==='string'?key.split(':').map(Number):[];if(parts.length===3&&modes[parts[0]]?.fields[parts[1]]?.leaves[parts[2]]){rotation=Number.isFinite(saved?.rotation)?saved.rotation:0;setSelection(...parts,false)}else setSelection(0,0,0,false)}
const leafByKey=key=>{const [i,j,k]=key.split(':').map(Number);return modes[i]?.fields[j]?.leaves[k]};
const setKey=key=>{const [i,j,k]=key.split(':').map(Number);if(modes[i]?.fields[j]?.leaves[k])setSelection(i,j,k)};
const toast=text=>{G('toast').textContent=text;G('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>G('toast').classList.remove('show'),2300)};
const remember=()=>{const key=activeKey();if(getLeaf().type==='article'){data.recent=[key,...data.recent.filter(x=>x!==key)].slice(0,30);store()}};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let rotation=0, drag=null;
const point=(r,a)=>[330+r*Math.sin(a*Math.PI/180),330-r*Math.cos(a*Math.PI/180)];
const shape=(outer,inner,start,end)=>{const p1=point(outer,start),p2=point(outer,end),p3=point(inner,end),p4=point(inner,start);const large=end-start>180?1:0;return 'M '+p1.join(' ')+' A '+outer+' '+outer+' 0 '+large+' 1 '+p2.join(' ')+' L '+p3.join(' ')+' A '+inner+' '+inner+' 0 '+large+' 0 '+p4.join(' ')+' Z'};
const splitLabel=(s,limit)=>{const words=s.split(' ');if(s.length<=limit||words.length===1)return[s];let a='',b='';for(const w of words){if(!b&&(a+' '+w).trim().length<=limit)a=(a+' '+w).trim();else b=(b+' '+w).trim()}return a?[a,b]:[s]};
function drawRing(root,items,selected,kind,r1,r0,offset,fn,animate){
 const active=document.activeElement;
 const selectedFocus=active?.parentNode===root?Number(active.getAttribute('data-i')):-1;
 root.replaceChildren();
 const arc=360/items.length;
 items.forEach((item,i)=>{
  const angle=offset+i*arc;const group=S('g',{class:'sector '+kind+(i===selected?' is-selected':''),role:'button',tabindex:'0','aria-label':item.name||item.title||item.short,'aria-pressed':String(i===selected),'data-i':i});
  const path=S('path',{d:shape(r1,r0,angle-arc/2+2.2,angle+arc/2-2.2)});group.append(path);
  const [x,y]=point((r1+r0)/2,angle);
  let tangent=((angle+180)%360+360)%360-180;if(tangent>90)tangent-=180;if(tangent<-90)tangent+=180;const txt=S('text',{x,y,dy:'.34em',transform:'rotate('+tangent+' '+x+' '+y+')'});
  const lines=splitLabel(item.short,kind==='outer'?12:kind==='middle'?10:9);
  if(lines.length===1) txt.textContent=lines[0];
  else lines.forEach((line,j)=>{const t=S('tspan',{x,dy:j===0?'-.24em':'1.08em'});t.textContent=line;txt.append(t)});
  group.append(txt);
  if(i===selected){const [cx,cy]=point(r1-5,angle);group.append(S('circle',{cx,cy,r:3,class:'marker'}))}
  group.addEventListener('click',()=>{if(suppressClick)return;fn(i);root.children[i]?.focus({preventScroll:true})});
  group.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(i);root.children[i]?.focus({preventScroll:true})}else if(e.key==='ArrowRight'||e.key==='ArrowDown'||e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();const n=(i+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)+items.length)%items.length;root.children[n]?.focus({preventScroll:true})}});
  root.append(group)
 });
 if(animate&&!reduced.matches){root.classList.remove('sector-enter');void root.getBoundingClientRect();root.classList.add('sector-enter')}
 if(selectedFocus>=0)root.children[Math.min(selectedFocus,root.children.length-1)]?.focus({preventScroll:true})
}
const outer=G('outer'),middle=G('middle'),inner=G('inner');
function drawOuter(){drawRing(outer,modes,pos.mode,'outer',289,224,rotation, i=>setSelection(i,0,0),false)}
function drawMiddle(animate){drawRing(middle,getMode().fields,pos.field,'middle',215,153,180/getMode().fields.length,i=>setSelection(pos.mode,i,0),animate)}
function drawInner(animate){drawRing(inner,getField().leaves,pos.leaf,'inner',144,83,180/getField().leaves.length,i=>setSelection(pos.mode,pos.field,i),animate)}
function updateCore(){const l=getLeaf();G('core-name').textContent=l.short.length>12?l.short.slice(0,11)+'…':l.short;G('core').setAttribute('aria-label',l.route?'Read '+l.title:'View '+l.title);G('core-hint').textContent=l.route?'READ':'VIEW';G('selection-title').textContent=l.title;G('selection-read').hidden=!l.route;G('selection-view').hidden=!!l.route;if(l.route)G('selection-read').href=BASE+'#'+l.route;G('breadcrumb').textContent=getMode().name+' · '+getField().name+' · '+l.short.toLowerCase();G('drag-orbit').setAttribute('aria-valuenow',pos.mode+1);G('drag-orbit').setAttribute('aria-valuetext',getMode().name);G('rotate-status').textContent=getMode().name+' · swipe or use either button';document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===getMode().id))}
function fillSelect(select,items,index,label){select.replaceChildren();items.forEach((x,i)=>{const o=document.createElement('option');o.value=i;o.textContent=label(x);o.selected=i===index;select.append(o)})}
function updateSelectors(){fillSelect(G('mode-select'),modes,pos.mode,x=>x.name);fillSelect(G('field-select'),getMode().fields,pos.field,x=>x.name);fillSelect(G('leaf-select'),getField().leaves,pos.leaf,x=>x.short)}
function setSelection(m,f,l,animate=true){const changedMode=m!==pos.mode,changedField=changedMode||f!==pos.field,changedTopic=changedField||l!==pos.leaf;const oldRotation=rotation;if(!drag){const desired=-m*60;rotation=desired+Math.round((rotation-desired)/360)*360}pos.mode=m;pos.field=f;pos.leaf=l;drawOuter();if(animate&&changedMode&&!reduced.matches&&!suppressClick&&Math.abs(rotation-oldRotation)>2){outer.animate([{transform:'rotate('+(oldRotation-rotation)+'deg)'},{transform:'rotate(0deg)'}],{duration:280,easing:'cubic-bezier(.2,.7,.25,1)'})}drawMiddle(animate&&changedMode);drawInner(animate&&changedField);updateCore();updateSelectors();remember();saveSelection();renderDetail(animate&&changedTopic);if(animate&&changedTopic&&!reduced.matches){const panel=G('detail');panel.classList.remove('selection-changed');void panel.offsetWidth;panel.classList.add('selection-changed')}}
function selectMode(id){const i=modes.findIndex(m=>m.id===id);if(i>=0){setSelection(i,0,0);if(innerWidth<721)G('compass').scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'})}}
let suppressClick=false;
const rim=G('drag-orbit'),svg=G('dial');
function angleAt(e){const rect=svg.getBoundingClientRect();return Math.atan2((e.clientX-rect.left)/rect.width-.5,-((e.clientY-rect.top)/rect.height-.5))*180/Math.PI}
function stepRotation(direction){const next=(pos.mode+direction+6)%6;setSelection(next,0,0)}
G('rotate-prev').addEventListener('click',()=>stepRotation(-1));G('rotate-next').addEventListener('click',()=>stepRotation(1));
// Whole outside dial is a large touch target. A tap still selects its sector.
svg.addEventListener('pointerdown',e=>{
 if(e.button!==0&&e.pointerType==='mouse'||!e.target.closest('#drag-orbit,#outer'))return;
 drag={previous:angleAt(e),base:rotation,total:0,id:e.pointerId,moved:false,x:e.clientX,y:e.clientY};
 if(e.target===rim){rim.focus({preventScroll:true});svg.setPointerCapture(e.pointerId);e.preventDefault()}
});
svg.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const angle=angleAt(e);let delta=angle-drag.previous;
 if(delta>180)delta-=360;if(delta<-180)delta+=360;
 drag.previous=angle;drag.total+=delta;
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
 if(!drag.moved){drag.moved=true;svg.setPointerCapture(e.pointerId);svg.classList.add('is-dragging');outer.getAnimations().forEach(a=>a.cancel())}
 rotation=drag.base+drag.total;drawOuter();e.preventDefault()
});
function releaseDrag(e,cancel=false){if(!drag||e.pointerId!==drag.id)return;const state=drag;drag=null;svg.classList.remove('is-dragging');
 if(cancel){rotation=state.base;drawOuter();return}
 if(state.moved){rotation=Math.round(rotation/60)*60;const i=((Math.round(-rotation/60)%6)+6)%6;suppressClick=true;setSelection(i,i===pos.mode?pos.field:0,i===pos.mode?pos.leaf:0);setTimeout(()=>suppressClick=false,180)}
}
svg.addEventListener('pointerup',releaseDrag);svg.addEventListener('pointercancel',e=>releaseDrag(e,true));svg.addEventListener('lostpointercapture',e=>{if(drag&&e.pointerId===drag.id)releaseDrag(e,true)});
rim.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home'||e.key==='End')setSelection(e.key==='Home'?0:5,0,0);else stepRotation(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)}});
for(const a of [45,135,225,315]){const [x,y]=point(309,a);const g=S('g',{transform:'translate('+x+' '+y+') rotate('+a+')'});g.append(S('rect',{x:-21,y:-9,width:42,height:18,rx:7,fill:'#dbe2ec',stroke:'#f1f4fa','stroke-width':'.8'}));for(const dx of [-10,0,10])g.append(S('path',{d:'M '+dx+' -4 v8',stroke:'#323945','stroke-width':'2','stroke-linecap':'round'}));G('rim-grips').append(g)}
for(let i=0;i<120;i++){const a=i*3;const p1=point(i%10===0?300:306,a),p2=point(312,a);G('ticks').append(S('line',{x1:p1[0],y1:p1[1],x2:p2[0],y2:p2[1],stroke:i%10===0?'#e1e7ef':'#a7b1c09a','stroke-width':i%10===0?1.25:.7}))}
function openCurrent(){const l=getLeaf();if(l.route){location.href=BASE+'#'+l.route}else{G('detail').scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'nearest'});G('detail').querySelector('button,a,input')?.focus({preventScroll:true})}}
G('selection-view').addEventListener('click',()=>{G('detail').scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});G('detail').querySelector('button,a,input')?.focus({preventScroll:true})});
G('core').addEventListener('click',openCurrent);G('core').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCurrent()}});
function linksMarkup(links){return links?.length?'<ul class="detail-list">'+links.map(x=>'<li><a href="'+esc(x.href)+'">'+esc(x.name)+'<span aria-hidden="true">›</span></a></li>').join('')+'</ul>':''}
function localList(keys,empty){return keys.length?'<ul class="detail-list">'+keys.filter(leafByKey).map(k=>'<li><button data-local-topic="'+esc(k)+'">'+esc(leafByKey(k).title)+'<span aria-hidden="true">›</span></button></li>').join('')+'</ul>':'<p>'+esc(empty)+'</p>'}
function renderDetail(animate=true){const m=getMode(),f=getField(),l=getLeaf(),key=activeKey(),image=imgs[l.img];let h='<div class="detail-heading"><span>SELECTED TOPIC</span><span class="detail-topic-type">'+(l.type==='article'?'ARTICLE':esc(m.name.toUpperCase()))+'</span></div><div class="detail-body'+(animate?' panel-animate':'')+'"><div class="detail-kicker"><span>'+esc(m.name.toUpperCase())+'</span><span class="detail-index">/ '+esc(f.short)+'</span></div>';
const imageMarkup=image?'<figure class="detail-image"><img src="assets/'+esc(image.name)+'" alt="'+esc(image.credit)+'"><span>'+esc(image.credit)+'</span></figure>':'';
h+='<h2 id="selected-topic-heading">'+esc(l.title)+'</h2><p>'+esc(l.desc)+'</p>';
if(l.type!=='article')h+=imageMarkup;
switch(l.type){
case 'article':h+='<div class="detail-actions article-action"><a class="action-gold read-article" href="'+esc(BASE+'#'+l.route)+'">Open article</a><button class="outline" id="save-topic" aria-pressed="'+data.saved.includes(key)+'">'+(data.saved.includes(key)?'Saved':'Save')+'</button></div>'+imageMarkup+(l.related?.length?'<h3 class="detail-related">Related reading</h3>':'')+linksMarkup(l.related)+'<div class="detail-actions"><button class="action-text" id="mark-done">'+(data.done.includes(key)?'✓ Mark unread':'Mark as read')+'</button></div><p class="secondary">Reading marks in this preview are stored on your device.</p>';break;
case 'academy':h+=linksMarkup(l.links);break;
case 'contribute':h+='<form id="contribution"><div class="field"><label for="proposal">Your '+esc(l.formKind.toLowerCase())+'</label><textarea id="proposal" maxlength="300" required placeholder="Describe what you would like to share.">'+esc(data.draft)+'</textarea></div><button class="action-gold" type="submit">Save draft</button><p class="secondary">Preview: stored on this device only. No application is sent.</p></form>';break;
case 'amount':h+='<div class="amounts">'+[5,10,25,50].map(v=>'<button class="amount" data-amount="'+v+'" aria-pressed="false">£'+v+(l.monthly?'/mo':'')+'</button>').join('')+'</div><div class="status"><strong id="payment-status">Choose a preview amount</strong><small>Payments are not connected. No money will be taken.</small></div>';break;
case 'saved':h+=localList(data.saved,'No saved topics yet. Select any Atlas article and press Save.');break;
case 'recent':h+=localList(data.recent,'Your recently explored topics will appear here.');break;
case 'completed':h+=localList(data.done,'No readings marked complete yet.');break;
case 'progress':h+='<div class="statline"><span>Saved topics</span><strong>'+data.saved.length+'</strong></div><div class="statline"><span>Completed readings</span><strong>'+data.done.length+'</strong></div><div class="statline"><span>Reading goal</span><strong>'+data.goal+'</strong></div><div class="bar"><span style="width:'+Math.min(100,data.done.length/data.goal*100)+'%"></span></div><p class="secondary">Local preview: completion marks are not inferred from page visits.</p>';break;
case 'goal':h+='<form id="goal-form"><div class="field"><label for="goal-number">Articles per week</label><input id="goal-number" type="number" min="1" max="100" required value="'+data.goal+'"></div><button class="action-gold" type="submit">Save goal</button></form>';break;
case 'personalstats':h+='<div class="statline"><span>Topics explored</span><strong>'+data.recent.length+'</strong></div><div class="statline"><span>Saved topics</span><strong>'+data.saved.length+'</strong></div><div class="statline"><span>Marked as read</span><strong>'+data.done.length+'</strong></div>';break;
case 'metrics':h+='<div class="statline"><span>Active · last five minutes</span><strong>—</strong></div><div class="statline"><span>Countries · this month</span><strong>—</strong></div><div class="statline"><span>Sessions · today</span><strong>—</strong></div><div class="status"><strong>Analytics not connected</strong><small>Verified aggregate data will appear here. No simulated reader counts.</small></div>';break;
case 'privacy':h+='<div class="status"><strong>Local preview only</strong><small>There is no account, server-side tracking or payment collection in this demo.</small></div>';break;
case 'reset':h+='<button class="outline" id="clear-data">Clear local preview data</button>';break;
case 'jump':h+='<button class="action-gold" id="jump">Explore contribution</button>';break;
case 'share':h+='<button class="action-gold" id="copy-link">Copy current Phi link</button>';break;
default:h+='<div class="status"><strong>Not yet connected</strong><small>This requires the production backend and configuration.</small></div>'
}
h+='</div>';G('detail').innerHTML=h;
G('save-topic')?.addEventListener('click',()=>{const has=data.saved.includes(key);data.saved=has?data.saved.filter(k=>k!==key):[key,...data.saved];store();renderDetail(false);G('save-topic').focus();toast(has?'Removed from My Φ':'Saved to My Φ')});
G('mark-done')?.addEventListener('click',()=>{const has=data.done.includes(key);data.done=has?data.done.filter(k=>k!==key):[key,...data.done];store();renderDetail(false);G('mark-done').focus();toast(has?'Marked unread':'Marked as read')});
G('contribution')?.addEventListener('submit',e=>{e.preventDefault();data.draft=G('proposal').value;store();toast('Draft saved locally — not submitted')});
G('goal-form')?.addEventListener('submit',e=>{e.preventDefault();data.goal=Math.max(1,Math.min(100,Number(G('goal-number').value)||3));store();toast('Reading goal saved')});
G('clear-data')?.addEventListener('click',()=>{if(!confirm('Clear the local reading records and drafts for this preview?'))return;data={saved:[],done:[],recent:[],goal:3,draft:''};store();renderDetail(false);toast('Local preview data cleared')});
G('jump')?.addEventListener('click',()=>selectMode(l.destination));
G('copy-link')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(BASE);toast('Phi website link copied')}catch{toast('Copy the address from the current Phi link below')}});
G('detail').querySelectorAll('[data-amount]').forEach(b=>b.addEventListener('click',()=>{G('detail').querySelectorAll('[data-amount]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));G('payment-status').textContent='Preview: £'+b.dataset.amount+(l.monthly?' per month':' once')}));
G('detail').querySelectorAll('[data-local-topic]').forEach(b=>b.addEventListener('click',()=>setKey(b.dataset.localTopic)));
}
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{selectMode(b.dataset.mode);if(b.closest('.pulse-strip'))G('compass').scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'})}));
G('home').addEventListener('click',e=>{e.preventDefault();rotation=0;setSelection(0,0,0);window.scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'})});
G('reset').addEventListener('click',()=>{rotation=0;setSelection(0,0,0)});
G('discover').addEventListener('click',()=>{setSelection(0,0,0);G('compass').scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'});outer.children[0].focus({preventScroll:true})});
G('randomise').addEventListener('click',()=>{const fields=modes[0].fields;let f=Math.floor(Math.random()*fields.length),l=Math.floor(Math.random()*fields[f].leaves.length);if(pos.mode===0&&f===pos.field&&l===pos.leaf)l=(l+1)%fields[f].leaves.length;setSelection(0,f,l);toast('A new question to explore')});
G('mode-select').addEventListener('change',e=>setSelection(+e.target.value,0,0));G('field-select').addEventListener('change',e=>setSelection(pos.mode,+e.target.value,0));G('leaf-select').addEventListener('change',e=>setSelection(pos.mode,pos.field,+e.target.value));
const dialog=G('search-dialog'),searchInput=G('search-input');const searchIndex=modes.flatMap((m,i)=>m.fields.flatMap((f,j)=>f.leaves.map((l,k)=>({key:idFor(i,j,k),title:l.title,trail:m.name+' / '+f.name+' / '+l.short,desc:l.desc,route:l.route}))));
searchIndex.push({title:"Φ × The Chronicles",trail:"Collaboration / co-authored works",desc:"Before Adam, Comparative Religion, Ahmad Maaz Ali and Chaudhry Muhammad Rayyan Shahid",route:"chronicles"});
function renderSearch(){const q=searchInput.value.toLowerCase().trim(),results=searchIndex.filter(x=>(x.title+' '+x.trail+' '+x.desc).toLowerCase().includes(q)).slice(0,12);G('search-results').innerHTML=results.length?results.map(x=>{const body='<strong>'+esc(x.title)+'</strong><small>'+esc(x.trail)+'</small>';return x.route?'<a class="search-result" href="'+esc(BASE+'#'+x.route)+'">'+body+'</a>':'<button class="search-result" data-result="'+x.key+'">'+body+'</button>'}).join(''):'<p>No matching topics. Try a different term.</p>';G('search-results').querySelectorAll('[data-result]').forEach(b=>b.addEventListener('click',()=>{setKey(b.dataset.result);dialog.close();G('compass').scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'center'})}))}
function openSearch(){dialog.showModal();renderSearch();searchInput.focus()}G('search-open').addEventListener('click',openSearch);G('search-close').addEventListener('click',()=>dialog.close());searchInput.addEventListener('input',renderSearch);document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dialog.open)openSearch()}});
restoreSelection();
// Restrained sky and transient click starlight, fully disabled with reduced motion.
const bg=G('stars'),fx=G('sparks'),ctx=bg.getContext('2d'),pc=fx.getContext('2d');let W=0,H=0,dpr=1,stars=[],particles=[],meteors=[],paused=false,frame=0,last=0,meteorTimer=0;
try{paused=localStorage.getItem('phi-preview-motion')==='off'}catch{}
function resize(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);[bg,fx].forEach(c=>{c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)});ctx.setTransform(dpr,0,0,dpr,0,0);pc.setTransform(dpr,0,0,dpr,0,0);let seed=21831;const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;stars=Array.from({length:Math.min(680,Math.floor(W*H/2050))},()=>({x:random()*W,y:random()*H,r:.25+random()*.85,a:.12+random()*.45}));ctx.clearRect(0,0,W,H);for(const s of stars){ctx.fillStyle='rgba(218,229,232,'+s.a+')';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()}}
const moving=()=>!paused&&!reduced.matches&&!document.hidden;
function schedule(){clearTimeout(meteorTimer);if(moving())meteorTimer=setTimeout(()=>{meteors.push({x:W*(.45+Math.random()*.5),y:H*(.04+Math.random()*.25),life:1.3});startFrame();schedule()},5500+Math.random()*6500)}
function startFrame(){if(!frame){last=0;frame=requestAnimationFrame(tick)}}
function tick(t){frame=0;if(!moving()){pc.clearRect(0,0,W,H);return}const dt=last?Math.min(.035,(t-last)/1000):.016;last=t;pc.clearRect(0,0,W,H);for(const m of meteors){m.x-=460*dt;m.y+=180*dt;m.life-=dt;const g=pc.createLinearGradient(m.x+120,m.y-47,m.x,m.y);g.addColorStop(0,'#e48e8100');g.addColorStop(1,'rgba(236,244,255,'+Math.max(0,Math.min(.8,m.life))+')');pc.strokeStyle=g;pc.lineWidth=1.2;pc.beginPath();pc.moveTo(m.x+120,m.y-47);pc.lineTo(m.x,m.y);pc.stroke()}for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;const a=Math.max(0,p.life/.65);pc.fillStyle='rgba(255,128,108,'+a+')';pc.beginPath();pc.moveTo(p.x,p.y-3*a);pc.lineTo(p.x+1.1*a,p.y);pc.lineTo(p.x,p.y+3*a);pc.lineTo(p.x-1.1*a,p.y);pc.closePath();pc.fill()}meteors=meteors.filter(m=>m.life>0);particles=particles.filter(p=>p.life>0);if(meteors.length||particles.length)frame=requestAnimationFrame(tick)}
function syncMotion(){const stopped=paused||reduced.matches;G('motion').textContent=stopped?'Motion ▶':'Motion Ⅱ';G('motion').setAttribute('aria-pressed',String(stopped));G('motion').disabled=reduced.matches;G('motion').title=stopped?'Resume starlight':'Pause starlight';G('motion').setAttribute('aria-label',G('motion').title);cancelAnimationFrame(frame);frame=0;particles=[];meteors=[];pc.clearRect(0,0,W,H);schedule()}
G('motion').addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('phi-preview-motion',paused?'off':'on')}catch{}syncMotion()});reduced.addEventListener('change',syncMotion);document.addEventListener('visibilitychange',syncMotion);window.addEventListener('resize',resize,{passive:true});document.addEventListener('click',e=>{if(!moving()||e.detail===0||e.target.closest('input,textarea,select'))return;for(let i=0;i<9;i++){const a=i*2*Math.PI/9,s=36+Math.random()*62;particles.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.45+Math.random()*.2})}particles=particles.slice(-60);startFrame()});resize();syncMotion();
})();
