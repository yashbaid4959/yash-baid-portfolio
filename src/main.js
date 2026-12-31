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
    menu?.setAttribute('aria-label', 'Open navigation');
    menu?.focus();
  }
});

document.addEventListener('click', event => {
  if (header?.classList.contains('nav-open') && !header.contains(event.target)) {
    header.classList.remove('nav-open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Open navigation');
  }
});

header?.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Open navigation');
  });
});

async function createWorld(canvas, gsap, THREE) {
  if (!canvas || reduced || !window.WebGLRenderingContext) return;

  let renderer;
  let frame = 0;
  let active = false;
  let lastFrame = 0;
  const compact = window.matchMedia('(max-width: 760px)').matches;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !compact,
      powerPreference: compact ? 'low-power' : 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    camera.position.set(0, 0.1, 12);

    const group = new THREE.Group();
    scene.add(group);

    const stone = new THREE.MeshPhysicalMaterial({
      color: 0xe5e0da, roughness: 0.48, metalness: 0.08, clearcoat: 0.22
    });
    const olive = new THREE.MeshPhysicalMaterial({
      color: 0x4f533f, roughness: 0.34, metalness: 0.18, clearcoat: 0.45
    });
    const gold = new THREE.MeshStandardMaterial({
      color: 0xae9859, metalness: 0.7, roughness: 0.28
    });
    const dark = new THREE.MeshStandardMaterial({
      color: 0x282828, metalness: 0.35, roughness: 0.38
    });

    function ribbon(points, radius, material, segments = 180) {
      const curve = new THREE.CatmullRomCurve3(
        points.map(point => new THREE.Vector3(...point)),
        false,
        'centripetal'
      );
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, segments, radius, 12, false),
        material
      );
      group.add(mesh);
    }

    ribbon([
      [-3.9, -2.1, -0.8], [-3.2, -0.4, -0.6], [-2.8, 1.4, -0.2],
      [-1.4, 2.25, 0.25], [0.1, 2.15, 0.35], [1.55, 1.25, 0.1],
      [2.25, -0.2, -0.25], [2.5, -1.7, -0.6]
    ], 0.23, stone);
    ribbon([
      [-2.7, -2.35, 0.2], [-1.7, -1.25, 0.45], [-1.35, 0.1, 0.7],
      [-0.25, 1.2, 0.95], [1.2, 1.45, 0.8], [2.65, 0.65, 0.25],
      [3.3, -0.85, -0.15]
    ], 0.13, olive);
    ribbon([
      [-3.5, -1.55, -1.1], [-2.3, -0.85, -0.7], [-1.1, -0.35, -0.3],
      [0.15, 0.45, 0.2], [1.5, 0.9, 0.45], [2.75, 0.2, 0.3],
      [3.6, -0.9, 0.05]
    ], 0.035, gold);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.12, 3.2), dark);
    plinth.position.set(0, -2.25, -0.5);
    group.add(plinth);

    const inner = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.025, 8, 120), gold);
    inner.position.set(0.1, 0.05, 0.95);
    inner.scale.set(1.5, 1.9, 1);
    group.add(inner);

    const fragments = [];
    const materials = [stone, olive, gold];
    for (let i = 0; i < 3; i++) {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(0.72 + i * 0.12, 0.075, 10, 64, Math.PI * 1.18),
        materials[i]
      );
      arc.rotation.set(0.2 + i * 0.3, 0.4 - i * 0.2, Math.PI * (0.18 + i * 0.22));
      arc.position.set((i - 1) * 1.5, 1.8 - i * 0.8, -1.8 + i * 0.35);
      arc.scale.set(0.9, 1.25, 0.8);
      group.add(arc);
      fragments.push({ mesh: arc, origin: arc.position.clone(), rotation: arc.rotation.clone() });
    }

    fragments.forEach((fragment, i) => {
      fragment.mesh.position.set(
        fragment.origin.x + (i - 1) * 1.65,
        fragment.origin.y + (i % 2 ? 2.1 : -2.2),
        fragment.origin.z - 2.6
      );
      fragment.mesh.rotation.set(
        fragment.rotation.x + 1.1,
        fragment.rotation.y - 0.9,
        fragment.rotation.z + 1.4
      );
      fragment.mesh.scale.setScalar(0.68);
    });

    scene.add(new THREE.AmbientLight(0xfbf8f3, 1.15));
    const key = new THREE.DirectionalLight(0xfbf8f3, 3.2);
    key.position.set(-4, 6, 7);
    scene.add(key);
    const oliveLight = new THREE.PointLight(0x4f533f, 42, 18, 2);
    oliveLight.position.set(4, 1, 3);
    scene.add(oliveLight);
    const goldLight = new THREE.PointLight(0xae9859, 24, 14, 2);
    goldLight.position.set(-3, -1, 4);
    scene.add(goldLight);

    group.position.set(2.3, -0.15, -0.5);
    group.rotation.z = -0.12;

    function resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function draw(timestamp = 0) {
      if (!active) return;
      const frameInterval = compact ? 1000 / 30 : 1000 / 60;
      if (timestamp - lastFrame >= frameInterval) {
        renderer.render(scene, camera);
        lastFrame = timestamp;
      }
      frame = requestAnimationFrame(draw);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const visibilityObserver = new IntersectionObserver(entries => {
      active = entries[0].isIntersecting;
      if (active) draw();
      else cancelAnimationFrame(frame);
    }, { threshold: 0.01 });
    visibilityObserver.observe(canvas);
    active = true;
    draw();

    const hero = document.querySelector('.hero');
    if (hero) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true
        }
      });

      timeline
        .fromTo(group.rotation,
          { y: -0.22, x: 0.08, z: -0.12 },
          { y: 0.16, x: -0.04, z: 0.06, ease: 'none' }, 0)
        .fromTo(group.scale,
          { x: 0.82, y: 0.82, z: 0.82 },
          { x: 1.12, y: 1.12, z: 1.12, ease: 'none' }, 0)
        .to(group.position, { x: 1.1, y: -0.45, z: -1.15, ease: 'none' }, 0.72)
        .to(camera.position, { x: -0.55, y: 0.25, z: 10.4, ease: 'none' }, 0.72);

      fragments.forEach((fragment, i) => {
        const at = 0.08 + i * 0.1;
        timeline.to(fragment.mesh.position, {
          x: fragment.origin.x, y: fragment.origin.y, z: fragment.origin.z, ease: 'none'
        }, at);
        timeline.to(fragment.mesh.rotation, {
          x: fragment.rotation.x, y: fragment.rotation.y, z: fragment.rotation.z, ease: 'none'
        }, at);
        timeline.to(fragment.mesh.scale, { x: 1, y: 1, z: 1, ease: 'none' }, at);
      });
    }
  } catch (error) {
    console.warn('Architectural scene unavailable; using editorial fallback.', error);
    canvas.style.display = 'none';
  }
}

async function enhanceHomepage() {
  const canvas = document.querySelector('.hero-canvas');
  if (!canvas || reduced) return;

  try {
    const [{ default: gsap }, THREE] = await Promise.all([
      import('gsap'),
      import('three')
    ]);
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);
    await createWorld(canvas, gsap, THREE);

    gsap.from('.hero-copy', {
      y: 35, opacity: 0, duration: 1.1, ease: 'power2.out', delay: 0.12
    });
    gsap.from('.hero-proof', {
      y: 25, opacity: 0, duration: 1, ease: 'power2.out', delay: 0.45
    });
    gsap.utils.toArray('.project-row').forEach(row => {
      gsap.from(row, {
        y: 35, opacity: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: row, start: 'top 88%' }
      });
    });
    gsap.utils.toArray('.editorial-section,.olive-section,.capabilities-section,.education-section')
      .forEach(section => {
        const target = section.querySelector('.two-col, .work-heading');
        if (!target) return;
        gsap.from(target, {
          y: 28, opacity: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 75%' }
        });
      });
  } catch (error) {
    console.warn('Homepage enhancement unavailable; using the static experience.', error);
    canvas.style.display = 'none';
  }
}

enhanceHomepage();
