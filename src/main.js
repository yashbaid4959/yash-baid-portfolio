import './style.css';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');

menu?.addEventListener('click', () => {
  const open = header.classList.toggle('nav-open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header?.classList.contains('nav-open')) {
    header.classList.remove('nav-open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.focus();
  }
});
header?.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => {
  header.classList.remove('nav-open');
  menu?.setAttribute('aria-expanded', 'false');
}));

async function createWorld(canvas, gsap, THREE) {
  if (!canvas || reduced || !window.WebGLRenderingContext) return;
  const compact = matchMedia('(max-width:760px)').matches;
  const renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:!compact,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,compact?1:1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x282828,0.026);
  const camera = new THREE.PerspectiveCamera(34,1,.1,100);
  camera.position.set(0,.15,13);

  const world = new THREE.Group();
  scene.add(world);
  const stone = new THREE.MeshStandardMaterial({color:0xe5e0da,roughness:.72,metalness:.04});
  const olive = new THREE.MeshStandardMaterial({color:0x4f533f,roughness:.48,metalness:.16});
  const glass = new THREE.MeshPhysicalMaterial({color:0xc9c7b9,roughness:.18,metalness:.12,transparent:true,opacity:.36,transmission:.22,thickness:.35});
  const brass = new THREE.MeshStandardMaterial({color:0xae9859,roughness:.27,metalness:.76});
  const charcoal = new THREE.MeshStandardMaterial({color:0x282828,roughness:.38,metalness:.3});

  const structure = new THREE.Group();
  world.add(structure);
  const pieces = [];
  function slab(w,h,d,mat,x,y,z,rx=0,ry=0,rz=0,group=structure) {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
    mesh.position.set(x,y,z); mesh.rotation.set(rx,ry,rz); group.add(mesh); return mesh;
  }
  // Three separated structural masses: a deliberate, asymmetric architectural composition.
  const left=slab(.34,5.6,1.05,stone,-2.35,.1,-.4,0,0,-.045);
  const centre=slab(.52,6.7,1.25,olive,.05,.05,-.8,0,0,.025);
  const right=slab(.28,4.7,.9,stone,2.1,-.2,-.25,0,0,.07);
  pieces.push({mesh:left,from:new THREE.Vector3(-3.9,.35,-1.7),rot:-.22});
  pieces.push({mesh:right,from:new THREE.Vector3(3.55,-.25,-1.6),rot:.25});
  // Translucent planes make the voids between the masses legible.
  const pane1=slab(1.45,4.5,.075,glass,-1.2,.15,-.15,0,0,-.12);
  const pane2=slab(1.2,3.8,.075,glass,1.15,.05,.1,0,0,.13);
  pieces.push({mesh:pane1,from:new THREE.Vector3(-2.2,1.1,-2.2),rot:-.35});
  pieces.push({mesh:pane2,from:new THREE.Vector3(2.1,-.9,-2),rot:.34});
  // A single continuous lintel bridges the fragments into one system.
  const lintel=slab(5.15,.22,.52,brass,0,2.75,-.3,0,0,-.025);
  pieces.push({mesh:lintel,from:new THREE.Vector3(0,4.1,-2.1),rot:-.16});
  slab(6.6,.18,2.4,charcoal,0,-3.15,-.65);
  slab(5.7,.045,1.7,brass,0,-3.04,-.65);
  // Architectural arch: a precise structural curve, not a decorative orbit.
  const archCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.7,-2.8,.35),new THREE.Vector3(-2.75,-.8,.45),
    new THREE.Vector3(-2.1,1.25,.5),new THREE.Vector3(-.75,2.15,.48),
    new THREE.Vector3(.9,2.05,.42),new THREE.Vector3(2.15,.9,.3),
    new THREE.Vector3(2.65,-1.3,.18)
  ]);
  const arch=new THREE.Mesh(new THREE.TubeGeometry(archCurve,120,.055,10,false),brass);
  structure.add(arch);
  const inlay=slab(.035,5.2,.035,brass,-.7,.05,.75,0,0,.0);
  inlay.scale.set(1,1,1);
  // Fine vertical datum lines give the object scale and an architectural drawing quality.
  for(let i=0;i<5;i++){
    const line=slab(.012,5.4,.012,brass,-2.7+i*1.35,-.1,-1.55);
    line.material=brass;
  }
  // Separate fragments begin displaced and resolve into their designed positions.
  pieces.forEach((p,i)=>{
    p.to=p.mesh.position.clone(); p.toRot=p.mesh.rotation.z;
    p.mesh.position.copy(p.from); p.mesh.rotation.z=p.rot;
  });

  scene.add(new THREE.HemisphereLight(0xfbf8f3,0x4f533f,2.05));
  const key=new THREE.DirectionalLight(0xfff0d7,3.5); key.position.set(-5,7,8); scene.add(key);
  const rim=new THREE.DirectionalLight(0xae9859,2.4); rim.position.set(5,1,5); scene.add(rim);
  const fill=new THREE.PointLight(0x8c9272,26,18); fill.position.set(-4,-2,4); scene.add(fill);
  world.position.set(2.0,-.05,-.5);
  world.rotation.y=-.12;

  function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  let active=false,raf=0,last=0;
  function draw(t=0){if(!active)return;if(t-last>(compact?33:16)){renderer.render(scene,camera);last=t;}raf=requestAnimationFrame(draw);}
  const io=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)draw();else cancelAnimationFrame(raf);},{threshold:.01});
  io.observe(canvas);active=true;draw();

  const hero=document.querySelector('.hero');
  if(hero){
    const tl=gsap.timeline({scrollTrigger:{trigger:hero,start:'top top',end:'bottom bottom',scrub:1.15,invalidateOnRefresh:true}});
    tl.to(world.rotation,{y:.17,x:-.035,ease:'none'},0)
      .to(world.position,{x:1.15,y:-.5,z:-1.1,ease:'none'},0)
      .to(camera.position,{x:-.55,y:.25,z:10.1,ease:'none'},0);
    pieces.forEach((p,i)=>{
      const at:.0|number = .08+i*.105;
      tl.to(p.mesh.position,{x:p.to.x,y:p.to.y,z:p.to.z,ease:'none'},at)
        .to(p.mesh.rotation,{z:p.toRot,ease:'none'},at);
    });
  }
}

async function enhance(){
  const canvas=document.querySelector('.hero-canvas');
  if(!canvas||reduced)return;
  try{
    const [{default:gsap},THREE]=await Promise.all([import('gsap'),import('three')]);
    const {ScrollTrigger}=await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);
    await createWorld(canvas,gsap,THREE);
    gsap.from('.hero-copy',{y:32,opacity:0,duration:1.1,ease:'power2.out',delay:.15});
    gsap.from('.hero-proof',{y:22,opacity:0,duration:.9,ease:'power2.out',delay:.4});
    gsap.utils.toArray('.project-row').forEach((el,i)=>gsap.from(el,{y:28,opacity:0,duration:.7,delay:i*.04,scrollTrigger:{trigger:el,start:'top 88%'}}));
    gsap.utils.toArray('.editorial-section,.olive-section,.capabilities-section,.education-section').forEach(section=>{
      const target=section.querySelector('.two-col,.work-heading');
      if(target)gsap.from(target,{y:26,opacity:0,duration:.8,scrollTrigger:{trigger:section,start:'top 76%'}});
    });
  }catch(error){console.warn('Motion enhancement unavailable; editorial layout remains available.',error);canvas.style.display='none';}
}
enhance();
