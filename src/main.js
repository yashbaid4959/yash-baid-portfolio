import './style.css';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.querySelector('.menu-toggle'),header=document.querySelector('.site-header');
menu?.addEventListener('click',()=>{const open=header.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header?.classList.contains('nav-open')){header.classList.remove('nav-open');menu?.setAttribute('aria-expanded','false');menu?.focus()}});
header?.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('nav-open');menu?.setAttribute('aria-expanded','false')}));
async function createNetwork(canvas,gsap,THREE){
 if(!canvas||reduced||!window.WebGLRenderingContext)return;
 const compact=matchMedia('(max-width:760px)').matches,renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!compact,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,compact?1:1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x282828,.035);
 const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,13);
 const world=new THREE.Group();scene.add(world);const layers=new THREE.Group();world.add(layers);const nodes=[];
 const olive=new THREE.Color(0x737b55),gold=new THREE.Color(0xae9859);
 for(let layer=0;layer<4;layer++){
  const group=new THREE.Group();group.position.z=-layer*1.35;layers.add(group);const count=compact?34:60,pts=[];
  for(let i=0;i<count;i++){const x=(Math.random()-.5)*(10+layer),y=(Math.random()-.5)*(5.5+layer*.6)+Math.sin(x*.55+layer)*.4,z=(Math.random()-.5)*.8;pts.push(x,y,z);
   const dot=new THREE.Mesh(new THREE.IcosahedronGeometry(.025+Math.random()*.045,1),new THREE.MeshStandardMaterial({color:Math.random()>.8?gold:olive,emissive:olive,emissiveIntensity:.7,roughness:.3,metalness:.2}));dot.position.set(x,y,z);group.add(dot);nodes.push({dot,base:dot.position.clone(),phase:Math.random()*6.28});
  }
  for(let i=0;i<count;i++)for(let k=i+1;k<count;k++){const a=new THREE.Vector3(pts[i*3],pts[i*3+1],pts[i*3+2]),b=new THREE.Vector3(pts[k*3],pts[k*3+1],pts[k*3+2]);if(a.distanceTo(b)<1.6&&Math.random()>.5){const curve=new THREE.QuadraticBezierCurve3(a,new THREE.Vector3((a.x+b.x)/2,(a.y+b.y)/2+.2,a.z+.1),b);group.add(new THREE.Mesh(new THREE.TubeGeometry(curve,10,.006,4,false),new THREE.MeshBasicMaterial({color:layer%2?gold:olive,transparent:true,opacity:.32})))}} 
  const cloud=new THREE.BufferGeometry();cloud.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));group.add(new THREE.Points(cloud,new THREE.PointsMaterial({color:0xe5e0da,size:compact?.025:.035,transparent:true,opacity:.32})));
 }
 const glass=new THREE.MeshPhysicalMaterial({color:0xe5e0da,transparent:true,opacity:.055,roughness:.12,metalness:.18,side:THREE.DoubleSide});
 for(let i=0;i<7;i++){const pane=new THREE.Mesh(new THREE.PlaneGeometry(1.1,5.5),glass);pane.position.set(-5.4+i*1.8,.1,-2.5-(i%3)*.65);pane.rotation.y=(i-3)*-.08;layers.add(pane)}
 scene.add(new THREE.HemisphereLight(0xfbf8f3,0x4f533f,1.8));const key=new THREE.DirectionalLight(0xfbf8f3,2.6);key.position.set(-5,5,8);scene.add(key);const point=new THREE.PointLight(0xae9859,28,20);point.position.set(4,1,4);scene.add(point);
 const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
 let active=false,raf=0,last=0;const draw=t=>{if(!active)return;if(t-last>(compact?40:18)){const time=t*.00025;nodes.forEach(n=>n.dot.position.y=n.base.y+Math.sin(time*2+n.phase)*.1);world.rotation.y=Math.sin(time*.7)*.07;world.rotation.x=Math.cos(time*.5)*.025;renderer.render(scene,camera);last=t}raf=requestAnimationFrame(draw)};
 const io=new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)draw(performance.now());else cancelAnimationFrame(raf)},{threshold:.01});io.observe(canvas);active=true;draw(0);
 const hero=document.querySelector('.hero');if(hero){const tl=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom bottom',scrub:1.2,invalidateOnRefresh:true}});tl.to(world.rotation,{y:.42,x:-.1,ease:'none'},0).to(world.position,{x:-1.3,y:-.45,z:-1.8,ease:'none'},0).to(camera.position,{x:.9,y:.25,z:9.2,ease:'none'},0).to(layers.scale,{x:1.25,y:1.2,z:1.15,ease:'none'},.28);nodes.forEach((n,i)=>{const p=n.base;tl.to(n.dot.position,{x:p.x+(p.x>0?-.3:.3),y:p.y*.72,z:p.z+.45,ease:'none'},.18+(i%17)*.018)})}
}
async function enhance(){const canvas=document.querySelector('.hero-canvas');if(!canvas||reduced)return;try{const[{default:gsap},THREE]=await Promise.all([import('gsap'),import('three')]);const{ScrollTrigger}=await import('gsap/ScrollTrigger');gsap.registerPlugin(ScrollTrigger);await createNetwork(canvas,gsap,THREE);
 gsap.from('.hero-copy',{y:35,opacity:0,duration:1.1,ease:'power2.out',delay:.15});gsap.from('.hero-proof',{y:25,opacity:0,duration:.9,ease:'power2.out',delay:.45});
 gsap.utils.toArray('.intro-band,.profile-layout,.career-timeline,.leadership-heading,.leadership-cards,.case-card,.technology-intro,.tech-layout,.education-layout,.contact-layout').forEach(el=>gsap.from(el,{y:32,opacity:0,duration:.75,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 }catch(e){console.warn('Motion enhancement unavailable; static content remains available.',e);canvas.style.display='none'}}
enhance();