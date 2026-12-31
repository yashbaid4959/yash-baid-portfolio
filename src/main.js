import './styles/brand-tokens.css';
import './style.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const canvas=document.querySelector('#world'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer,scene,camera,architecture,observer,active=false,raf=0;
function roundedBox(w,h,d,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSegments:5,steps:1,bevelSize:.045,bevelThickness:.045,curveSegments:8});g.translate(0,0,-d/2);return g}
function buildSculpture(){
 const g=new THREE.Group(),ivory=new THREE.MeshPhysicalMaterial({color:0xd6d2c8,metalness:.18,roughness:.36,clearcoat:.32}),sage=new THREE.MeshPhysicalMaterial({color:0xa9bba3,metalness:.48,roughness:.27,clearcoat:.6}),dark=new THREE.MeshPhysicalMaterial({color:0x263a30,metalness:.55,roughness:.3});
 const plinth=new THREE.Mesh(roundedBox(5.5,.34,2.4,.12),dark);plinth.position.set(0,-1.62,0);g.add(plinth);
 const lower=new THREE.Mesh(roundedBox(3.8,1.05,1.65,.14),ivory);lower.position.set(-.35,-.92,.1);lower.rotation.z=-.035;g.add(lower);
 const upper=new THREE.Mesh(roundedBox(2.35,2.1,1.2,.12),sage);upper.position.set(.62,.42,.2);upper.rotation.z=.035;g.add(upper);
 const crown=new THREE.Mesh(roundedBox(1.05,.48,1.5,.09),ivory);crown.position.set(.62,1.73,.1);g.add(crown);
 const channelMat=new THREE.MeshStandardMaterial({color:0x0f1b17,metalness:.3,roughness:.4});
 for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.035,1.15,.035),channelMat);c.position.set(-.12+i*.42,-.9,.94);g.add(c)}
 for(let i=0;i<3;i++){const step=new THREE.Mesh(roundedBox(1.35,.2,.9,.06),i===1?sage:ivory);step.position.set(-2.45+i*.08,-1.25+i*.42,-.65-i*.18);step.rotation.z=-.04;g.add(step)}
 const path=new THREE.CatmullRomCurve3([new THREE.Vector3(-3.2,-1.1,-.8),new THREE.Vector3(-2.25,-.25,-.55),new THREE.Vector3(-1.1,.35,-.3),new THREE.Vector3(.05,.95,.1),new THREE.Vector3(1.35,1.65,.55),new THREE.Vector3(2.5,1.25,.85)]);
 g.add(new THREE.Mesh(new THREE.TubeGeometry(path,140,.035,10,false),sage));
 const nodeGeo=new THREE.SphereGeometry(.075,18,14);[[-2.25,-.25,-.55],[-1.1,.35,-.3],[.05,.95,.1],[1.35,1.65,.55],[2.5,1.25,.85]].forEach((p,i)=>{const n=new THREE.Mesh(nodeGeo,i===2?ivory:sage);n.position.set(...p);g.add(n)});
 const floor=new THREE.Mesh(new THREE.BoxGeometry(7.5,.018,3.8),new THREE.MeshBasicMaterial({color:0x6b8f71,transparent:true,opacity:.22}));floor.position.set(0,-1.84,-.25);g.add(floor);g.position.set(1.5,-.05,-.2);return g;
}
function resize(){if(!renderer||!canvas)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
function render(){if(!active||!renderer)return;renderer.render(scene,camera);raf=requestAnimationFrame(render)}
function init(){if(!canvas||reduced||!window.WebGLRenderingContext)return;try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(0,.1,12.5);architecture=buildSculpture();scene.add(architecture);scene.add(new THREE.AmbientLight(0xd9e8d5,1.15));const key=new THREE.DirectionalLight(0xf5f3ec,3.1);key.position.set(-3,6,8);scene.add(key);const rim=new THREE.PointLight(0xa9bba3,42,18,2);rim.position.set(4,1,3);scene.add(rim);const warm=new THREE.PointLight(0xd6d2c8,18,12,2);warm.position.set(-4,-2,4);scene.add(warm);resize();observer=new IntersectionObserver(es=>{active=es[0].isIntersecting;if(active)render();else cancelAnimationFrame(raf)},{threshold:.01});observer.observe(canvas);active=true;render()}catch(e){console.warn('3D fallback:',e);canvas.style.display='none'}}
if(canvas){new ResizeObserver(resize).observe(canvas);init()}
if(!reduced){const opening=document.querySelector('.opening');const tl=gsap.timeline({scrollTrigger:{trigger:opening,start:'top top',end:'bottom bottom',scrub:.85,invalidateOnRefresh:true}});
tl.fromTo('.opening-title',{y:45,opacity:0},{y:0,opacity:1,ease:'none'},0).fromTo('.title-a',{x:-55},{x:0,ease:'none'},.02).fromTo('.title-b',{x:65,opacity:.4},{x:0,opacity:1,ease:'none'},.16).fromTo('.title-c',{y:55,opacity:.35},{y:0,opacity:1,ease:'none'},.3).fromTo('.opening-proof',{y:38,opacity:0},{y:0,opacity:1,ease:'none'},.48).fromTo('.proof-number',{scale:.88},{scale:1,ease:'none'},.58).to('.opening-title',{y:-105,scale:.9,opacity:.08,ease:'none'},.78).to('.opening-proof',{y:-42,opacity:.12,ease:'none'},.86);
if(architecture){tl.fromTo(architecture.rotation,{y:-.08,x:.035},{y:.16,x:-.025,ease:'none'},0).fromTo(architecture.scale,{x:.82,y:.82,z:.82},{x:1.04,y:1.04,z:1.04,ease:'none'},0).to(architecture.position,{x:2.05,y:-.45,z:-1.35,ease:'none'},.72).to(camera.position,{x:-.55,y:.18,z:10.4,ease:'none'},.72)}
gsap.fromTo('.perspective-mark',{scale:1.18,opacity:0,y:35},{scale:1,opacity:1,y:0,ease:'none',scrollTrigger:{trigger:'.perspective',start:'top bottom',end:'top 20%',scrub:.7}});
gsap.fromTo('.perspective-copy',{y:35,opacity:0},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:'.perspective',start:'top 75%',end:'top 28%',scrub:.7}});
gsap.fromTo('.work-heading',{y:45,opacity:0},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:'.work-intro',start:'top 78%',end:'top 32%',scrub:.7}});
gsap.utils.toArray('.work-item').forEach(el=>gsap.fromTo(el,{x:30,opacity:.2},{x:0,opacity:1,ease:'none',scrollTrigger:{trigger:el,start:'top 90%',end:'top 60%',scrub:.5}}));
gsap.utils.toArray('.case-study').forEach(el=>{gsap.fromTo(el.querySelector('h2'),{y:50,opacity:.15},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:el,start:'top 75%',end:'top 35%',scrub:.7}});gsap.fromTo(el.querySelector('.case-copy'),{y:25,opacity:0},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:el,start:'top 60%',end:'top 35%',scrub:.6}})})}
window.addEventListener('resize',()=>ScrollTrigger.refresh());
