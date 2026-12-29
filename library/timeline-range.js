
(()=>{
 const viewport=document.getElementById('grand-timeline');
 const output=document.getElementById('timeline-visible-range');
 const cards=[...document.querySelectorAll('.timeline-v14 .science-grid .tl-event')];
 const ticks=[...document.querySelectorAll('.timeline-year-tick')];
 if(!viewport||!output||!cards.length)return;
 let pending=false;
 function update(){
  pending=false;
  const v=viewport.getBoundingClientRect();
  if(!v.width)return;
  const visible=[];
  cards.forEach((card,i)=>{
   const r=card.getBoundingClientRect();
   const inView=r.right>v.left+18&&r.left<v.left+viewport.clientWidth-18;
   ticks[i]?.classList.toggle('is-in-view',inView);
   if(inView)visible.push(i);
  });
  if(visible.length){
   const first=ticks[visible[0]],last=ticks[visible.at(-1)];
   const a=first.dataset.period,b=last.dataset.period;
   output.textContent=visible.length===1?a:a+' → '+b;
  }
 }
 function request(){if(!pending){pending=true;requestAnimationFrame(update)}}
 viewport.addEventListener('scroll',request,{passive:true});
 new ResizeObserver(request).observe(viewport);
 document.addEventListener('click',e=>{if(e.target.closest('.route-link'))request()});
 update();
 document.documentElement.dataset.visualEdition='v14';
})();

