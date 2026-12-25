/* Phi Observatory: seeded starfield + sparse, bounded interactive starlight.
   No moving planets, no continuous scroll animation, no audio. */
(() => {
  'use strict';
  const sky = document.getElementById('observatory-sky');
  const spark = document.getElementById('phi-starlight');
  const arrival = document.getElementById('observatory-arrival');
  const toggle = document.getElementById('starlight-toggle');
  if (!sky || !spark || !arrival || !toggle) return;
  const sctx = sky.getContext('2d'), pctx = spark.getContext('2d');
  if (!sctx || !pctx) { toggle.hidden = true; return; }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  try {paused = localStorage.getItem('phi-starlight-paused') === '1'} catch {}
  let visible = false, sw = 0, sh = 0, vw = 0, vh = 0, dpr = 1;
  let timer = 0, raf = 0, last = 0, particles = [], meteors = [], stars = [];
  const rnd = (seed) => () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
  const canMove = () => !paused && !reduced.matches && !document.hidden;
  const screen = (el, ctxt, w, h) => {
    el.width = Math.max(1, Math.round(w*dpr)); el.height = Math.max(1, Math.round(h*dpr));
    ctxt.setTransform(dpr,0,0,dpr,0,0);
  };
  const fourPoint = (ctx, x, y, radius, color, alpha) => {
    ctx.save(); ctx.translate(x,y);ctx.globalAlpha=alpha;ctx.fillStyle=color;
    ctx.beginPath();ctx.moveTo(0,-radius);ctx.quadraticCurveTo(radius*.13,-radius*.13,radius*.68,0);
    ctx.quadraticCurveTo(radius*.13,radius*.13,0,radius);ctx.quadraticCurveTo(-radius*.13,radius*.13,-radius*.68,0);
    ctx.quadraticCurveTo(-radius*.13,-radius*.13,0,-radius);ctx.fill();ctx.restore();
  };
  const drawSky = () => {
    if (!sw || !sh) return;
    sctx.clearRect(0,0,sw,sh);
    sctx.fillStyle='#06070b'; sctx.fillRect(0,0,sw,sh);
    // Draw a faint diffuse star band. It is decorative, not an astronomical chart.
    const band=sctx.createRadialGradient(sw*.78,sh*.15,0,sw*.76,sh*.21,Math.max(sw,sh)*.62);
    band.addColorStop(0,'#182231');band.addColorStop(.45,'#10151e');band.addColorStop(1,'#06070b00');
    sctx.fillStyle=band;sctx.fillRect(0,0,sw,sh);
    for (const st of stars) {
      sctx.globalAlpha=st.a; sctx.fillStyle=st.color;
      sctx.beginPath();sctx.arc(st.x,st.y,st.r,0,Math.PI*2);sctx.fill();
      if(st.bright) fourPoint(sctx,st.x,st.y,st.r*3.5,st.color,st.a*.85);
    }
    sctx.globalAlpha=1;
  };
  function resize() {
    dpr=Math.min(devicePixelRatio||1,2);vw=innerWidth;vh=innerHeight;screen(spark,pctx,vw,vh);
    const rect=arrival.getBoundingClientRect();
    if(rect.width>0&&rect.height>0){
      sw=rect.width;sh=rect.height;screen(sky,sctx,sw,sh);
      const random=rnd(891331),count=Math.min(850,Math.round(sw*sh/1350));
      stars=Array.from({length:count},(_,i)=>{
        const r=random(),bright=r>.986;
        const x=random()*sw,y=random()*sh;
        return {x,y,r:bright?1.4:r>.9?.92:.32+random()*.5,a:bright?.95:.18+random()*.57,color:i%9===0?'#f8d7a0':i%5===0?'#a4b6d6':'#e0e5ee',bright};
      });
      drawSky();
    }
  }
  function syncUI(){
    toggle.setAttribute('aria-pressed',String(paused||reduced.matches));
    const off=paused||reduced.matches;
    toggle.innerHTML='Motion <span aria-hidden="true">'+(off?'▶':'Ⅱ')+'</span>';
    toggle.setAttribute('aria-label', reduced.matches?'Motion disabled by your device preference':off?'Resume starlight effects':'Pause starlight effects');
    toggle.title=toggle.getAttribute('aria-label');
    toggle.disabled=reduced.matches;
  }
  function stop(){
    clearTimeout(timer);timer=0;cancelAnimationFrame(raf);raf=0;last=0;
    particles=[];meteors=[];pctx.clearRect(0,0,vw,vh);
  }
  function schedule(){
    clearTimeout(timer);timer=0;
    if(!visible||!canMove()) return;
    timer=setTimeout(()=>{
      timer=0;if(!visible||!canMove())return;
      const rect=arrival.getBoundingClientRect(),w=rect.width,h=rect.height;
      // The meteor lives in one fixed screen coordinate system; no separate planet layers.
      const x=rect.left+w*(.58+Math.random()*.36),y=Math.max(0,rect.top+h*(.025+Math.random()*.20));
      const vx=-470-Math.random()*140,vy=205+Math.random()*90;
      meteors.push({x,y,vx,vy,age:0,life:1.08});start();schedule();
    },4800+Math.random()*5600);
  }
  function start(){if(!raf){last=0;raf=requestAnimationFrame(frame)}}
  function frame(ts){
    raf=0;if(!canMove()){stop();return;}
    const dt=last?Math.min(.034,(ts-last)/1000):.016;last=ts;
    pctx.clearRect(0,0,vw,vh);
    const rect=arrival.getBoundingClientRect();
    if(visible){
      pctx.save();pctx.beginPath();pctx.rect(rect.x,rect.y,rect.width,rect.height);pctx.clip();
      for(const m of meteors){
        m.age+=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;
        const a=Math.sin(Math.PI*Math.min(1,m.age/m.life));
        const len=Math.hypot(m.vx,m.vy),tx=m.x-m.vx/len*145,ty=m.y-m.vy/len*145;
        let g=pctx.createLinearGradient(tx,ty,m.x,m.y);
        g.addColorStop(0,'#e9d6a800');g.addColorStop(.68,'#e9d6a866');g.addColorStop(1,'#f5ebd4');
        pctx.globalAlpha=a*.8;pctx.strokeStyle=g;pctx.lineWidth=1.2;
        pctx.beginPath();pctx.moveTo(tx,ty);pctx.lineTo(m.x,m.y);pctx.stroke();
        fourPoint(pctx,m.x,m.y,3.3,'#fff2d3',a);
      }
      pctx.restore();
      meteors=meteors.filter(m=>m.age<m.life);
    }else meteors=[];
    for(const p of particles){
      p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=28*dt;
      const opacity=Math.max(0,1-p.age/p.life);
      fourPoint(pctx,p.x,p.y,p.r*(.5+.5*opacity),p.color,opacity*.88);
    }
    particles=particles.filter(p=>p.age<p.life);
    pctx.globalAlpha=1;
    if(particles.length||meteors.length)raf=requestAnimationFrame(frame);else last=0;
  }
  const burst=(e)=>{
    if(!canMove()||e.detail===0||e.button!==0||e.target.closest('input,textarea,select,[contenteditable]'))return;
    const onPaper=e.target.closest('.article-paper,.learn-detail-shell,.institute-detail-shell');
    for(let i=0;i<10;i++){
      let a=Math.random()*Math.PI*2,s=32+Math.random()*114;
      particles.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s,age:0,life:.43+Math.random()*.24,r:2.2+Math.random()*2.8,color:onPaper?'#9b7531':i%3===0?'#b1c9ed':'#f3d4a0'});
    }
    particles=particles.slice(-65);start();
  };
  toggle.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('phi-starlight-paused',paused?'1':'0')}catch{}stop();syncUI();schedule()});
  document.addEventListener('click',burst,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{stop();schedule()});
  reduced.addEventListener('change',()=>{stop();syncUI();schedule()});
  window.addEventListener('resize',resize,{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(arrival);
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){resize();schedule()}else{clearTimeout(timer);timer=0;meteors=[]}}, {threshold:.15}).observe(arrival);
  }else{visible=true;schedule()}
  resize();syncUI();
})();
