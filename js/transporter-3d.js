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
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.9;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 3.1, 11.6);
  camera.lookAt(0, 1.2, 0);

  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(3, 9, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
  sun.shadow.radius = 6;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const kante = new THREE.DirectionalLight(0xbfdcff, 1.2);
  kante.position.set(-6, 4, -6);
  scene.add(kante);
  scene.add(new THREE.HemisphereLight(0xe6f0ff, 0x0b2a52, 0.5));

  const van = buildVan();
  van.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  scene.add(van);

  // Boden: weicher Kontaktschatten + echter Schatten
  const sc = document.createElement('canvas');
  sc.width = sc.height = 256;
  const sg = sc.getContext('2d');
  const grad = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,10,30,0.6)');
  grad.addColorStop(0.6, 'rgba(0,10,30,0.25)');
  grad.addColorStop(1, 'rgba(0,10,30,0)');
  sg.fillStyle = grad; sg.fillRect(0, 0, 256, 256);
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 4.2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.003;
  scene.add(blob);
  const boden = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.ShadowMaterial({ opacity: 0.28 }));
  boden.rotation.x = -Math.PI / 2;
  boden.position.y = 0.004;
  boden.receiveShadow = true;
  scene.add(boden);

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
  const fest = parseFloat(new URLSearchParams(location.search).get('w3d'));
  let winkel = isNaN(fest) ? -0.7 : fest, tempo = ruhig || !isNaN(fest) ? 0 : 0.4, ziehen = false, letztX = 0, schwung = 0;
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
    renderer.render(scene, camera);
  });
}

// ---------------------------------------------------------------------------
function buildVan() {
  const g = new THREE.Group();
  const W = 2.0;          // Gesamtbreite
  const B = 0.14;         // Rundung der Kanten
  const VR = 1.78, HR = -1.88, RY = 0.47; // Achsen (x) und Radmitte (y)

  const lack = new THREE.MeshPhysicalMaterial({ color: 0xf4f6f9, roughness: 0.22, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.05 });
  const glas = new THREE.MeshPhysicalMaterial({ color: 0x0b1420, roughness: 0.02, metalness: 0.9, clearcoat: 1, side: THREE.DoubleSide });
  const schwarz = new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.55 });
  const kunststoff = new THREE.MeshStandardMaterial({ color: 0x2a2e35, roughness: 0.8 });
  const chrom = new THREE.MeshStandardMaterial({ color: 0xe8ebef, roughness: 0.12, metalness: 1 });
  const alu = new THREE.MeshStandardMaterial({ color: 0xb8bec6, roughness: 0.3, metalness: 1 });
  const gummi = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.92 });
  const innen = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 1, side: THREE.DoubleSide });

  const seitlich = (mesh, seite, off = 0.004) => { // auf Karosserieseite setzen
    mesh.position.z = seite * (W / 2 + off);
    if (seite < 0) mesh.rotation.y = Math.PI;
    return mesh;
  };

  // --- Karosserie: Seitenprofil (Hochdach-Kastenwagen) ---
  const ar = 0.6 + B;  // Radkasten im Profil (wird durch Rundung kleiner)
  const a0 = Math.asin((0.58 - RY) / ar);
  const s = new THREE.Shape();
  s.moveTo(-2.8, 0.58);
  s.lineTo(-2.8, 2.45);
  s.quadraticCurveTo(-2.8, 2.62, -2.62, 2.62);
  s.lineTo(0.62, 2.62);
  s.quadraticCurveTo(0.92, 2.62, 1.0, 2.45);
  s.lineTo(1.72, 1.5);                         // Windschutzscheibe
  s.quadraticCurveTo(1.82, 1.38, 2.02, 1.34);
  s.lineTo(2.62, 1.18);                        // Motorhaube
  s.quadraticCurveTo(2.82, 1.12, 2.82, 0.92);
  s.lineTo(2.82, 0.58);
  s.lineTo(VR + Math.cos(a0) * ar, 0.58);
  s.absarc(VR, RY, ar, a0, Math.PI - a0, false);
  s.lineTo(HR + Math.cos(a0) * ar, 0.58);
  s.absarc(HR, RY, ar, a0, Math.PI - a0, false);
  s.lineTo(-2.8, 0.58);
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(s, {
    depth: W - 2 * B, bevelEnabled: true, bevelThickness: B, bevelSize: B, bevelSegments: 8, curveSegments: 40
  }), lack);
  body.position.z = -(W - 2 * B) / 2;
  g.add(body);

  // --- Untere Kunststoff-Beplankung + Stoßfänger (zweifarbig wie echte Transporter) ---
  const kr = 0.64;
  const kH = 0.62, kU = 0.34;
  const ka = Math.sqrt(kr * kr - (kH - RY) ** 2); // halbe Breite des Radlaufs auf Höhe kH
  for (const [x0, x1, d] of [[VR + ka, 3.02, W + 0.06], [HR + ka, VR - ka, W + 0.02], [-3.02, HR - ka, W + 0.06]]) {
    const teil = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, kH - kU, d), kunststoff);
    teil.position.set((x0 + x1) / 2, (kH + kU) / 2, 0);
    g.add(teil);
  }
  // Radlauf-Verbreiterungen (flache, schwarze Bögen)
  const fl = new THREE.Shape();
  const fa = Math.asin((0.62 - RY) / (kr + 0.1));
  fl.absarc(0, 0, kr + 0.1, fa, Math.PI - fa, false);
  fl.absarc(0, 0, kr, Math.PI - Math.asin((0.62 - RY) / kr), Math.asin((0.62 - RY) / kr), true);
  const flGeo = new THREE.ExtrudeGeometry(fl, { depth: W + 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 40 });
  for (const x of [VR, HR]) {
    const lauf = new THREE.Mesh(flGeo, kunststoff);
    lauf.position.set(x, RY, -(W + 0.04) / 2);
    g.add(lauf);
  }
  // dunkle Radhäuser (Tiefe)
  for (const x of [VR, HR]) {
    const haus = new THREE.Mesh(new THREE.CylinderGeometry(0.575, 0.575, W - 0.02, 32, 1, true, Math.PI / 2, Math.PI), innen);
    haus.rotation.x = Math.PI / 2;
    haus.position.set(x, RY, 0);
    g.add(haus);
  }

  // --- Windschutzscheibe mit schwarzem Rahmen ---
  const p1 = new THREE.Vector2(1.0, 2.45), p2 = new THREE.Vector2(1.72, 1.5);
  const len = p1.distanceTo(p2);
  const wn = new THREE.Vector3(p1.y - p2.y, p2.x - p1.x, 0).normalize(); // nach außen
  const mitte = new THREE.Vector3((p1.x + p2.x) / 2, (p1.y + p2.y) / 2, 0);
  const rahmen = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.12, len + 0.12), schwarz);
  rahmen.position.copy(mitte).addScaledVector(wn, B + 0.004);
  rahmen.lookAt(rahmen.position.clone().add(wn));
  g.add(rahmen);
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.3, len - 0.02), glas);
  ws.position.copy(mitte).addScaledVector(wn, B + 0.012);
  ws.lookAt(ws.position.clone().add(wn));
  g.add(ws);
  // Scheibenwischer
  for (const z of [0.35, -0.45]) {
    const wisch = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.75), schwarz);
    wisch.position.copy(new THREE.Vector3(p2.x, p2.y, z)).addScaledVector(wn, B + 0.03);
    wisch.position.x -= 0.04; wisch.position.y += 0.06;
    wisch.rotation.y = 0.12;
    g.add(wisch);
  }

  // --- Seitenfenster Fahrerhaus mit Rahmen ---
  const fenster = (inset) => {
    const f = new THREE.Shape();
    f.moveTo(0.18 + inset, 1.45 + inset);
    f.lineTo(0.18 + inset, 2.52 - inset);
    f.lineTo(0.95 - inset * 0.6, 2.52 - inset);
    f.lineTo(1.7 - inset * 1.4, 1.45 + inset);
    f.closePath();
    return new THREE.ShapeGeometry(f);
  };
  const fRahmen = fenster(0), fGlas = fenster(0.05);
  const dsMat = schwarz.clone(); dsMat.side = THREE.DoubleSide;
  for (const seite of [1, -1]) {
    const r = new THREE.Mesh(fRahmen, dsMat); r.position.z = seite * (W / 2 + 0.004); g.add(r);
    const gl = new THREE.Mesh(fGlas, glas); gl.position.z = seite * (W / 2 + 0.008); g.add(gl);
  }

  // --- Türfugen, Griffe, Schiebetür-Schiene, Blinker, Spiegel ---
  const fugeMat = new THREE.MeshBasicMaterial({ color: 0x9aa3ae });
  const linie = (w, h, x, y, seite) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fugeMat);
    m.position.set(x, y, 0); return seitlich(m, seite, 0.005);
  };
  for (const seite of [1, -1]) {
    g.add(linie(0.014, 1.75, 0.12, 1.62, seite));        // Fahrertür hinten
    g.add(linie(0.014, 2.0, -1.25, 1.62, seite));        // Schiebetür hinten
    for (const x of [0.32, -1.08]) {
      const griff = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.055, 0.045), schwarz);
      griff.position.set(x, 1.4, 0); g.add(seitlich(griff, seite, 0.02));
    }
    const blink = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.02), new THREE.MeshStandardMaterial({ color: 0xffa21a, emissive: 0x7a3a00, roughness: 0.2 }));
    blink.position.set(2.2, 0.98, 0); g.add(seitlich(blink, seite, 0.03));
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.22), schwarz);
    arm.position.set(1.62, 1.62, seite * (W / 2 + 0.1)); g.add(arm);
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 0.2), schwarz);
    sp.position.set(1.6, 1.74, seite * (W / 2 + 0.24)); g.add(sp);
    const spGlas = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.36), glas);
    spGlas.position.set(1.548, 1.74, seite * (W / 2 + 0.24)); spGlas.rotation.y = -Math.PI / 2; g.add(spGlas);
  }

  // --- Beschriftung (Logo, Schriftzug, Zierstreifen) auf beiden Seiten ---
  const seiteTex = beschriftung();
  const seiteMat = new THREE.MeshStandardMaterial({ map: seiteTex, transparent: true, roughness: 0.25, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const seite of [1, -1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.7), seiteMat);
    m.position.set(-1.3, 1.6, 0);
    g.add(seitlich(m, seite, 0.006));
  }

  // --- Front ---
  const fx = 2.96; // Frontfläche
  const grillRahmen = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 1.12), chrom);
  grillRahmen.position.set(fx - 0.01, 0.95, 0); g.add(grillRahmen);
  const grill = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 1.04), schwarz);
  grill.position.set(fx + 0.004, 0.95, 0); g.add(grill);
  for (let i = 0; i < 3; i++) {
    const lamelle = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.025, 1.0), alu);
    lamelle.position.set(fx + 0.03, 0.86 + i * 0.09, 0); g.add(lamelle);
  }
  const emblem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 32), chrom);
  emblem.rotation.z = Math.PI / 2; emblem.position.set(fx + 0.045, 0.95, 0); g.add(emblem);
  const ledMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xeaf4ff, emissiveIntensity: 2.2 });
  const linseMat = new THREE.MeshPhysicalMaterial({ color: 0xdfe6ee, roughness: 0.05, metalness: 0.8, clearcoat: 1 });
  for (const seite of [1, -1]) {
    const geh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.38), schwarz);
    geh.position.set(fx - 0.02, 0.99, seite * 0.77); g.add(geh);
    const glasH = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.26, 0.34), glas);
    glasH.position.set(fx + 0.025, 0.99, seite * 0.77); g.add(glasH);
    for (const dz of [-0.08, 0.08]) {
      const linse = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 24), linseMat);
      linse.rotation.z = Math.PI / 2; linse.position.set(fx + 0.04, 0.96, seite * (0.77 + dz)); g.add(linse);
    }
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.028, 0.32), ledMat);
    led.position.set(fx + 0.045, 1.09, seite * 0.77); g.add(led);
    const nebel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20), linseMat);
    nebel.rotation.z = Math.PI / 2; nebel.position.set(3.035, 0.5, seite * 0.72); g.add(nebel);
  }
  const kennz = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.58), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.5 }));
  kennz.position.set(3.04, 0.6, 0); g.add(kennz);

  // --- Heck: Flügeltüren, Rückleuchten, Griff, Logo ---
  const hx = -2.95;
  const heckFuge = new THREE.Mesh(new THREE.PlaneGeometry(0.014, 1.95), fugeMat);
  heckFuge.position.set(hx - 0.002, 1.62, 0); heckFuge.rotation.y = -Math.PI / 2; g.add(heckFuge);
  const rotMat = new THREE.MeshPhysicalMaterial({ color: 0xa80f18, emissive: 0x4a0000, roughness: 0.1, clearcoat: 1 });
  for (const seite of [1, -1]) {
    const rl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 0.15), rotMat);
    rl.position.set(hx + 0.01, 1.05, seite * 0.88); g.add(rl);
    const rlW = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.1, 0.15), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05 }));
    rlW.position.set(hx + 0.01, 0.9, seite * 0.88); g.add(rlW);
  }
  const hGriff = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.22), schwarz);
  hGriff.position.set(hx - 0.02, 1.3, 0.14); g.add(hGriff);
  const heckLogo = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.34), new THREE.MeshStandardMaterial({ map: logoTextur(), transparent: true, roughness: 0.3, depthWrite: false }));
  heckLogo.position.set(hx - 0.004, 1.95, -0.45); heckLogo.rotation.y = -Math.PI / 2; g.add(heckLogo);
  const bremsl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.4), rotMat);
  bremsl.position.set(hx - 0.01, 2.66, 0); g.add(bremsl);

  // --- Räder: Reifen mit Flanke, Alufelge mit Speichen ---
  const profil = [
    [0.30, -0.13], [0.36, -0.14], [0.43, -0.13], [0.465, -0.1], [0.47, -0.05],
    [0.47, 0.05], [0.465, 0.1], [0.43, 0.13], [0.36, 0.14], [0.30, 0.13]
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const reifenGeo = new THREE.LatheGeometry(profil, 48);
  const felgeGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 40);
  const felgeInnen = new THREE.CylinderGeometry(0.255, 0.255, 0.205, 40);
  const speicheGeo = new THREE.BoxGeometry(0.07, 0.215, 0.24);
  const nabeGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.24, 20);
  for (const x of [VR, HR]) for (const seite of [1, -1]) {
    const rad = new THREE.Group();
    rad.add(new THREE.Mesh(reifenGeo, gummi));
    rad.add(new THREE.Mesh(felgeGeo, alu));
    rad.add(new THREE.Mesh(felgeInnen, schwarz));
    for (let i = 0; i < 5; i++) {
      const w = (i / 5) * Math.PI * 2;
      const sp = new THREE.Mesh(speicheGeo, alu);
      sp.position.set(Math.sin(w) * 0.13, 0, Math.cos(w) * 0.13);
      sp.rotation.y = w;
      rad.add(sp);
    }
    rad.add(new THREE.Mesh(nabeGeo, chrom));
    rad.rotation.x = seite * Math.PI / 2;
    rad.position.set(x, RY, seite * (W / 2 - 0.17));
    g.add(rad);
  }

  // Unterboden (dunkel, damit man nicht durchsieht)
  const unter = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.12, W - 0.3), schwarz);
  unter.position.set(0, 0.42, 0); g.add(unter);

  return g;
}

function logoBild(cb) {
  const img = new Image();
  img.onload = () => cb(img);
  img.src = new URL('../Img/Logo2.png', import.meta.url).href;
}

function logoTextur() {
  const c = document.createElement('canvas'); c.width = 600; c.height = 200;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  logoBild(img => { weissFreistellen(c, img); t.needsUpdate = true; });
  return t;
}

// Logo ohne weißen Hintergrund zeichnen
function weissFreistellen(c, img, x = 0, y = 0, w = c.width, h = c.height) {
  const tmp = document.createElement('canvas'); tmp.width = img.width; tmp.height = img.height;
  const tc = tmp.getContext('2d'); tc.drawImage(img, 0, 0);
  const d = tc.getImageData(0, 0, tmp.width, tmp.height);
  for (let i = 0; i < d.data.length; i += 4) {
    const hell = Math.min(d.data[i], d.data[i + 1], d.data[i + 2]);
    if (hell > 200) d.data[i + 3] = Math.max(0, 255 - (hell - 200) * 4.6);
  }
  tc.putImageData(d, 0, 0);
  c.getContext('2d').drawImage(tmp, x, y, w, h);
}

function beschriftung() {
  const c = document.createElement('canvas'); c.width = 1800; c.height = 1020;
  const ctx = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const swoosh = (y0, dicke, farbe) => {
    ctx.beginPath();
    ctx.moveTo(0, y0 + 120);
    ctx.bezierCurveTo(600, y0 + 140, 1200, y0 + 40, 1800, y0 - 140);
    ctx.lineTo(1800, y0 - 140 + dicke);
    ctx.bezierCurveTo(1200, y0 + 40 + dicke * 1.2, 600, y0 + 140 + dicke, 0, y0 + 120 + dicke);
    ctx.closePath(); ctx.fillStyle = farbe; ctx.fill();
  };
  const zeichne = (img) => {
    ctx.clearRect(0, 0, c.width, c.height);
    const gr = ctx.createLinearGradient(0, 0, 1800, 0);
    gr.addColorStop(0, '#0a3d7a'); gr.addColorStop(1, '#1d8fe8');
    swoosh(760, 64, gr);
    swoosh(845, 20, '#38b6ff');
    if (img) weissFreistellen(c, img, 120, 110, 1260, 420);
    ctx.fillStyle = '#123f75';
    ctx.font = '600 72px "Roboto Condensed", Arial, sans-serif';
    ctx.fillText('Umzüge · Möbelmontage · Transporte', 150, 640);
    ctx.fillStyle = '#1d6fc4';
    ctx.font = '700 64px "Roboto Condensed", Arial, sans-serif';
    ctx.fillText('studies-service.de', 150, 735);
    t.needsUpdate = true;
  };
  zeichne(null);
  logoBild(zeichne);
  return t;
}
