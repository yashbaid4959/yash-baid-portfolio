import './style.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const canvas=document.querySelector('.hero-canvas');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=document.querySelector('.menu-toggle'),header=document.querySelector('.site-header');
menu?.addEventListener('click',()=>{const open=header.classList.toggle('nav-open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
header?.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{header.classList.remove('nav-open');menu?.setAttribute('aria-expanded','false')}));
function createWorld(){
 if(!canvas||reduced||!window.WebGLRenderingContext)return;
 let renderer,scene,camera,group,frame=0,active=false,observer;
 try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(36,1,.1,80);camera.position.set(0,.1,12);
  group=new THREE.Group();scene.add(group);
  const stone=new THREE.MeshPhysicalMaterial({color:0xe5e0da,roughness:.48,metalness:.08,clearcoat:.22});
  const olive=new THREE.MeshPhysicalMaterial({color:0x4f533f,roughness:.34,metalness:.18,clearcoat:.45});
  const gold=new THREE.MeshStandardMaterial({color:0xae9859,metalness:.7,roughness:.28});
  const dark=new THREE.MeshStandardMaterial({color:0x282828,metalness:.35,roughness:.38});
  // Three flowing architectural ribbons form an open, evolving portal.
  function ribbon(points,radius,material,segments=180){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)),false,'centripetal');const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,segments,radius,12,false),material);group.add(mesh);return mesh}
  ribbon([[-3.9,-2.1,-.8],[-3.2,-.4,-.6],[-2.8,1.4,-.2],[-1.4,2.25,.25],[.1,2.15,.35],[1.55,1.25,.1],[2.25,-.2,-.25],[2.5,-1.7,-.6]],.23,stone);
  ribbon([[-2.7,-2.35,.2],[-1.7,-1.25,.45],[-1.35,.1,.7],[-.25,1.2,.95],[1.2,1.45,.8],[2.65,.65,.25],[3.3,-.85,-.15]],.13,olive);
  ribbon([[-3.5,-1.55,-1.1],[-2.3,-.85,-.7],[-1.1,-.35,-.3],[.15,.45,.2],[1.5,.9,.45],[2.75,.2,.3],[3.6,-.9,.05]],.035,gold);
  // A quiet stone plane anchors the composition.
  const plinth=new THREE.Mesh(new THREE.BoxGeometry(7.2,.12,3.2),dark);plinth.position.set(0,-2.25,-.5);group.add(plinth);
  const inner=new THREE.Mesh(new THREE.TorusGeometry(1.12,.025,8,120),gold);inner.position.set(.1,.05,.95);inner.scale.set(1.5,1.9,1);group.add(inner);
  // Dispersed architectural fragments settle into the continuous portal as the visitor scrolls.
  const fragments=[];
  const fragmentMaterials=[stone,olive,gold];
  for(let i=0;i<3;i++){
    const arc=new THREE.Mesh(new THREE.TorusGeometry(.72+i*.12,.075,10,64,Math.PI*1.18),fragmentMaterials[i]);
    arc.rotation.set(.2+i*.3,.4-i*.2,Math.PI*(.18+i*.22));
    arc.position.set((i-1)*1.5,1.8-i*.8,-1.8+i*.35);
    arc.scale.set(.9,1.25,.8);
    group.add(arc);
    fragments.push({mesh:arc,origin:arc.position.clone(),rotation:arc.rotation.clone()});
  }
  fragments.forEach((f,i)=>{
    f.mesh.position.set(f.origin.x+(i-1)*1.65,f.origin.y+(i%2?2.1:-2.2),f.origin.z-2.6);
    f.mesh.rotation.set(f.rotation.x+1.1,f.rotation.y-.9,f.rotation.z+1.4);
    f.mesh.scale.setScalar(.68);
  });
  const ambient=new THREE.AmbientLight(0xfbf8f3,1.15);scene.add(ambient);
  const key=new THREE.DirectionalLight(0xfbf8f3,3.2);key.position.set(-4,6,7);scene.add(key);
  const oliveLight=new THREE.PointLight(0x4f533f,42,18,2);oliveLight.position.set(4,1,3);scene.add(oliveLight);
  const goldLight=new THREE.PointLight(0xae9859,24,14,2);goldLight.position.set(-3,-1,4);scene.add(goldLight);
  group.position.set(2.3,-.15,-.5);group.rotation.z=-.12;
  function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  function draw(){if(!active)return;renderer.render(scene,camera);frame=requestAnimationFrame(draw)}
  new ResizeObserver(resize).observe(canvas);resize();
  observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)draw();else cancelAnimationFrame(frame)},{threshold:.01});observer.observe(canvas);active=true;draw();
  const hero=document.querySelector('.hero');
  const timeline=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom bottom',scrub:1,invalidateOnRefresh:true}});
  timeline.fromTo(group.rotation,{y:-.22,x:.08,z:-.12},{y:.16,x:-.04,z:.06,ease:'none'},0)
   .fromTo(group.scale,{x:.82,y:.82,z:.82},{x:1.12,y:1.12,z:1.12,ease:'none'},0)
   .to(group.position,{x:1.1,y:-.45,z:-1.15,ease:'none'},.72)
   .to(camera.position,{x:-.55,y:.25,z:10.4,ease:'none'},.72);
  fragments.forEach((fragment,i)=>{
    timeline.to(fragment.mesh.position,{x:fragment.origin.x,y:fragment.origin.y,z:fragment.origin.z,ease:'none'},.08+i*.1);
    timeline.to(fragment.mesh.rotation,{x:fragment.rotation.x,y:fragment.rotation.y,z:fragment.rotation.z,ease:'none'},.08+i*.1);
    timeline.to(fragment.mesh.scale,{x:1,y:1,z:1,ease:'none'},.08+i*.1);
  });
 }catch(error){console.warn('Architectural scene unavailable; using editorial fallback.',error);canvas.style.display='none'}
}
createWorld();
if(!reduced){
 gsap.from('.hero-copy',{y:35,opacity:0,duration:1.1,ease:'power2.out',delay:.12});
 gsap.from('.hero-proof',{y:25,opacity:0,duration:1,ease:'power2.out',delay:.45});
 gsap.utils.toArray('.project-row').forEach(row=>gsap.from(row,{y:35,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:row,start:'top 88%'}}));
 gsap.utils.toArray('.editorial-section,.olive-section,.capabilities-section,.education-section').forEach(section=>gsap.from(section.querySelector('.two-col, .work-heading'),{y:28,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 75%'}}));
}
