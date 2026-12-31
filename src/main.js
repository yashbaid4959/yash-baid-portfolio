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
function particleName(){const canvas=document.querySelector('.name-particles'),name=document.querySelector('.hero-name');if(!canvas||!name||reduced)return;const ctx=canvas.getContext('2d');let w,h,dpr=Math.min(devicePixelRatio||1,2),particles=[],raf,last=0;const rand=(a,b)=>a+Math.random()*(b-a);function resize(){w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const r=name.getBoundingClientRect(),c=canvas.getBoundingClientRect(),off=document.createElement('canvas'),o=off.getContext('2d');off.width=w;off.height=h;const fs=parseFloat(getComputedStyle(name).fontSize);o.font=getComputedStyle(name).font;o.textAlign='center';o.textBaseline='middle';o.fillStyle='#fff';o.fillText(name.textContent.trim(),r.left-c.left+r.width/2,r.top-c.top+r.height/2);const data=o.getImageData(0,0,w,h).data,mask=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&data[(Math.floor(y)*w+Math.floor(x))*4+3]>90,emit=[];for(let y=1;y<h-1;y+=3)for(let x=1;x<w-1;x+=3)if(mask(x,y)&&(!mask(x-3,y)||!mask(x+3,y)||!mask(x,y-3)||!mask(x,y+3)))emit.push({x,y});particles=Array.from({length:Math.min(emit.length,420)},()=>{const s=emit[Math.floor(Math.random()*emit.length)];return spawn(s)});function spawn(s){const cx=r.left-c.left+r.width/2,cy=r.top-c.top+r.height/2,dx=s.x-cx,dy=s.y-cy,l=Math.hypot(dx,dy)||1;return{x:s.x,y:s.y,vx:dx/l*rand(.12,.42)+rand(-.08,.08),vy:dy/l*rand(.12,.42)+rand(-.08,.08),life:rand(0,1),max:rand(100,190),size:rand(.65,1.65),source:s}}}resize();addEventListener('resize',resize);const glass=[];let prior=performance.now();function draw(t){raf=requestAnimationFrame(draw);if(document.hidden)return;const dt=Math.min((t-prior)/16.67,2);prior=t;if(t-last<24)return;last=t;ctx.clearRect(0,0,w,h);for(let i=0;i<particles.length;i++){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1.001;p.vy*=1.001;p.life+=dt;if(p.life>p.max||p.x<0||p.x>w||p.y<0||p.y>h){const s=p.source,cx=w/2,cy=h/2,dx=s.x-cx,dy=s.y-cy,l=Math.hypot(dx,dy)||1;p.x=s.x;p.y=s.y;p.vx=dx/l*rand(.12,.42)+rand(-.08,.08);p.vy=dy/l*rand(.12,.42)+rand(-.08,.08);p.life=0;p.max=rand(100,190)}const alpha=Math.sin(Math.PI*p.life/p.max)*.65;ctx.beginPath();ctx.fillStyle='rgba(222,198,128,'+alpha+')';ctx.shadowBlur=8;ctx.shadowColor='rgba(214,183,103,.75)';ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}ctx.shadowBlur=0}raf=requestAnimationFrame(draw);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else{prior=performance.now();raf=requestAnimationFrame(draw)}})}
particleName();
function motion(){
 if(reduced)return;
 try{
  gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
  gsap.from('.welcome-copy',{y:45,opacity:0,duration:1.2,ease:'power3.out'});
  
  const track=document.querySelector('.story-track');
  if(track&&innerWidth>767){
   const dist=()=>track.scrollWidth-innerWidth;
   gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.story-section',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1.25,invalidateOnRefresh:true}});
   gsap.to('.story-progress-fill',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.story-section',start:'top top',end:()=>'+='+dist(),scrub:true}});
  }
  // Scroll-linked SVG typography mask: the WORK glyphs open onto the dark gallery beneath.
  const workReveal=document.querySelector('.work-reveal');
  if(workReveal){
   const word=workReveal.querySelector('.work-reveal__word');
   const solid=workReveal.querySelector('.work-reveal__solid');
   const copy=workReveal.querySelector('.work-reveal__copy');
   const index=workReveal.querySelector('.work-reveal__index');
   const timeline=gsap.timeline({scrollTrigger:{
    trigger:workReveal,start:'top top',end:'bottom bottom',scrub:1,
    invalidateOnRefresh:true
   }});
   timeline.fromTo(word,{scale:1},{scale:11,ease:'none'},0);
   timeline.fromTo(solid,{opacity:0},{opacity:1,ease:'none'},.82);
   // Crossfade the editorial copy from ink to ivory before it leaves the frame.
   timeline.to(copy.querySelectorAll('h2, p'),{color:'#F7F6F2',ease:'none'},.28);
   timeline.to(copy.querySelector('h2 em'),{color:'#c6ad7b',ease:'none'},.28);
   timeline.to(copy.querySelector('.eyebrow'),{color:'#c6ad7b',ease:'none'},.28);
   timeline.to(copy,{opacity:0,y:-24,ease:'none'},.68);
   timeline.to(index,{opacity:0,ease:'none'},.35);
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
  // Draw the career path and reveal its milestones as one connected story.
  const career=document.querySelector('.career-growth');
  if(career){
   const path=career.querySelector('.growth-track'),arrow=career.querySelector('.growth-arrow');
   [path,arrow].filter(Boolean).forEach(el=>{
    const length=el.getTotalLength();
    gsap.fromTo(el,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:career,start:'top 78%',end:'bottom 58%',scrub:.8}});
   });
   gsap.fromTo(career.querySelectorAll('.career-growth-stops article'),{y:34,autoAlpha:.55},{y:0,autoAlpha:1,stagger:.18,duration:.8,ease:'power3.out',scrollTrigger:{trigger:career,start:'top 76%',once:true}});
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
