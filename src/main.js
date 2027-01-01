import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.querySelector('.menu-toggle'),header=document.querySelector('.site-header');
menu?.addEventListener('click',()=>{const open=header.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){header?.classList.remove('nav-open');menu?.setAttribute('aria-expanded','false')}});
header?.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('nav-open');menu?.setAttribute('aria-expanded','false')}));
document.querySelectorAll('.tool-filter button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tool-filter button').forEach(b=>b.classList.toggle('active',b===btn));document.querySelectorAll('.tool').forEach(t=>t.hidden=btn.dataset.filter!=='all'&&t.dataset.category!==btn.dataset.filter)}));
document.querySelectorAll('.tool').forEach(t=>{const img=t.querySelector('img');if(img)img.addEventListener('error',()=>{const fallback=document.createElement('span');fallback.className='tool-mark';fallback.textContent=t.dataset.name.split(/\s+/).map(w=>w[0]).slice(0,2).join('');img.replaceWith(fallback)},{once:true});t.addEventListener('click',()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.toggle('selected',x===t));const p=document.querySelector('.tool-detail');p.querySelector('span').textContent=t.dataset.category.toUpperCase();p.querySelector('strong').textContent=t.dataset.name;p.querySelector('p').textContent=t.dataset.desc})});
function particleName(){
 const canvas=document.querySelector('.name-particles'),name=document.querySelector('.hero-name');
 if(!canvas||!name||reduced)return;
 const ctx=canvas.getContext('2d');let w=0,h=0,dpr=Math.min(devicePixelRatio||1,2),dots=[],shards=[],raf=0,last=0,prior=performance.now(),emit=[];
 const rand=(a,b)=>a+Math.random()*(b-a);
 function resize(){
  const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const nr=name.getBoundingClientRect(),cr=canvas.getBoundingClientRect(),off=document.createElement('canvas'),o=off.getContext('2d');
  off.width=Math.ceil(w);off.height=Math.ceil(h);o.font=getComputedStyle(name).font;o.textAlign='center';o.textBaseline='middle';o.fillStyle='#fff';
  o.fillText(name.textContent.trim(),nr.left-cr.left+nr.width/2,nr.top-cr.top+nr.height/2);
  const pixels=o.getImageData(0,0,off.width,off.height).data;
  const mask=(x,y)=>x>=0&&y>=0&&x<off.width&&y<off.height&&pixels[(Math.floor(y)*off.width+Math.floor(x))*4+3]>90;
  emit=[];
  for(let y=1;y<h-1;y+=3)for(let x=1;x<w-1;x+=3)if(mask(x,y)&&(!mask(x-3,y)||!mask(x+3,y)||!mask(x,y-3)||!mask(x,y+3)))emit.push({x,y});
  const cx=nr.left-cr.left+nr.width/2,cy=nr.top-cr.top+nr.height/2;
  const source=()=>emit[Math.floor(Math.random()*Math.max(1,emit.length))]||{x:cx,y:cy};
  const launch=(s,speed)=>{const a=Math.atan2(s.y-cy,s.x-cx)+rand(-.45,.45);return{x:s.x,y:s.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:0,max:rand(100,210),size:rand(.6,1.8)}};
  dots=Array.from({length:Math.min(260,Math.max(100,emit.length/2|0))},()=>launch(source(),rand(.18,.75)));
  shards=Array.from({length:24},(_,i)=>{const p=launch(source(),rand(.22,.62));return{...p,angle:rand(0,6.28),spin:rand(-.012,.012),radius:rand(5,14),hue:i%4}});
 }
 resize();
 const onResize=()=>resize();addEventListener('resize',onResize,{passive:true});
 function draw(now){
  raf=requestAnimationFrame(draw);if(document.hidden)return;
  const dt=Math.min((now-prior)/16.67,2);prior=now;if(now-last<25)return;last=now;
  ctx.clearRect(0,0,w,h);
  for(const p of dots){
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.life+=dt;
   if(p.life>p.max||p.x<0||p.x>w||p.y<0||p.y>h){const nr=name.getBoundingClientRect(),cr=canvas.getBoundingClientRect(),cx=nr.left-cr.left+nr.width/2,cy=nr.top-cr.top+nr.height/2,s=emit[Math.floor(Math.random()*Math.max(1,emit.length))]||{x:cx,y:cy},a=Math.atan2(s.y-cy,s.x-cx)+rand(-.5,.5),v=rand(.18,.75);Object.assign(p,{x:s.x,y:s.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0,max:rand(100,210),size:rand(.6,1.8)});}
   const alpha=Math.sin(Math.PI*p.life/p.max)*.72;ctx.beginPath();ctx.fillStyle='rgba(222,198,128,'+alpha+')';ctx.shadowBlur=10;ctx.shadowColor='rgba(214,183,103,.9)';ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
  }
  for(const p of shards){
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.angle+=p.spin*dt;p.life+=dt;
   if(p.x<12||p.x>w-12)p.vx*=-1;if(p.y<12||p.y>h-12)p.vy*=-1;
   if(p.life>p.max){const nr=name.getBoundingClientRect(),cr=canvas.getBoundingClientRect(),cx=nr.left-cr.left+nr.width/2,cy=nr.top-cr.top+nr.height/2,s=emit[Math.floor(Math.random()*Math.max(1,emit.length))]||{x:cx,y:cy},a=Math.atan2(s.y-cy,s.x-cx)+rand(-.6,.6),v=rand(.22,.62);Object.assign(p,{x:s.x,y:s.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0,max:rand(140,240),angle:rand(0,6.28),radius:rand(5,14)});}
   const alpha=.10+Math.sin(Math.PI*p.life/p.max)*.22,rad=p.radius;
   ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.shadowBlur=18;ctx.shadowColor='rgba(214,183,103,.55)';
   ctx.beginPath();ctx.moveTo(-rad,-rad*.55);ctx.lineTo(rad*.75,-rad);ctx.lineTo(rad,rad*.5);ctx.lineTo(-rad*.5,rad);ctx.closePath();
   ctx.fillStyle='rgba(220,205,163,'+alpha+')';ctx.fill();ctx.strokeStyle='rgba(241,226,184,'+(alpha+.15)+')';ctx.lineWidth=.8;ctx.stroke();
   ctx.beginPath();ctx.moveTo(-rad,-rad*.55);ctx.lineTo(rad*.75,-rad);ctx.lineTo(-rad*.5,rad);ctx.strokeStyle='rgba(255,255,255,'+(alpha*.8)+')';ctx.stroke();ctx.restore();
  }
  ctx.shadowBlur=0;
 }
 raf=requestAnimationFrame(draw);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else{prior=performance.now();raf=requestAnimationFrame(draw);}});
}
particleName();
function motion(){
 if(reduced)return;
 try{
  gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
  gsap.from('.welcome-copy',{y:45,opacity:0,duration:1.2,ease:'power3.out'});
  // Let the opening identity linger and move with the visitor's scroll.
  gsap.to('.welcome-copy',{y:-115,opacity:.18,ease:'none',scrollTrigger:{trigger:'.welcome',start:'top top',end:'bottom top',scrub:1.15}});
  gsap.to('.hero-orbit-label',{y:-70,opacity:0,ease:'none',scrollTrigger:{trigger:'.welcome',start:'top top',end:'bottom top',scrub:1.1}});
  
  const track=document.querySelector('.story-track');
  if(track&&innerWidth>767){
   const dist=()=>track.scrollWidth-innerWidth;
   gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.story-section',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1.25,invalidateOnRefresh:true}});
   gsap.to('.story-progress-fill',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.story-section',start:'top top',end:()=>'+='+dist(),scrub:true}});
  }
  // Scroll-scrubbed typography reveal. The SVG letterforms are cut-outs,
  // so the actual selected-work gallery is visible through the expanding word.
  const workReveal=document.querySelector('.work-reveal');
  if(workReveal){
   const word=workReveal.querySelector('.work-reveal__word');
   const solid=workReveal.querySelector('.work-reveal__solid');
   const copy=workReveal.querySelector('.work-reveal__copy');
   const index=workReveal.querySelector('.work-reveal__index');
   if(word && solid && copy){
    const timeline=gsap.timeline({scrollTrigger:{
     trigger:workReveal,start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true
    }});
    timeline.fromTo(word,{scale:1},{scale:7.2,ease:'none'},0);
    timeline.to(copy.querySelectorAll('h2, p'),{color:'#F7F6F2',ease:'none'},.18);
    timeline.to(copy.querySelector('h2 em'),{color:'#AE9859',ease:'none'},.18);
    timeline.to(copy.querySelector('.eyebrow'),{color:'#AE9859',ease:'none'},.18);
    timeline.to(copy,{autoAlpha:0,y:-20,ease:'none'},.58);
    if(index)timeline.to(index,{autoAlpha:0,ease:'none'},.32);
    // A restrained final dark settle; the underlying gallery remains visible
    // through the type mask throughout the reveal.
    timeline.to(solid,{opacity:.12,ease:'none'},.78);
   }
  }
  // Section-to-section transitions: a restrained rise, reveal and content cascade.
  gsap.utils.toArray('.section-transition:not(.work-gallery)').forEach((section,index)=>{
   gsap.fromTo(section,
    {y:64,autoAlpha:.45,clipPath:'inset(0% 0% 7% 0%)'},
    {y:0,autoAlpha:1,clipPath:'inset(0% 0% 0% 0%)',ease:'none',
     scrollTrigger:{trigger:section,start:'top 92%',end:'top 42%',scrub:.85,invalidateOnRefresh:true}});
   const kicker=section.querySelector('.section-kicker');
   if(kicker)gsap.fromTo(kicker,{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:.75,ease:'power3.out',scrollTrigger:{trigger:kicker,start:'top 88%',toggleActions:'play none none reverse'}});
   const heading=section.querySelector('h2');
   if(heading)gsap.fromTo(heading,{y:58,autoAlpha:0,clipPath:'inset(0 0 100% 0)'},{y:0,autoAlpha:1,clipPath:'inset(0 0 0% 0)',duration:1.05,ease:'power4.out',scrollTrigger:{trigger:heading,start:'top 86%',toggleActions:'play none none reverse'}});
   const copy=section.querySelectorAll(':scope > .about-grid, :scope > .experience-heading, :scope > .experience-columns, :scope > .work-heading, :scope > .case-grid, :scope > .leadership-heading, :scope > .leadership-intro, :scope > .leadership-detail-grid, :scope > .technology-intro, :scope > .tool-filter, :scope > .tool-grid, :scope > .tool-detail, :scope > .education-layout, :scope > .contact-layout');
   copy.forEach((el,i)=>gsap.fromTo(el,{y:38,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,delay:i*.08,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}}));
  });
  gsap.utils.toArray('.industry-card,.market-card,.case-card:not(.work-gallery .case-card),.leadership-detail-grid article,.leadership-stat,.tool,.education-records article,.contact-layout').forEach((el,i)=>{
   gsap.from(el,{y:42,opacity:0,duration:.8,delay:(i%4)*.06,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}});
  });
  // Case-study pages use vertical scroll reveals rather than the homepage's horizontal story track.
  const casePage=document.querySelector('.case-page');
  if(casePage){
   // Keep case-study copy visible even when iOS restores a page mid-scroll.
   gsap.utils.toArray('.case-page > .section-kicker,.case-page > .eyebrow,.case-page > h1,.case-page > .sub-lead,.case-page > .case-visual,.case-page > section,.case-page > .sub-note,.case-page > .case-navigation').forEach((el,i)=>{
    gsap.fromTo(el,{y:26},{y:0,duration:.8,delay:(i%3)*.045,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
   });
   gsap.utils.toArray('.case-page section').forEach(section=>{
    const label=section.querySelector('small'),heading=section.querySelector('h2'),paragraphs=section.querySelectorAll('p');
    if(label)gsap.fromTo(label,{x:-22,opacity:.45},{x:0,opacity:1,duration:.65,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 82%',once:true}});
    if(heading)gsap.fromTo(heading,{y:24,clipPath:'inset(0 0 35% 0)'},{y:0,clipPath:'inset(0 0 0% 0)',duration:.9,ease:'power3.out',scrollTrigger:{trigger:heading,start:'top 84%',once:true}});
    if(paragraphs.length)gsap.fromTo(paragraphs,{y:18},{y:0,stagger:.12,duration:.7,ease:'power2.out',scrollTrigger:{trigger:paragraphs[0],start:'top 88%',once:true}});
   });
  }
  // Give photography a restrained depth move instead of a static fade.
  gsap.utils.toArray('.case-image img,.story-panel img,.about-portrait img').forEach(img=>{
   gsap.fromTo(img,{scale:1.1},{scale:1,ease:'none',scrollTrigger:{trigger:img,start:'top bottom',end:'bottom top',scrub:.7}});
  });
  // Career timeline: draw the rail with scroll and stagger the three milestones.
  const career=document.querySelector('.career-growth');
  if(career){
   const fill=career.querySelector('.career-growth-rail-fill');
   const vertical=matchMedia('(max-width:767px)').matches;
   if(fill)gsap.fromTo(fill,{scaleX:vertical?1:0,scaleY:vertical?0:1},{scaleX:1,scaleY:1,ease:'none',scrollTrigger:{trigger:career,start:'top 72%',end:'bottom 55%',scrub:.9,invalidateOnRefresh:true}});
   gsap.fromTo(career.querySelectorAll('.career-growth-stops article'),{y:28,autoAlpha:.65},{y:0,autoAlpha:1,stagger:.2,duration:.8,ease:'power3.out',scrollTrigger:{trigger:career,start:'top 78%',once:true}});
  }
  document.querySelectorAll('.industry-card').forEach(el=>{
   el.addEventListener('click',()=>{
    document.querySelectorAll('.industry-card').forEach(card=>card.classList.toggle('is-active',card===el));
    const summary=document.querySelector('.experience-summary>p');
    if(summary)summary.textContent=el.dataset.industry+' — '+el.querySelector('.industry-description').textContent+'. My experience across sectors means adapting acquisition, customer experience and commercial decisions to the economics and behaviour of each business.';
   });
  });
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
   a.addEventListener('click',e=>{
    const target=document.querySelector(a.getAttribute('href'));
    if(target){e.preventDefault();gsap.to(window,{duration:1,scrollTo:{y:target,offsetY:70},ease:'power3.inOut'});}
   });
  });
 }catch(e){console.warn('Motion enhancement unavailable; content remains accessible.',e);}
}
motion();
