import './style.css';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.querySelector('.menu-toggle'),header=document.querySelector('.site-header');
menu?.addEventListener('click',()=>{const open=header.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){header?.classList.remove('nav-open');menu?.setAttribute('aria-expanded','false')}});
header?.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('nav-open');menu?.setAttribute('aria-expanded','false')}));
document.querySelectorAll('.tool-filter button').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tool-filter button').forEach(b=>b.classList.toggle('active',b===btn));document.querySelectorAll('.tool').forEach(t=>t.hidden=btn.dataset.filter!=='all'&&t.dataset.category!==btn.dataset.filter)}));
document.querySelectorAll('.tool').forEach(t=>{const img=t.querySelector('img');if(img)img.addEventListener('error',()=>{const fallback=document.createElement('span');fallback.className='tool-mark';fallback.textContent=t.dataset.name.split(/\s+/).map(w=>w[0]).slice(0,2).join('');img.replaceWith(fallback)},{once:true});t.addEventListener('click',()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.toggle('selected',x===t));const p=document.querySelector('.tool-detail');p.querySelector('span').textContent=t.dataset.category.toUpperCase();p.querySelector('strong').textContent=t.dataset.name;p.querySelector('p').textContent=t.dataset.desc})});
function particleName(){const canvas=document.querySelector('.name-particles'),name=document.querySelector('.hero-name');if(!canvas||!name||reduced)return;const ctx=canvas.getContext('2d');let w,h,dpr=Math.min(devicePixelRatio||1,2),particles=[],raf,last=0;const rand=(a,b)=>a+Math.random()*(b-a);function resize(){w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const r=name.getBoundingClientRect(),c=canvas.getBoundingClientRect(),off=document.createElement('canvas'),o=off.getContext('2d');off.width=w;off.height=h;const fs=parseFloat(getComputedStyle(name).fontSize);o.font=getComputedStyle(name).font;o.textAlign='center';o.textBaseline='middle';o.fillStyle='#fff';o.fillText(name.textContent.trim(),r.left-c.left+r.width/2,r.top-c.top+r.height/2);const data=o.getImageData(0,0,w,h).data,mask=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&data[(Math.floor(y)*w+Math.floor(x))*4+3]>90,emit=[];for(let y=1;y<h-1;y+=3)for(let x=1;x<w-1;x+=3)if(mask(x,y)&&(!mask(x-3,y)||!mask(x+3,y)||!mask(x,y-3)||!mask(x,y+3)))emit.push({x,y});particles=Array.from({length:Math.min(emit.length,420)},()=>{const s=emit[Math.floor(Math.random()*emit.length)];return spawn(s)});function spawn(s){const cx=r.left-c.left+r.width/2,cy=r.top-c.top+r.height/2,dx=s.x-cx,dy=s.y-cy,l=Math.hypot(dx,dy)||1;return{x:s.x,y:s.y,vx:dx/l*rand(.12,.42)+rand(-.08,.08),vy:dy/l*rand(.12,.42)+rand(-.08,.08),life:rand(0,1),max:rand(100,190),size:rand(.65,1.65),source:s}}}resize();addEventListener('resize',resize);const glass=[...document.querySelectorAll('.hero-glass')].map((el,i)=>({el,x:0,y:0,vx:[.13,-.1,.08][i],vy:[.09,.07,-.11][i],depth:[1,1.25,.78][i]}));function positionGlass(){const box=canvas.getBoundingClientRect();glass.forEach((g,i)=>{const rect=g.el.getBoundingClientRect();g.x=box.width*([.12,.84,.78][i]);g.y=box.height*([.25,.7,.2][i]);g.el.style.left='0px';g.el.style.top='0px';g.el.style.transform='translate3d('+g.x+'px,'+g.y+'px,0) rotateX('+rand(-8,8)+'deg) rotateY('+rand(-12,12)+'deg) rotateZ('+[24,-26,35][i]+'deg)'})}positionGlass();let prior=performance.now();function draw(t){raf=requestAnimationFrame(draw);if(document.hidden)return;const dt=Math.min((t-prior)/16.67,2);prior=t;if(t-last<24)return;last=t;ctx.clearRect(0,0,w,h);for(const g of glass){const box=name.getBoundingClientRect(),root=canvas.getBoundingClientRect(),nx=box.left-root.left,ny=box.top-root.top,nw=box.width,nh=box.height,margin=52;g.x+=g.vx*dt;g.y+=g.vy*dt;const elw=g.el.offsetWidth,elh=g.el.offsetHeight;if(g.x<nx-margin-elw||g.x+elw>nx+nw+margin){g.vx*=-1;g.x=Math.max(10,Math.min(w-elw-10,g.x))}if(g.y<ny-margin-elh||g.y>ny+nh+margin){g.vy*=-1;g.y=Math.max(100,Math.min(h-100,g.y))}g.el.style.transform='translate3d('+g.x+'px,'+g.y+'px,0) rotateX('+(Math.sin(t*.00022)*12)+'deg) rotateY('+(Math.cos(t*.00019)*17)+'deg) rotateZ('+(Math.sin(t*.00015)*10)+'deg)'}for(let i=0;i<particles.length;i++){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1.001;p.vy*=1.001;p.life+=dt;if(p.life>p.max||p.x<0||p.x>w||p.y<0||p.y>h){const s=p.source,cx=w/2,cy=h/2,dx=s.x-cx,dy=s.y-cy,l=Math.hypot(dx,dy)||1;p.x=s.x;p.y=s.y;p.vx=dx/l*rand(.12,.42)+rand(-.08,.08);p.vy=dy/l*rand(.12,.42)+rand(-.08,.08);p.life=0;p.max=rand(100,190)}const alpha=Math.sin(Math.PI*p.life/p.max)*.65;ctx.beginPath();ctx.fillStyle='rgba(222,198,128,'+alpha+')';ctx.shadowBlur=8;ctx.shadowColor='rgba(214,183,103,.75)';ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}ctx.shadowBlur=0}raf=requestAnimationFrame(draw);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else{prior=performance.now();raf=requestAnimationFrame(draw)}})}
particleName();
async function motion(){
 if(reduced)return;
 try{
  const [{default:gsap},{ScrollTrigger},{ScrollToPlugin}]=await Promise.all([import('gsap'),import('gsap/ScrollTrigger'),import('gsap/ScrollToPlugin')]);
  gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
  gsap.from('.welcome-copy',{y:45,opacity:0,duration:1.2,ease:'power3.out'});
  gsap.from('.hero-glass',{opacity:0,duration:2,stagger:.3,ease:'power2.out'});
  const track=document.querySelector('.story-track');
  if(track&&innerWidth>620){
   const dist=()=>track.scrollWidth-innerWidth;
   gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.story-section',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1.25,invalidateOnRefresh:true}});
   gsap.to('.story-progress-fill',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.story-section',start:'top top',end:()=>'+='+dist(),scrub:true}});
  }
  document.querySelectorAll('.section-transition').forEach(section=>{
   gsap.fromTo(section,{clipPath:'inset(8% 0 8% 0)',opacity:.7},{clipPath:'inset(0% 0 0% 0)',opacity:1,ease:'none',scrollTrigger:{trigger:section,start:'top 88%',end:'top 28%',scrub:.7,onEnter:()=>section.classList.add('is-entering'),onEnterBack:()=>section.classList.add('is-entering'),onLeave:()=>section.classList.add('is-settled'),onLeaveBack:()=>section.classList.remove('is-entering','is-settled')}});
   const kicker=section.querySelector('.section-kicker');
   if(kicker)gsap.from(kicker,{y:18,opacity:0,duration:.8,scrollTrigger:{trigger:section,start:'top 76%'}});
   const heading=section.querySelector('h2');
   if(heading)gsap.from(heading,{y:50,opacity:0,clipPath:'inset(0 0 100% 0)',duration:1,ease:'power3.out',scrollTrigger:{trigger:heading,start:'top 82%'}});
  });
  gsap.utils.toArray('.career-rail>div,.about-facts>div,.industry-card,.market-card,.case-card,.leadership-detail-grid article,.leadership-stat,.tool,.education-records article,.contact-layout').forEach((el,i)=>{
   gsap.from(el,{y:42,opacity:0,duration:.8,delay:(i%4)*.06,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}});
  });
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
