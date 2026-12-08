// 3D-Transporter im Hero-Bereich (Three.js, lokal eingebunden)
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const box = document.getElementById('transporter3d');
if (box) {
  try { start(box); } catch (e) { console.warn('3D nicht verfügbar', e); }
}

function start(box) {
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 2.4, 10.8);
  camera.lookAt(0, 1.05, 0);

  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(4, 8, 6);
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e3a5f, 0.6));

  const van = buildVan();
  scene.add(van);

  // weicher Bodenschatten
  const sc = document.createElement('canvas');
  sc.width = sc.height = 128;
  const sg = sc.getContext('2d');
  const grad = sg.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,0.55)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = grad; sg.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 3.6),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.005;
  scene.add(shadow);

  box.prepend(canvas);
  box.classList.add('ist-3d');

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(box);

  // Drehen: automatisch + per Maus/Finger
  const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let winkel = parseFloat(new URLSearchParams(location.search).get('w3d')) || -0.6, tempo = ruhig ? 0 : 0.45, ziehen = false, letztX = 0, schwung = 0;
  canvas.addEventListener('pointerdown', e => { ziehen = true; letztX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!ziehen) return;
    const dx = (e.clientX - letztX) * 0.012; letztX = e.clientX;
    winkel += dx; schwung = dx * 30;
  });
  const los = () => { ziehen = false; };
  canvas.addEventListener('pointerup', los);
  canvas.addEventListener('pointercancel', los);

  let sichtbar = true;
  new IntersectionObserver(es => { sichtbar = es[0].isIntersecting; }).observe(box);

  const uhr = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(uhr.getDelta(), 0.05);
    if (!sichtbar) return;
    if (!ziehen) { winkel += (tempo + schwung) * dt; schwung *= 0.95; }
    van.rotation.y = winkel;
    van.position.y = ruhig ? 0 : Math.sin(uhr.elapsedTime * 1.6) * 0.03;
    renderer.render(scene, camera);
  });
}

function buildVan() {
  const g = new THREE.Group();
  const W = 2.0;                 // Breite
  const lack = new THREE.MeshPhysicalMaterial({ color: 0xf7f9fc, roughness: 0.28, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08 });
  const glas = new THREE.MeshPhysicalMaterial({ color: 0x0f1c2b, roughness: 0.05, metalness: 0.6, clearcoat: 1 });
  const kunststoff = new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 0.75 });
  const chrom = new THREE.MeshStandardMaterial({ color: 0xd9dde3, roughness: 0.18, metalness: 1 });
  const reifen = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });
  const glasBeid = new THREE.MeshPhysicalMaterial({ color: 0x0f1c2b, roughness: 0.05, metalness: 0.6, clearcoat: 1, side: THREE.DoubleSide });
  const blau = new THREE.MeshPhysicalMaterial({ color: 0x0f4c96, roughness: 0.35, clearcoat: 1 });

  // --- Karosserie (Seitenprofil, extrudiert) ---
  const r = 0.52, ya = 0.42;
  const s = new THREE.Shape();
  s.moveTo(-2.75, ya);
  s.lineTo(-2.75, 2.35);
  s.quadraticCurveTo(-2.75, 2.55, -2.55, 2.55);
  s.lineTo(0.95, 2.55);
  s.quadraticCurveTo(1.2, 2.55, 1.3, 2.35);
  s.lineTo(1.95, 1.45);            // Windschutzscheibe
  s.quadraticCurveTo(2.05, 1.32, 2.25, 1.28);
  s.lineTo(2.62, 1.18);            // Motorhaube
  s.quadraticCurveTo(2.78, 1.12, 2.78, 0.95);
  s.lineTo(2.78, ya);
  s.lineTo(2.2, ya);
  s.absarc(1.62, ya, r + 0.06, 0, Math.PI, false);  // Radkasten vorn
  s.lineTo(-1.5, ya);
  s.absarc(-2.0, ya, r + 0.06, 0, Math.PI, false);  // Radkasten hinten
  s.lineTo(-2.75, ya);
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(s, {
    depth: W - 0.16, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 5, curveSegments: 28
  }), lack);
  body.position.z = -(W - 0.16) / 2;
  g.add(body);

  // --- Windschutzscheibe ---
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.22, 1.02), glasBeid);
  const wn = new THREE.Vector3(0.9, 0.65, 0).normalize();
  ws.position.set(1.625, 1.9, 0).addScaledVector(wn, 0.095);
  ws.lookAt(ws.position.clone().add(wn));
  g.add(ws);

  // --- Seitenfenster Fahrerhaus (beide Seiten) ---
  const fs = new THREE.Shape();
  fs.moveTo(0.35, 1.55); fs.lineTo(0.35, 2.32); fs.lineTo(1.12, 2.32); fs.lineTo(1.72, 1.55); fs.lineTo(0.35, 1.55);
  const fGeo = new THREE.ShapeGeometry(fs);
  for (const z of [W / 2 + 0.005, -W / 2 - 0.005]) {
    const m = new THREE.Mesh(fGeo, glasBeid);
    m.position.z = z;
    g.add(m);
  }

  // --- Türfugen ---
  const fuge = new THREE.MeshBasicMaterial({ color: 0xc4cad3 });
  for (const z of [W / 2 + 0.006, -W / 2 - 0.006]) {
    for (const x of [0.25, -0.95]) {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(0.018, 1.95), fuge);
      l.position.set(x, 1.4, z);
      if (z < 0) l.rotation.y = Math.PI;
      g.add(l);
    }
  }

  // --- Logo & blauer Streifen an den Seiten ---
  const logoTex = new THREE.TextureLoader().load(new URL('../Img/Logo2.png', import.meta.url).href);
  logoTex.colorSpace = THREE.SRGBColorSpace;
  logoTex.anisotropy = 8;
  const logoMat = new THREE.MeshStandardMaterial({ map: logoTex, roughness: 0.3, transparent: true });
  for (const seite of [1, -1]) {
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 0.85), logoMat);
    logo.position.set(-1.25, 1.75, seite * (W / 2 + 0.008));
    if (seite < 0) logo.rotation.y = Math.PI;
    g.add(logo);
    const streifen = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.12), blau);
    streifen.position.set(-0.45, 0.98, seite * (W / 2 + 0.008));
    if (seite < 0) streifen.rotation.y = Math.PI;
    g.add(streifen);
    // Außenspiegel
    const spiegel = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.3, 0.22), kunststoff);
    spiegel.position.set(1.55, 1.75, seite * (W / 2 + 0.16));
    g.add(spiegel);
    // Türgriffe
    const griff = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.04), kunststoff);
    griff.position.set(0.45, 1.38, seite * (W / 2 + 0.02));
    g.add(griff);
  }

  // --- Front: Kühlergrill, Scheinwerfer, Stoßstange ---
  const grill = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.38, 0.95), kunststoff);
  grill.position.set(2.86, 0.88, 0);
  g.add(grill);
  for (let i = 0; i < 3; i++) {
    const leiste = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.9), chrom);
    leiste.position.set(2.885, 0.78 + i * 0.1, 0);
    g.add(leiste);
  }
  const lichtMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0xfff1c4, emissiveIntensity: 1.2, roughness: 0.05, clearcoat: 1 });
  for (const z of [0.7, -0.7]) {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.17, 0.34), lichtMat);
    sw.position.set(2.875, 0.98, z);
    g.add(sw);
    const gehaeuse = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.44), kunststoff);
    gehaeuse.position.set(2.855, 0.98, z);
    g.add(gehaeuse);
  }
  const sto = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, W + 0.04), kunststoff);
  sto.position.set(2.82, 0.5, 0);
  g.add(sto);
  const nummer = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.13, 0.62), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }));
  nummer.position.set(2.94, 0.52, 0);
  g.add(nummer);

  // --- Heck: Türen, Rücklichter, Stoßstange ---
  const heckFuge = new THREE.Mesh(new THREE.PlaneGeometry(0.018, 1.9), fuge);
  heckFuge.position.set(-2.836, 1.45, 0); heckFuge.rotation.y = -Math.PI / 2;
  g.add(heckFuge);
  const rotMat = new THREE.MeshPhysicalMaterial({ color: 0xb3121b, emissive: 0x5a0000, roughness: 0.15, clearcoat: 1 });
  for (const z of [0.86, -0.86]) {
    const rl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.55, 0.16), rotMat);
    rl.position.set(-2.84, 1.0, z);
    g.add(rl);
  }
  const heckSto = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, W + 0.04), kunststoff);
  heckSto.position.set(-2.8, 0.48, 0);
  g.add(heckSto);

  // --- Schweller ---
  const schweller = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, W + 0.02), kunststoff);
  schweller.position.set(-0.2, 0.42, 0);
  g.add(schweller);

  // --- Räder ---
  const reifenGeo = new THREE.TorusGeometry(0.33, 0.17, 20, 40);
  const felgeGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.26, 32);
  const nabeGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.3, 16);
  for (const x of [1.62, -2.0]) {
    for (const z of [W / 2 - 0.2, -(W / 2 - 0.2)]) {
      const rad = new THREE.Group();
      const t = new THREE.Mesh(reifenGeo, reifen); t.scale.z = 1.25; rad.add(t);
      const f = new THREE.Mesh(felgeGeo, chrom); f.rotation.x = Math.PI / 2; rad.add(f);
      const n = new THREE.Mesh(nabeGeo, kunststoff); n.rotation.x = Math.PI / 2; rad.add(n);
      rad.position.set(x, 0.5, z);
      g.add(rad);
    }
  }

  return g;
}
