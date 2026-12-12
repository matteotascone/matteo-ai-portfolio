// 3D Italian Lessons — Phase 2: Three.js moonlit lesson stage
// Exposes initScene(container) -> { ok, moveTo(prep) }. Falls back gracefully without WebGL.
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// Where the glowing sphere goes for each preposition (main cube at x=0, marble cube at x=2.4)
export const POSITIONS = {
  su:      [0, 2.15, 0],
  in:      [0, 1.2, 0],
  sotto:   [0, 0.32, 0],
  vicino:  [-1.45, 1.2, 0.2],
  davanti: [0, 1.2, 1.45],
  tra:     [1.2, 1.0, 0],
};

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch { return false; }
}

function fallback(container, msg) {
  const d = document.createElement("div");
  d.className = "stage-fallback";
  d.innerHTML = "<p>🌙 " + msg + "<br><small>The lesson still works: tap a preposition to hear and read it.</small></p>";
  container.appendChild(d);
  return { ok: false, moveTo() {} };
}

function woodTexture(THREE) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#9a6638"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 46; i++) {
    g.strokeStyle = "rgba(" + (60 + Math.random() * 40) + ",35,15," + (0.15 + Math.random() * 0.25) + ")";
    g.lineWidth = 1 + Math.random() * 3;
    g.beginPath(); const y = Math.random() * 256; g.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x / 40 + i) * 6);
    g.stroke();
  }
  g.strokeStyle = "rgba(255,220,160,.35)"; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function marbleTexture(THREE) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#eef0f4"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 14; i++) {
    g.strokeStyle = "rgba(120,130,150," + (0.15 + Math.random() * 0.3) + ")";
    g.lineWidth = 0.6 + Math.random() * 1.6;
    g.beginPath(); let x = Math.random() * 256, y = 0; g.moveTo(x, y);
    while (y < 256) { x += (Math.random() - 0.5) * 30; y += 12 + Math.random() * 18; g.lineTo(x, y); }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function initScene(container) {
  if (!container) return { ok: false, moveTo() {} };
  if (!webglAvailable()) return fallback(container, "3D is not available in this browser.");
  let THREE;
  try {
    THREE = await Promise.race([
      import(THREE_URL),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 15000)),
    ]);
  }
  catch { return fallback(container, "Could not load Three.js (offline?)."); }

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
  catch { return fallback(container, "3D is not available on this device."); }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b1020, 9, 22);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(1.6, 3.0, 6.6);

  // Lights: cool moonlight + warm gold fill
  scene.add(new THREE.HemisphereLight(0xbcd0ff, 0x1a1530, 0.55));
  const moonLight = new THREE.DirectionalLight(0xdfe6ff, 1.5);
  moonLight.position.set(-4, 7, 3); moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  scene.add(moonLight);
  const warm = new THREE.PointLight(0xf2c46d, 6, 9, 2); warm.position.set(3, 2, 3); scene.add(warm);

  // Moon in the sky
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.1, 48, 48), new THREE.MeshBasicMaterial({ color: 0xe8edf7 }));
  moon.position.set(-3.6, 3.9, -8); scene.add(moon);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 32), new THREE.MeshBasicMaterial({ color: 0xbcd0ff, transparent: true, opacity: 0.12 }));
  halo.position.copy(moon.position); scene.add(halo);

  // Stars
  const starGeo = new THREE.BufferGeometry(); const N = 500; const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[i*3] = (Math.random() - 0.5) * 40; pos[i*3+1] = Math.random() * 16 + 1; pos[i*3+2] = -Math.random() * 18 - 4; }
  starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.8 })));

  // Lesson group (rotatable)
  const group = new THREE.Group(); group.position.x = -0.6; scene.add(group);

  const floor = new THREE.Mesh(new THREE.CircleGeometry(4.2, 64), new THREE.MeshStandardMaterial({ color: 0x1b2340, roughness: 0.9 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; group.add(floor);
  const ring = new THREE.Mesh(new THREE.RingGeometry(4.1, 4.2, 64), new THREE.MeshBasicMaterial({ color: 0xf2c46d, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.005; group.add(ring);

  // Main wooden cube, floating so "sotto" is visible
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTexture(THREE), roughness: 0.65, transparent: true, opacity: 1 });
  const cube = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), woodMat);
  cube.position.set(0, 1.2, 0); cube.castShadow = true; group.add(cube);
  const cubeEdges = new THREE.LineSegments(new THREE.EdgesGeometry(cube.geometry), new THREE.LineBasicMaterial({ color: 0xf2c46d, transparent: true, opacity: 0.0 }));
  cube.add(cubeEdges);

  // Marble cube (for "tra")
  const marble = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), new THREE.MeshStandardMaterial({ map: marbleTexture(THREE), roughness: 0.25, metalness: 0.05 }));
  marble.position.set(2.4, 0.45, 0); marble.castShadow = true; marble.receiveShadow = true; group.add(marble);

  // Glowing orb
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 40, 40), new THREE.MeshStandardMaterial({ color: 0xffd98a, emissive: 0xf2a93f, emissiveIntensity: 1.4, roughness: 0.3 }));
  orb.castShadow = true; group.add(orb);
  const orbLight = new THREE.PointLight(0xffc970, 3, 4, 2); orb.add(orbLight);
  const target = new THREE.Vector3(...POSITIONS.su); orb.position.copy(target);
  let cubeOpacity = 1, cubeOpacityTarget = 1;

  // Resize
  function resize() {
    const w = container.clientWidth || 600, h = container.clientHeight || 400;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(container); else window.addEventListener("resize", resize);

  // Drag rotation + pointer parallax
  let dragging = false, lastX = 0, rotY = -0.35, rotTarget = -0.35, px = 0, py = 0;
  const el = renderer.domElement;
  el.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; el.setPointerCapture?.(e.pointerId); });
  el.addEventListener("pointerup", () => { dragging = false; });
  el.addEventListener("pointercancel", () => { dragging = false; });
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width - 0.5); py = ((e.clientY - r.top) / r.height - 0.5);
    if (dragging) { rotTarget += (e.clientX - lastX) * 0.01; lastX = e.clientX; }
  });

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();
  let visible = true;
  if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(container);

  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const t = clock.getElapsedTime();
    rotY += (rotTarget - rotY) * 0.08;
    group.rotation.y = rotY;
    camera.position.x = 1.6 + px * 0.8; camera.position.y = 3.0 - py * 0.5;
    camera.lookAt(0.2, 1.0, 0);
    orb.position.lerp(target, reduce ? 1 : 0.07);
    const bob = reduce ? 0 : Math.sin(t * 2.2) * 0.04;
    orb.position.y += bob * 0.2;
    cube.rotation.y = reduce ? 0 : Math.sin(t * 0.5) * 0.06;
    cubeOpacity += (cubeOpacityTarget - cubeOpacity) * 0.08;
    woodMat.opacity = cubeOpacity; woodMat.depthWrite = cubeOpacity > 0.95;
    cubeEdges.material.opacity = 1 - cubeOpacity;
    halo.scale.setScalar(1 + Math.sin(t) * 0.03);
    renderer.render(scene, camera);
  }
  tick();

  return {
    ok: true,
    moveTo(prep) {
      const p = POSITIONS[prep]; if (!p) return;
      target.set(p[0], p[1], p[2]);
      cubeOpacityTarget = prep === "in" ? 0.28 : 1;
      if (prep === "davanti" || prep === "tra") rotTarget = -0.35;
    },
  };
}
