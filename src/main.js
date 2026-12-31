import './style.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const canvas=document.querySelector('#world');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer,scene,camera,architecture,lines,particles,raf=0,active=true;
function makeWorld(){
 if(!canvas||reduced||!window.WebGLRenderingContext)return;
 try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(36,canvas.clientWidth/canvas.clientHeight,.1,100);
  camera.position.set(0,0,13);
  architecture=new THREE.Group();scene.add(architecture);
  const sage=new THREE.MeshStandardMaterial({color:0xa9bba3,metalness:.65,roughness:.32,transparent:true,opacity:.8,wireframe:false});
  const dark=new THREE.MeshStandardMaterial({color:0x6b8f71,metalness:.45,roughness:.4,transparent:true,opacity:.34,wireframe:true});
  // Original architectural field: four offset monolithic frames, joined by curved pathways.
  for(let i=0;i<4;i++){
   const h=2.7+i*.48,w=1.35+i*.2,z=(i-1.5)*.8;
   const frame=new THREE.Group();
   const geo=new THREE.BoxGeometry(w,h,.12);
   const edges=new THREE.EdgesGeometry(geo);
   const frameLine=new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color:i===2?0xa9bba3:0x6b8f71,transparent:true,opacity:.78}));
   frameLine.position.set((i-1.5)*.75,0,z);frame.add(frameLine);
   const beam=new THREE.Mesh(new THREE.BoxGeometry(.035,h,.035),sage);
   beam.position.set((i-1.5)*.75,0,z+.08);frame.add(beam);
   architecture.add(frame);
  }
  const curvePoints=[];
  for(let i=0;i<5;i++){
   const x=-3+i*1.5;
   curvePoints.push(new THREE.CatmullRomCurve3([new THREE.Vector3(x,-2.4,-1.7),new THREE.Vector3(x+.8,-.8,-.6),new THREE.Vector3(x-.4,.8,.8),new THREE.Vector3(x+.6,2.5,1.7)]));
  }
  lines=new THREE.Group();
  curvePoints.forEach((c,i)=>{const tube=new THREE.TubeGeometry(c,100,.012,5,false);lines.add(new THREE.Mesh(tube,new THREE.MeshBasicMaterial({color:i===2?0xa9bba3:0x6b8f71,transparent:true,opacity:.8})))});
  architecture.add(lines);
  const count=750,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*12;positions[i*3+1]=(Math.random()-.5)*8;positions[i*3+2]=(Math.random()-.5)*7}
  const pgeo=new THREE.BufferGeometry();pgeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  particles=new THREE.Points(pgeo,new THREE.PointsMaterial({color:0xa9bba3,size:.018,transparent:true,opacity:.65}));scene.add(particles);
  const ambient=new THREE.AmbientLight(0xd9e8d5,1.2);scene.add(ambient);
  const key=new THREE.DirectionalLight(0xffffff,2.4);key.position.set(4,5,8);scene.add(key);
  resize();
  const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)render()});observer.observe(canvas);
  render();
 }catch(error){console.warn('3D fallback:',error);canvas.style.display='none'}
}
function resize(){if(!renderer)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
function render(){if(!active||!renderer)return;renderer.render(scene,camera);raf=requestAnimationFrame(render)}
if(canvas){new ResizeObserver(resize).observe(canvas);makeWorld()}

// One scroll-controlled sequence: the environment assembles, opens, then recedes into the next chapter.
if(!reduced){
 const opening=document.querySelector('.opening');
 const tl=gsap.timeline({scrollTrigger:{trigger:opening,start:'top top',end:'bottom bottom',scrub:1.1,invalidateOnRefresh:true}});
 tl.fromTo('.title-a',{x:-90,opacity:.25},{x:0,opacity:1,ease:'none'},0)
   .fromTo('.title-b',{x:110,opacity:.2},{x:0,opacity:1,ease:'none'},.12)
   .fromTo('.title-c',{y:90,opacity:.15},{y:0,opacity:1,ease:'none'},.25)
   .fromTo('.proof-copy',{y:35,opacity:0},{y:0,opacity:1,ease:'none'},.36)
   .fromTo('.proof-number',{y:55,opacity:0,scale:.8},{y:0,opacity:1,scale:1,ease:'none'},.52)
   .to('.opening-title',{y:-130,scale:.88,opacity:.12,ease:'none'},.72)
   .to('.opening-proof',{y:-65,opacity:.15,ease:'none'},.82);
 if(architecture){
  tl.to(architecture.rotation,{y:Math.PI*.32,x:-.18,ease:'none'},0)
    .to(architecture.scale,{x:1.5,y:1.5,z:1.5,ease:'none'},.45)
    .to(architecture.position,{x:1.2,y:-.5,z:-2,ease:'none'},.72)
    .to(camera.position,{z:9,x:-.7,ease:'none'},.72)
    .to(particles.rotation,{y:Math.PI*.15,ease:'none'},.3);
 }
 gsap.from('.perspective-copy',{y:55,opacity:0,duration:1,ease:'power2.out',scrollTrigger:{trigger:'.perspective',start:'top 72%'}});
 gsap.from('.work-heading',{y:55,opacity:0,duration:1,ease:'power2.out',scrollTrigger:{trigger:'.work-intro',start:'top 72%'}});
 gsap.utils.toArray('.work-item').forEach((el,i)=>gsap.from(el,{x:50,opacity:0,duration:.7,delay:i*.08,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 gsap.utils.toArray('.case-study').forEach(el=>gsap.from(el.querySelector('h2'),{y:60,opacity:0,duration:1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 72%'}}));
}
window.addEventListener('resize',()=>ScrollTrigger.refresh());
