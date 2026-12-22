
(()=>{
 const viewport=document.getElementById('grand-timeline'),scrub=document.getElementById('timeline-scrubber');if(!viewport||!scrub)return;
 const maximum=()=>Math.max(0,viewport.scrollWidth-viewport.clientWidth);
 const clamp=n=>Math.max(0,Math.min(maximum(),n));
 const jump=left=>viewport.scrollTo({left:clamp(left),behavior:'instant'});
 const sync=()=>{const max=maximum();scrub.value=max?String(Math.round(viewport.scrollLeft/max*100)):'0';};
 const step=direction=>jump(viewport.scrollLeft+direction*Math.max(260,viewport.clientWidth*.72));
 document.querySelectorAll('[data-timeline-step]').forEach(b=>b.addEventListener('click',()=>step(Number(b.dataset.timelineStep)||1)));
 document.querySelectorAll('[data-timeline-jump]').forEach(b=>b.addEventListener('click',()=>jump(b.dataset.timelineJump==='end'?maximum():0)));
 scrub.addEventListener('input',()=>jump(maximum()*Number(scrub.value)/100));viewport.addEventListener('scroll',sync,{passive:true});
 viewport.addEventListener('keydown',e=>{
  if(e.target!==viewport)return;
  if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();if(e.key==='Home')jump(0);else if(e.key==='End')jump(maximum());else step(e.key==='ArrowRight'?1:-1)}
 });
 let pointer=null,suppressClick=false;
 viewport.addEventListener('pointerdown',e=>{
  // Touch keeps native two-axis panning and inertia. Mouse dragging is explicit
  // and never starts a text selection or a competing smooth-scroll operation.
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('a,button,input,select,textarea'))return;
  const r=viewport.getBoundingClientRect();
  if(e.clientX>=r.left+viewport.clientWidth||e.clientY>=r.top+viewport.clientHeight)return;
  e.preventDefault();viewport.focus({preventScroll:true});suppressClick=false;
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop,moved:false};
  viewport.setPointerCapture(e.pointerId);
 });
 viewport.addEventListener('pointermove',e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
  if(!pointer.moved&&Math.hypot(dx,dy)<5)return;
  pointer.moved=true;viewport.classList.add('is-dragging');e.preventDefault();
  viewport.scrollTo({left:clamp(pointer.left-dx),top:Math.max(0,pointer.top-dy),behavior:'instant'});
 });
 const finish=e=>{
  if(!pointer||(e&&e.pointerId!==pointer.id))return;
  const id=pointer.id;suppressClick=pointer.moved;pointer=null;viewport.classList.remove('is-dragging');
  // Releasing capture changes no CSS scroll mode and never rewrites scrollLeft.
  if(viewport.hasPointerCapture(id))viewport.releasePointerCapture(id);sync();
 };
 viewport.addEventListener('pointerup',finish);viewport.addEventListener('pointercancel',finish);
 viewport.addEventListener('lostpointercapture',()=>{pointer=null;viewport.classList.remove('is-dragging')});
 viewport.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();suppressClick=false}},true);
 addEventListener('resize',sync,{passive:true});sync();
})();

