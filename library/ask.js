(()=>{
 const launcher=document.getElementById('phi-launcher'),panel=document.getElementById('phi-assistant'),log=document.getElementById('phi-log'),input=document.getElementById('phi-question');
 if(!launcher||!panel||!log||!input)return;
 const libraryURL=launcher.dataset.libraryUrl ? new URL(launcher.dataset.libraryUrl,location.href) : null;
 let index=null,indexPromise=null,busy=false;
 const fieldLabels={'before-adam':'Deep time',astronomy:'Astronomy',stem:'Science and technology',world:'World history',religion:'Religion',messengers:'The Messengers',stories:'Scriptural stories',philosophy:'Philosophy',theology:'Theology',poetry:'Poetry',rekhta:'Rekhta',punjabi:'Punjabi poetry',institute:'The Institute'};
 async function getIndex(){
  if(index)return index;
  if(!indexPromise)indexPromise=(async()=>{
   if(!libraryURL)return buildIndex(document);
   const response=await fetch(new URL('index.html',libraryURL));
   if(!response.ok)throw new Error('Library unavailable');
   const doc=new DOMParser().parseFromString(await response.text(),'text/html');
   if(!doc.querySelector('.site-page .legacy-content'))throw new Error('Library unavailable');
   // Match the heading IDs assigned by the library router when the article opens.
   doc.querySelectorAll('.site-page[data-page]').forEach(page=>page.querySelectorAll('.article-paper h2,.article-paper h3').forEach((heading,i)=>{if(!heading.id)heading.id=page.dataset.page+'-section-'+i}));
   return buildIndex(doc);
  })().catch(error=>{indexPromise=null;throw error});
  index=await indexPromise;return index;
 }
 const stop=new Set('a an the and or of to in on for is are was were be been being it its this that those these i me my you your we our what why how when where which who can could would should does do did explain tell about please give with from as at by than into'.split(' '));
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s]/g,' ');
 const words=s=>normalize(s).split(/\s+/).filter(w=>w.length>1&&!stop.has(w));
 const aliases={universe:['cosmos','cosmology','bang'],creation:['days','genesis','tafsir','ayyam'],six:['days','creation'],prophets:['prophet','messengers'],god:['divine','theology'],ghazal:['radif','qafiya','couplet'],founder:['maaz','ahmad','institute'],science:['scientific','evidence','experiment'],phi:['polyhistors','institute'],poetry:['verse','poem'],planets:['planet','solar']};
 function buildIndex(doc){
  const records=[];
  doc.querySelectorAll('.site-page').forEach(page=>{
   const content=page.querySelector('.legacy-content');if(!content)return;
   let current;
   content.querySelectorAll('h2,h3,p,li,.ba-bridge').forEach(el=>{
    if(el.closest('.hero')||!el.matches('.ba-bridge')&&el.closest('.ba-bridge'))return;
    if(el.matches('h2,h3')){current={route:page.dataset.page,title:el.textContent.trim(),heading:el,passages:[]};records.push(current);return;}
    if(!current||el.matches('li')&&el.querySelector('p'))return;
    const copy=el.cloneNode(true);copy.querySelectorAll('mjx-assistive-mml').forEach(n=>n.remove());
    const text=copy.textContent.replace(/\s+/g,' ').trim();if(text.length>55&&current.passages.length<30)current.passages.push(text);
   });
  });
  return records.filter(r=>r.passages.length).map(r=>({...r,titleWords:words(r.title),bodyWords:words(r.passages.join(' '))}));
 }
 function message(text,kind='phi'){
  const item=document.createElement('div');item.className='phi-message phi-message-'+kind;
  const label=document.createElement('strong');label.className='phi-message-label';label.textContent=kind==='user'?'You':'Phi';item.append(label);
  if(text){const p=document.createElement('p');p.textContent=text;item.append(p)}log.append(item);return item;
 }
 function show(){if(panel.open)return;panel.showModal();launcher.setAttribute('aria-expanded','true');input.focus({preventScroll:true});}
 function hide(){panel.close();launcher.setAttribute('aria-expanded','false');launcher.focus({preventScroll:true});}
 launcher.addEventListener('click',show);panel.addEventListener('close',()=>launcher.setAttribute('aria-expanded','false'));document.getElementById('phi-close').addEventListener('click',hide);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.open){e.preventDefault();hide()}});
 async function respond(query){
  query=query.trim().slice(0,600);if(!query||busy)return;const question=message(query,'user');input.value='';
  if(/^(hello|hi|hey|help)[!.\s]*$/i.test(query)){message('Start with an idea: the age of the universe, a prophet, a philosophical question, or a poetic form. I’ll point you to passages in the atlas.');log.scrollTop=log.scrollHeight;return;}
  if(!index){
   busy=true;const status=message('Searching the library…');log.scrollTop=log.scrollHeight;
   const controls=[...document.querySelectorAll('#phi-form button,.phi-suggestions button')];controls.forEach(b=>b.disabled=true);
   try{await getIndex();}catch{status.remove();message('The library could not be loaded. Please try again, or open the Atlas directly.');log.scrollTop=log.scrollHeight;return;}
   finally{busy=false;controls.forEach(b=>b.disabled=false);}
   status.remove();
  }
  const primary=[...new Set(words(query))],expanded=[...primary];for(const term of primary)for(const alias of aliases[term]||[])if(!expanded.includes(alias))expanded.push(alias);
  if(!expanded.length){message('Try a subject or a more specific question, such as “What is a ghazal?” or “Explain the six days of creation.”');log.scrollTop=log.scrollHeight;return;}
  const definition=text=>/what is|what are|define|meaning/i.test(query)&&primary.some(term=>new RegExp('\\b'+term+' (?:is|are|means|refers)\\b').test(normalize(text)));
  const frequency=(tokens,term)=>tokens.filter(w=>w===term||w===term+'s'||w+'s'===term).length;
  let ranked=index.map(record=>{
   let score=0;for(const term of expanded){const weight=primary.includes(term)?1:.4;score+=weight*(frequency(record.titleWords,term)*8+Math.min(4,frequency(record.bodyWords,term)));}
   if(record.passages.some(definition))score+=20;
   if(/(?:how old|age).*(?:universe|cosmos)/i.test(query)&&record.passages.some(p=>p.includes('13.8')))score+=25;
   if(/(?:six|6).*days|days.*creation/i.test(query)&&/six|days|creation/i.test(record.title))score+=25;
   if(/(?:founder|who.*(?:maaz|institute|polyhistors))/i.test(query)&&record.route==='institute')score+=15;
   return{record,score};
  }).filter(r=>r.score>1).sort((a,b)=>b.score-a.score);
  const chosen=[];for(const hit of ranked){if(!chosen.some(x=>x.record.title===hit.record.title))chosen.push(hit);if(chosen.length===2)break;}
  if(!chosen.length){message('I couldn’t find a strong match in these articles. Try another term, or browse the Atlas. I can only draw from the content included in this site.');}
  else{
   const reply=message('Here are relevant passages from the atlas:');
   for(const {record} of chosen){
    const block=document.createElement('section');block.className='phi-source-result';const heading=document.createElement('h3');heading.textContent=record.title;block.append(heading);
    const passages=record.passages.map(text=>({text,score:expanded.reduce((s,term)=>s+frequency(words(text),term)*(primary.includes(term)?2:1),0)+( /(?:how old|age).*universe/i.test(query)&&text.includes('13.8')?30:0)+(definition(text)?25:0)})).sort((a,b)=>b.score-a.score);
    const quote=document.createElement('blockquote');let excerpt=passages[0].text;if(excerpt.length>720)excerpt=excerpt.slice(0,720).replace(/\s+\S*$/,'')+'…';quote.textContent=excerpt;block.append(quote);
    const routeId=record.route+(record.heading.id?'/'+record.heading.id:'');
    const source=document.createElement('a');source.className='phi-source-link';source.textContent='Read in '+((!libraryURL&&typeof labels!=='undefined'?labels[record.route]:fieldLabels[record.route])||'the Atlas');
    source.href=libraryURL?new URL('#'+routeId,libraryURL).href:'#'+routeId;
    if(!libraryURL)source.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();hide();route(routeId)});
    block.append(source);reply.append(block);
   }
  }
  if(log.children.length>40){while(log.children.length>36)log.firstElementChild.remove()}
  log.scrollTop+=question.getBoundingClientRect().top-log.getBoundingClientRect().top-8;input.focus({preventScroll:true});
 }
 document.getElementById('phi-form').addEventListener('submit',e=>{e.preventDefault();respond(input.value)});
 document.querySelectorAll('.phi-suggestions button').forEach(button=>button.addEventListener('click',()=>respond(button.textContent)));
 message('Hello, I’m Phi. Ask about an idea, person, or question in the atlas. I’ll bring back relevant passages with links to keep exploring.');
})();

document.documentElement.dataset.visualEdition='v11';
