
'use strict';
if(document.getElementById('v-nav-links')){const a=document.createElement('a');a.className='chronicles-nav';a.href='index.html#chronicles';a.textContent='Φ × Chronicles';document.getElementById('v-nav-links').append(a)}

const menu=document.getElementById('menu-toggle'),nav=document.getElementById('v-nav-links');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
document.querySelectorAll('.v-map').forEach(map=>{const data=JSON.parse(map.dataset.map),info=map.querySelector('.v-map-detail');const select=idx=>{const [name,lat,lon,date,cat,desc]=data[idx];info.replaceChildren();for(const [tag,str] of [['strong',name+' · '+date],['p',desc],['small',cat+' · '+Math.abs(lat).toFixed(2)+(lat>=0?'° N':'° S')+', '+Math.abs(lon).toFixed(2)+(lon>=0?'° E':'° W')]]){const n=document.createElement(tag);n.textContent=str;info.append(n)}map.querySelectorAll('[data-map-index]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.mapIndex===idx)))};
map.addEventListener('click',e=>{const f=e.target.closest('[data-map-filter]');if(f){const filter=f.dataset.mapFilter;map.querySelectorAll('[data-map-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===f)));map.querySelectorAll('[data-map-index]').forEach(n=>n.toggleAttribute('hidden',filter!=='All'&&n.dataset.mapCat!==filter));info.textContent='Select a place in this category.';return}const b=e.target.closest('[data-map-index]');if(b)select(+b.dataset.mapIndex)});
map.addEventListener('keydown',e=>{const b=e.target.closest('g[data-map-index]');if(b&&['Enter',' '].includes(e.key)){e.preventDefault();select(+b.dataset.mapIndex)}})});

/* The Observatory is always reachable, including standalone articles. */
(()=>{const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('editorial.css?v=github-5',document.baseURI).href;document.head.append(css);
 const header=document.querySelector('.v-nav-inner');if(!header||header.querySelector('.phi-ring-return'))return;
 const local=location.pathname.includes('/library/');const dest=local?new URL('../',document.baseURI):new URL('observatory.html',document.baseURI);
 const a=document.createElement('a');a.className='phi-ring-return';a.href=dest.href;a.innerHTML='<span class="ring-icon" aria-hidden="true">Φ</span><span>Observatory</span>';a.setAttribute('aria-label','Return to the Observatory rings');
 const brand=header.querySelector('.v-brand');brand?.after(a);
 if(local&&brand){brand.href=dest.href;brand.removeAttribute('data-route');brand.classList.remove('route-link')}
})();
