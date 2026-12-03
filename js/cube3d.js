/* ==========================================================================
   CHRONO CUBE · Interactive 3D Product Showcase (Three.js + GLTFLoader)
   - Loads optimized multi-material assets/models/chrono-cube.glb (from Blender/STL)
   - Renders 6 real-time dynamic E-Ink CanvasTextures flush in the 3D screen wells
   - Supports 360° Orbit, smooth 6-face quick flip, physical 3D Power Button click,
     live ticking timer, Work/Break switching, Zoom +/-, Reset Camera, Auto-Rotate
   ========================================================================== */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const DATA = window.CHRONO_DATA;

/* Exact camera vantage points to inspect each face cleanly while showing 3D depth */
const CAMERA_PRESETS = {
  hero:       { pos: [-2.45, 2.25, 2.85], target: [0, 0.02, 0] },
  pomodoro:   { pos: [-0.25, 3.65, 1.15], target: [0, 0.25, 0] },
  rule5217:   { pos: [0.22, 0.42, 3.65],  target: [0, 0.06, 0] },
  marathon:   { pos: [-0.22, 0.42, -3.65], target: [0, 0.06, 0] },
  timeboxing: { pos: [-3.65, 0.42, 0.22], target: [0, 0.06, 0] },
  flowtime:   { pos: [3.65, 0.42, -0.22], target: [0, 0.06, 0] },
  ultradian:  { pos: [0.35, -3.55, 1.35], target: [0, -0.15, 0] }
};

/* Exact screen well transforms measured directly from chrono-cube.glb */
const SCREEN_LAYOUTS = [
  { id: 'pomodoro',   pos: [0, 0.9415, 0],        rot: [-Math.PI / 2, 0, 0],  w: 1.245, h: 1.245, r: 0.12 },
  { id: 'rule5217',   pos: [0, 0.2107, 0.9445],   rot: [0, 0, 0],             w: 1.310, h: 0.915, r: 0.10 },
  { id: 'marathon',   pos: [0, 0.1774, -0.9445],  rot: [0, Math.PI, 0],       w: 1.310, h: 0.915, r: 0.10 },
  { id: 'timeboxing', pos: [-0.9445, 0.1774, 0],  rot: [0, -Math.PI / 2, 0],  w: 1.310, h: 0.915, r: 0.10 },
  { id: 'flowtime',   pos: [0.9445, 0.1774, 0],   rot: [0, Math.PI / 2, 0],   w: 1.310, h: 0.915, r: 0.10 },
  { id: 'ultradian',  pos: [0, -0.956, 0],        rot: [Math.PI / 2, 0, 0],   w: 0.94,  h: 0.94,  r: 0.11 }
];

function formatClock(totalSeconds, showHours = false) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  if (showHours || hrs > 0) {
    return `${hrs}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

/* Rounded rectangle helper for HTML5 Canvas */
function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/* Create a rounded Plane geometry so E-ink screens match the curved STL bezels */
function createRoundedPlaneGeometry(w, h, r, segs = 8) {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ShapeGeometry(shape, segs);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) + hw) / w;
    uvs[i * 2 + 1] = (pos.getY(i) + hh) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geo;
}

/* Draw authentic paper-like E-Ink display UI onto a 512x512 (or 512x360) canvas */
function drawEinkScreen(canvas, mode, state, isActiveFace, flashAlpha = 0) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  // Paper-like matte E-ink base
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#e5e7e2');
  grad.addColorStop(1, '#d6d9d3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle E-ink micro-grain border
  ctx.strokeStyle = 'rgba(28, 32, 38, 0.14)';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, W - 16, H - 16);

  const ink = '#1c2026';
  const inkSoft = '#49525e';
  ctx.fillStyle = ink;
  ctx.strokeStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Top status strip
  ctx.save();
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillStyle = inkSoft;
  ctx.textAlign = 'left';
  // Battery icon
  ctx.strokeStyle = inkSoft;
  ctx.lineWidth = 2.4;
  roundRectPath(ctx, 28, 22, 34, 16, 4);
  ctx.stroke();
  ctx.fillStyle = inkSoft;
  ctx.fillRect(32, 26, 24, 8);
  ctx.fillRect(63, 26, 3, 8);

  // Running / Active indicator dot
  if (isActiveFace && state.running) {
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(84, 30, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText('LIVE', 96, 31);
  } else {
    ctx.fillText(state.phase === 'break' ? 'BREAK' : 'FOCUS', 76, 31);
  }

  // Right status clock
  ctx.textAlign = 'right';
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  ctx.fillText(hhmm, W - 28, 31);
  ctx.restore();

  const cx = W / 2;

  // Mode-specific icon & layout matching official Poster & renders
  if (mode.id === 'pomodoro') {
    // Tomato vector icon
    ctx.save();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(cx, H * 0.25, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, H * 0.25 - 24);
    ctx.quadraticCurveTo(cx + 6, H * 0.25 - 38, cx + 14, H * 0.25 - 34);
    ctx.stroke();
    ctx.restore();

    ctx.font = '800 34px "Be Vietnam Pro", sans-serif';
    ctx.fillStyle = ink;
    ctx.fillText(state.phase === 'break' ? 'POMODORO · NGHỈ' : 'POMODORO', cx, H * 0.42);

    ctx.font = '700 94px "JetBrains Mono", monospace';
    ctx.fillText(formatClock(state.seconds), cx, H * 0.61);

    // Play / Pause circle button icon
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(cx, H * 0.82, 32, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = ink;
    if (state.running) {
      ctx.fillRect(cx - 11, H * 0.82 - 12, 7, 24);
      ctx.fillRect(cx + 4, H * 0.82 - 12, 7, 24);
    } else {
      ctx.beginPath();
      ctx.moveTo(cx - 8, H * 0.82 - 13);
      ctx.lineTo(cx + 15, H * 0.82);
      ctx.lineTo(cx - 8, H * 0.82 + 13);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (mode.id === 'rule5217') {
    // Hourglass icon
    ctx.save();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(cx - 22, H * 0.16);
    ctx.lineTo(cx + 22, H * 0.16);
    ctx.lineTo(cx, H * 0.26);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 22, H * 0.36);
    ctx.lineTo(cx + 22, H * 0.36);
    ctx.lineTo(cx, H * 0.26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillStyle = inkSoft;
    ctx.fillText(state.phase === 'break' ? '52/17 · REST' : '52/17 · DEEP WORK', cx, H * 0.46);

    ctx.font = '700 92px "JetBrains Mono", monospace';
    ctx.fillStyle = ink;
    ctx.fillText(formatClock(state.seconds), cx, H * 0.69);

    // Progress line
    const total = state.phase === 'break' ? mode.breakSeconds : mode.workSeconds;
    const ratio = Math.max(0.02, Math.min(1, 1 - state.seconds / total));
    roundRectPath(ctx, 76, H * 0.85, W - 152, 12, 6);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    roundRectPath(ctx, 78, H * 0.85 + 2, (W - 156) * ratio, 8, 4);
    ctx.fillStyle = ink;
    ctx.fill();
  } else if (mode.id === 'marathon') {
    // Twin mountain peak icon (matches MARATHON.png)
    ctx.save();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(cx - 48, H * 0.32);
    ctx.lineTo(cx - 6, H * 0.14);
    ctx.lineTo(cx + 22, H * 0.32);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 6, H * 0.32);
    ctx.lineTo(cx + 24, H * 0.19);
    ctx.lineTo(cx + 50, H * 0.32);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.font = '800 32px "Be Vietnam Pro", sans-serif';
    ctx.fillStyle = ink;
    ctx.fillText(state.phase === 'break' ? 'MARATHON · NGHỈ' : 'MARATHON', cx, H * 0.44);

    ctx.font = '700 78px "JetBrains Mono", monospace';
    ctx.fillText(formatClock(state.seconds, true), cx, H * 0.66);

    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillStyle = inkSoft;
    const presetMins = Math.round((state.totalSeconds || mode.workSeconds) / 60);
    ctx.fillText(`ULTRADIAN BLOCK · ${presetMins} MIN`, cx, H * 0.85);
  } else if (mode.id === 'timeboxing') {
    // 3 horizontal task bars icon (matches TIMEBOXING.png)
    ctx.save();
    ctx.fillStyle = ink;
    for (let i = 0; i < 3; i++) {
      roundRectPath(ctx, cx - 26, H * 0.15 + i * 16, 52, 9, 3);
      ctx.fill();
    }
    ctx.restore();

    ctx.font = '800 32px "Be Vietnam Pro", sans-serif';
    ctx.fillStyle = ink;
    ctx.fillText('TIMEBOXING', cx, H * 0.42);

    const total = state.totalSeconds || mode.workSeconds;
    const elapsed = Math.max(0, total - state.seconds);
    const ratio = Math.max(0.05, Math.min(1, elapsed / total));

    // Capsule progress bar (matching TIMEBOXING.png)
    const barW = W - 110;
    const barH = 38;
    const barX = 55;
    const barY = H * 0.52;
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    roundRectPath(ctx, barX, barY, barW, barH, 14);
    ctx.stroke();
    ctx.fillStyle = ink;
    roundRectPath(ctx, barX + 5, barY + 5, Math.max(18, (barW - 10) * ratio), barH - 10, 9);
    ctx.fill();
    ctx.restore();

    ctx.font = '700 42px "JetBrains Mono", monospace';
    ctx.fillStyle = ink;
    ctx.fillText(`${formatClock(elapsed)} / ${formatClock(total)}`, cx, H * 0.78);
  } else if (mode.id === 'flowtime') {
    // Stopwatch icon
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(cx, H * 0.25, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.fillRect(cx - 8, H * 0.25 - 32, 16, 5);
    ctx.beginPath();
    ctx.moveTo(cx, H * 0.25);
    ctx.lineTo(cx, H * 0.25 - 14);
    ctx.moveTo(cx, H * 0.25);
    ctx.lineTo(cx + 10, H * 0.25 + 6);
    ctx.stroke();
    ctx.restore();

    ctx.font = '800 32px "Be Vietnam Pro", sans-serif';
    ctx.fillStyle = ink;
    ctx.fillText(state.phase === 'break' ? 'FLOWTIME · NGHỈ' : 'FLOWTIME', cx, H * 0.44);

    ctx.font = '700 84px "JetBrains Mono", monospace';
    ctx.fillText(formatClock(state.seconds), cx, H * 0.66);

    const mins = Math.floor(state.seconds / 60);
    const sugBreak = mins < 25 ? 5 : mins < 50 ? 10 : 15;
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillStyle = inkSoft;
    ctx.fillText(
      state.phase === 'break' ? 'PHỤC HỒI NĂNG LƯỢNG' : `COUNT UP ↑ · GỢI Ý NGHỈ ${sugBreak}P`,
      cx,
      H * 0.85
    );
  } else {
    // Face 6: Ultradian / Base Status E-ink screen
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let x = -70; x <= 70; x += 4) {
      const y = Math.sin((x / 70) * Math.PI * 2) * 18;
      if (x === -70) ctx.moveTo(cx + x, H * 0.24 + y);
      else ctx.lineTo(cx + x, H * 0.24 + y);
    }
    ctx.stroke();
    ctx.restore();

    ctx.font = '800 30px "Be Vietnam Pro", sans-serif';
    ctx.fillStyle = ink;
    ctx.fillText('ULTRADIAN RHYTHM', cx, H * 0.41);

    ctx.font = '700 76px "JetBrains Mono", monospace';
    ctx.fillText(formatClock(state.seconds), cx, H * 0.59);

    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillStyle = inkSoft;
    ctx.fillText('90M FOCUS · 20M RECOVERY', cx, H * 0.74);
    ctx.fillText('E-INK · IMU 6-AXIS · USB-C', cx, H * 0.84);
  }

  // Subtle E-ink dark invert flash during refresh
  if (flashAlpha > 0.01) {
    ctx.fillStyle = `rgba(22, 26, 33, ${flashAlpha * 0.55})`;
    ctx.fillRect(0, 0, W, H);
  }
}

/* Fallback procedural geometry if GLB cannot be fetched (e.g. file:// protocol) */
function buildProceduralCubeGroup() {
  const group = new THREE.Group();
  const upperMat = new THREE.MeshStandardMaterial({ color: 0xf0f2f5, roughness: 0.42, metalness: 0.02 });
  const lowerMat = new THREE.MeshStandardMaterial({ color: 0x78808e, roughness: 0.52, metalness: 0.08 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x384252, roughness: 0.32, metalness: 0.25 });
  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: new THREE.Color(0x3b82f6),
    emissiveIntensity: 1.4,
    roughness: 0.2
  });
  const btnMat = new THREE.MeshStandardMaterial({ color: 0xc8d0dc, roughness: 0.28, metalness: 0.45 });
  const feetMat = new THREE.MeshStandardMaterial({ color: 0x282d36, roughness: 0.85 });

  const upper = new THREE.Mesh(new THREE.BoxGeometry(1.94, 1.38, 1.94), upperMat);
  upper.position.y = 0.29;
  upper.name = 'UpperShell';
  group.add(upper);

  const lower = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.58, 1.94), lowerMat);
  lower.position.y = -0.69;
  lower.name = 'LowerBase';
  group.add(lower);

  const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.05, 1.66), bezelMat);
  bezel.position.y = 1.00;
  bezel.name = 'TopBezel';
  group.add(bezel);

  const ledRing = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.038, 1.74), ledMat);
  ledRing.position.y = 0.995;
  ledRing.name = 'LedRing';
  group.add(ledRing);

  const pBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 24), btnMat);
  pBtn.rotation.x = Math.PI / 2;
  pBtn.position.set(-0.534, -0.773, 0.99);
  pBtn.name = 'PowerButton';
  group.add(pBtn);

  [
    [-0.66, -1.0, -0.66],
    [0.66, -1.0, -0.66],
    [-0.66, -1.0, 0.66],
    [0.66, -1.0, 0.66]
  ].forEach(([x, y, z]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20), feetMat);
    foot.position.set(x, y, z);
    foot.name = 'RubberFeet';
    group.add(foot);
  });

  return group;
}

/* Main Showcase Controller */
export function initChronoCubeShowcase(rootEl, initialModeId) {
  if (!rootEl || !DATA) return;

  const canvasWrap = rootEl.querySelector('[data-cube-canvas]');
  const loadingEl = rootEl.querySelector('[data-cube-loading]');
  const faceBar = rootEl.querySelector('[data-face-bar]');
  const inspector = rootEl.querySelector('[data-inspector]');
  const statusLabel = rootEl.querySelector('[data-status-label]');
  const physicalBtnHotspot = rootEl.querySelector('[data-physical-btn]');

  // Per-mode live timer states
  const timerStates = {};
  DATA.modes.forEach((m) => {
    timerStates[m.id] = {
      running: false,
      phase: 'work',
      seconds: m.id === 'timeboxing' ? 15 * 60 : m.workSeconds,
      totalSeconds: m.workSeconds || 30 * 60,
      presetIndex: 0
    };
  });

  let activeModeId =
    initialModeId && DATA.modes.some((m) => m.id === initialModeId) ? initialModeId : 'pomodoro';

  /* ---------- Three.js Scene Setup ---------- */
  const scene = new THREE.Scene();
  const width = canvasWrap.clientWidth || 640;
  const height = canvasWrap.clientHeight || 460;

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
  camera.position.set(...CAMERA_PRESETS.hero.pos);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  canvasWrap.appendChild(renderer.domElement);

  // Clean studio IBL environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // Lighting rig
  const ambient = new THREE.AmbientLight(0xdbe8ff, 0.55);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8bb6ff, 0.85);
  rimLight.position.set(-5, 3, -4);
  scene.add(rimLight);

  const ledGlowLight = new THREE.PointLight(0x3b82f6, 2.2, 6.5);
  ledGlowLight.position.set(0, 1.45, 0);
  scene.add(ledGlowLight);

  // OrbitControls
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 2.4;
  controls.maxDistance = 6.5;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 1.5;

  // Root cube container (for gentle hover bob + button feedback)
  const cubeRoot = new THREE.Group();
  scene.add(cubeRoot);

  // Subtle floor shadow disc beneath cube
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d');
  const sgrad = sctx.createRadialGradient(128, 128, 14, 128, 128, 120);
  sgrad.addColorStop(0, 'rgba(3, 8, 20, 0.55)');
  sgrad.addColorStop(0.55, 'rgba(3, 8, 20, 0.22)');
  sgrad.addColorStop(1, 'rgba(3, 8, 20, 0)');
  sctx.fillStyle = sgrad;
  sctx.fillRect(0, 0, 256, 256);
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.4),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1.28;
  scene.add(shadowPlane);

  /* ---------- Glowing LED Halo Strip & Dynamic E-Ink Screens ---------- */
  let ledMaterials = [];
  let powerButtonMesh = null;
  let buttonPressProgress = 0;

  // Add crisp glowing LED outline frame on top bezel
  const ledHaloMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: new THREE.Color(0x3b82f6),
    emissiveIntensity: 1.75,
    roughness: 0.15,
    metalness: 0.05
  });
  ledMaterials.push(ledHaloMat);

  const screenMeshes = [];
  const screenEntries = {};

  SCREEN_LAYOUTS.forEach((cfg) => {
    const mode = DATA.modes.find((m) => m.id === cfg.id);
    const canvas = document.createElement('canvas');
    const isSquare = Math.abs(cfg.w - cfg.h) < 0.05;
    canvas.width = 512;
    canvas.height = isSquare ? 512 : 360;

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.78,
      metalness: 0.02
    });

    const geo = createRoundedPlaneGeometry(cfg.w, cfg.h, cfg.r, 8);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...cfg.pos);
    mesh.rotation.set(...cfg.rot);
    mesh.userData = { screenModeId: cfg.id };
    cubeRoot.add(mesh);

    screenMeshes.push(mesh);
    screenEntries[cfg.id] = { mode, canvas, tex, mesh, flash: 0 };
  });

  function refreshAllScreens() {
    Object.values(screenEntries).forEach((entry) => {
      const st = timerStates[entry.mode.id];
      drawEinkScreen(entry.canvas, entry.mode, st, entry.mode.id === activeModeId, entry.flash);
      entry.tex.needsUpdate = true;
    });
  }

  function triggerEinkFlash(modeId) {
    if (screenEntries[modeId]) {
      screenEntries[modeId].flash = 1.0;
    }
  }

  /* ---------- Load Real Optimized GLB (with Seamless Fallback) ---------- */
  function attachModel(modelGroup, sourceTag) {
    modelGroup.traverse((child) => {
      if (!child.isMesh) return;
      if (child.name === 'LedRing') {
        child.material = ledHaloMat;
      } else if (child.name === 'PowerButton') {
        powerButtonMesh = child;
        child.userData.isPowerButton = true;
      } else if (child.name === 'UpperShell') {
        child.material.roughness = 0.42;
        child.material.metalness = 0.02;
      } else if (child.name === 'LowerBase') {
        child.material.roughness = 0.52;
        child.material.metalness = 0.08;
      }
    });
    cubeRoot.add(modelGroup);

    // Add an extra clickable invisible sphere over the front PowerButton for generous touch/click target
    const btnHitbox = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 16, 16),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    btnHitbox.position.set(-0.534, -0.773, 1.02);
    btnHitbox.userData.isPowerButton = true;
    cubeRoot.add(btnHitbox);
    screenMeshes.push(btnHitbox);

    if (loadingEl) loadingEl.classList.add('hidden');
    if (statusLabel) {
      statusLabel.dataset.source = sourceTag;
    }
    refreshAllScreens();
    updateInspector();
  }

  const loader = new GLTFLoader();
  loader.load(
    'assets/models/chrono-cube.glb',
    (gltf) => {
      attachModel(gltf.scene, 'GLB 3D (Blender)');
    },
    undefined,
    () => {
      attachModel(buildProceduralCubeGroup(), '3D Procedural Fallback');
    }
  );

  /* ---------- Smooth Camera Glide ---------- */
  let camAnim = null;

  function flyCameraTo(presetKey) {
    const preset = CAMERA_PRESETS[presetKey] || CAMERA_PRESETS.hero;
    camAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...preset.pos),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...preset.target),
      t: 0
    };
  }

  controls.addEventListener('start', () => {
    camAnim = null;
  });

  /* ---------- Mode Switching & Physical Button Simulation ---------- */
  function setActiveMode(modeId, animateCamera = true) {
    const mode = DATA.modes.find((m) => m.id === modeId);
    if (!mode) return;
    activeModeId = modeId;

    // Update dynamic CSS variable & 3D LED glow color
    document.documentElement.style.setProperty('--active-mode', mode.color);
    const col = new THREE.Color(mode.color);
    ledMaterials.forEach((m) => {
      m.color.copy(col);
      m.emissive.copy(col);
    });
    ledGlowLight.color.copy(col);

    triggerEinkFlash(modeId);
    if (animateCamera) {
      flyCameraTo(modeId);
    }

    // Highlight active face button
    if (faceBar) {
      faceBar.querySelectorAll('.face-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.faceId === modeId);
      });
    }

    if (statusLabel) {
      statusLabel.textContent = `MẶT 0${mode.faceIndex} · ${mode.name.toUpperCase()} (${mode.facePosition})`;
    }

    refreshAllScreens();
    updateInspector();
  }

  function pressPhysicalButton(action = 'toggle') {
    buttonPressProgress = 1.0;
    const mode = DATA.modes.find((m) => m.id === activeModeId);
    const st = timerStates[activeModeId];
    if (!mode || !st) return;

    if (action === 'toggle') {
      st.running = !st.running;
    } else if (action === 'phase') {
      st.running = false;
      if (mode.id === 'marathon' && st.phase === 'work') {
        // Cycle 90m -> 120m -> 180m -> Break 20m
        const presets = [90 * 60, 120 * 60, 180 * 60];
        st.presetIndex = (st.presetIndex + 1) % (presets.length + 1);
        if (st.presetIndex < presets.length) {
          st.phase = 'work';
          st.totalSeconds = presets[st.presetIndex];
          st.seconds = st.totalSeconds;
        } else {
          st.phase = 'break';
          st.totalSeconds = mode.breakSeconds;
          st.seconds = mode.breakSeconds;
        }
      } else if (mode.id === 'timeboxing') {
        const presets = [30 * 60, 45 * 60, 60 * 60];
        st.presetIndex = (st.presetIndex + 1) % presets.length;
        st.totalSeconds = presets[st.presetIndex];
        st.seconds = Math.round(st.totalSeconds * 0.5);
      } else {
        st.phase = st.phase === 'work' ? 'break' : 'work';
        st.seconds = st.phase === 'break' ? mode.breakSeconds : mode.workSeconds;
        st.totalSeconds = st.seconds || 30 * 60;
      }
    } else if (action === 'reset') {
      st.running = false;
      st.phase = 'work';
      st.presetIndex = 0;
      st.totalSeconds = mode.workSeconds || 30 * 60;
      st.seconds = mode.id === 'timeboxing' ? 15 * 60 : mode.workSeconds;
    }

    triggerEinkFlash(activeModeId);
    refreshAllScreens();
    updateInspector();
  }

  /* ---------- Raycasting: Click 3D Button or Any Screen Face ---------- */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downXY = null;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    downXY = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downXY) return;
    const dist = Math.hypot(e.clientX - downXY.x, e.clientY - downXY.y);
    downXY = null;
    if (dist > 6) return; // User was orbiting, not clicking

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(screenMeshes, false);
    if (!hits.length) return;
    const hit = hits[0].object;
    if (hit.userData.isPowerButton) {
      pressPhysicalButton('toggle');
    } else if (hit.userData.screenModeId) {
      if (hit.userData.screenModeId === activeModeId) {
        pressPhysicalButton('toggle');
      } else {
        setActiveMode(hit.userData.screenModeId, true);
      }
    }
  });

  /* ---------- Build Face Selector Bar ---------- */
  if (faceBar) {
    faceBar.innerHTML = DATA.modes
      .map(
        (m) => `
      <button class="face-btn ${m.id === activeModeId ? 'active' : ''}" data-face-id="${m.id}" style="--btn-color:${m.color};">
        <span class="face-dot"></span>
        <span class="face-name">${m.name}</span>
        <span class="face-sub">${m.shortLabel}</span>
      </button>
    `
      )
      .join('');

    faceBar.querySelectorAll('.face-btn').forEach((btn) => {
      btn.addEventListener('click', () => setActiveMode(btn.dataset.faceId, true));
    });
  }

  /* ---------- Render Companion Inspector Panel ---------- */
  function updateInspector() {
    if (!inspector) return;
    const mode = DATA.modes.find((m) => m.id === activeModeId);
    const st = timerStates[activeModeId];
    if (!mode || !st) return;

    const showHours = mode.id === 'marathon';
    let displayTime = formatClock(st.seconds, showHours);
    let progressPct = 40;

    if (mode.id === 'timeboxing') {
      const total = st.totalSeconds || 30 * 60;
      const elapsed = Math.max(0, total - st.seconds);
      displayTime = `${formatClock(elapsed)} / ${formatClock(total)}`;
      progressPct = Math.round((elapsed / total) * 100);
    } else if (mode.countUp && st.phase === 'work') {
      displayTime = `${formatClock(st.seconds)} ↑`;
      progressPct = Math.min(100, Math.round((st.seconds / (50 * 60)) * 100));
    } else {
      const total = st.phase === 'break' ? mode.breakSeconds : st.totalSeconds || mode.workSeconds || 1;
      progressPct = Math.min(100, Math.max(4, Math.round(((total - st.seconds) / total) * 100)));
    }

    const phaseLabel =
      mode.id === 'timeboxing'
        ? `KHUNG ${Math.round((st.totalSeconds || 1800) / 60)}P`
        : st.phase === 'break'
          ? 'NGHỈ PHỤC HỒI'
          : st.running
            ? 'ĐANG ĐẾM'
            : 'SẴN SÀNG';

    const switchBtnLabel =
      mode.id === 'timeboxing'
        ? 'Đổi khung (30/45/60p)'
        : mode.id === 'marathon'
          ? 'Đổi mốc (90/120/180p)'
          : st.phase === 'work'
            ? 'Chuyển sang Nghỉ'
            : 'Chuyển sang Học';

    inspector.innerHTML = `
      <div class="inspector-head">
        <span class="mode-badge">MẶT 0${mode.faceIndex} · ${mode.facePosition}</span>
        <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-muted);">E-INK + LED</span>
      </div>

      <div class="eink-card eink-simulator">
        <div class="eink-sim-header">
          <span>MÀN HÌNH E-INK ĐỒNG BỘ 3D</span>
          <span>${mode.name.toUpperCase()}</span>
        </div>
        <div class="eink-sim-main">
          <div class="eink-sim-time">${displayTime}</div>
          <span class="eink-sim-phase">${phaseLabel}</span>
        </div>
        <div class="eink-progress" aria-label="Tiến độ chu kỳ">
          <div class="eink-progress-fill" style="width:${progressPct}%;"></div>
        </div>
      </div>

      <div class="sim-controls">
        <button class="sim-btn primary" data-sim="toggle">
          ${st.running ? '⏸ Tạm dừng' : '▶ Bấm nút chạy'}
        </button>
        <button class="sim-btn" data-sim="phase">${switchBtnLabel}</button>
        <button class="sim-btn" data-sim="reset">↺ Đặt lại</button>
      </div>

      <div class="inspector-principle">
        <h3>${mode.name} — <span style="color:var(--text-ice);font-weight:600;">${mode.shortLabel}</span></h3>
        <p>${mode.principle}</p>
      </div>

      <div class="spec-mini-grid">
        <div class="spec-mini">
          <span>Chu kỳ chuẩn</span>
          <strong>${mode.cycleSpec}</strong>
        </div>
        <div class="spec-mini">
          <span>Phù hợp nhất cho</span>
          <strong>${mode.bestFor}</strong>
        </div>
      </div>

      <div>
        <h4 style="font-size:0.78rem;font-family:var(--font-mono);text-transform:uppercase;color:var(--text-ice);margin-bottom:8px;">
          Thao tác trên khối lập phương
        </h4>
        <ul class="inspector-tips">
          ${mode.howToUse.map((tip) => `<li>${tip}</li>`).join('')}
        </ul>
      </div>
    `;

    inspector.querySelectorAll('[data-sim]').forEach((btn) => {
      btn.addEventListener('click', () => pressPhysicalButton(btn.dataset.sim));
    });
  }

  /* ---------- Auxiliary Viewport Controls ---------- */
  const resetBtn = rootEl.querySelector('[data-cam-reset]');
  const zoomInBtn = rootEl.querySelector('[data-cam-zoom-in]');
  const zoomOutBtn = rootEl.querySelector('[data-cam-zoom-out]');
  const autoRotateBtn = rootEl.querySelector('[data-cam-autorotate]');

  if (resetBtn) {
    resetBtn.addEventListener('click', () => flyCameraTo('hero'));
  }
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => {
      const dir = camera.position.clone().sub(controls.target);
      const nextLen = Math.max(controls.minDistance, dir.length() * 0.84);
      dir.setLength(nextLen);
      camera.position.copy(controls.target).add(dir);
    });
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => {
      const dir = camera.position.clone().sub(controls.target);
      const nextLen = Math.min(controls.maxDistance, dir.length() * 1.18);
      dir.setLength(nextLen);
      camera.position.copy(controls.target).add(dir);
    });
  }
  if (autoRotateBtn) {
    autoRotateBtn.addEventListener('click', () => {
      controls.autoRotate = !controls.autoRotate;
      autoRotateBtn.classList.toggle('active', controls.autoRotate);
      autoRotateBtn.textContent = controls.autoRotate ? '⟳ Tự xoay: BẬT' : '⟳ Tự xoay: TẮT';
    });
  }
  if (physicalBtnHotspot) {
    physicalBtnHotspot.addEventListener('click', () => pressPhysicalButton('toggle'));
  }

  /* ---------- Live 1-Second Timer Ticker ---------- */
  setInterval(() => {
    let changed = false;
    DATA.modes.forEach((m) => {
      const st = timerStates[m.id];
      if (!st.running) return;
      changed = true;
      if (m.countUp && st.phase === 'work') {
        st.seconds += 1;
      } else {
        if (st.seconds > 0) {
          st.seconds -= 1;
        } else {
          // Auto switch work <-> break when timer completes
          st.phase = st.phase === 'work' ? 'break' : 'work';
          st.seconds = st.phase === 'break' ? m.breakSeconds : m.workSeconds;
          triggerEinkFlash(m.id);
        }
      }
    });
    if (changed) {
      refreshAllScreens();
      updateInspector();
    }
  }, 1000);

  /* ---------- Render Loop ---------- */
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());

    // Smooth camera glide interpolation
    if (camAnim) {
      camAnim.t = Math.min(1, camAnim.t + dt * 2.1);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (camAnim.t >= 1) camAnim = null;
    }

    // Physical power button press spring animation
    if (buttonPressProgress > 0.001) {
      buttonPressProgress = Math.max(0, buttonPressProgress - dt * 4.5);
      if (powerButtonMesh) {
        const push = Math.sin(buttonPressProgress * Math.PI) * 0.032;
        powerButtonMesh.position.z = -push;
      }
    } else if (powerButtonMesh && powerButtonMesh.position.z !== 0) {
      powerButtonMesh.position.z = 0;
    }

    // E-ink refresh flash decay
    let needsFlashRedraw = false;
    Object.values(screenEntries).forEach((entry) => {
      if (entry.flash > 0.01) {
        entry.flash = Math.max(0, entry.flash - dt * 3.8);
        needsFlashRedraw = true;
      }
    });
    if (needsFlashRedraw) refreshAllScreens();

    // Gentle LED breathing pulse when active timer is running
    const activeState = timerStates[activeModeId];
    const pulse = activeState && activeState.running ? 1.65 + Math.sin(clock.elapsedTime * 3.4) * 0.45 : 1.35;
    ledHaloMat.emissiveIntensity = pulse;

    controls.update();
    renderer.render(scene, camera);
  }

  // Handle container resize cleanly
  const ro = new ResizeObserver(() => {
    const w = canvasWrap.clientWidth;
    const h = canvasWrap.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  ro.observe(canvasWrap);

  // Initialize active mode without losing hero isometric framing unless URL specifies a mode
  setActiveMode(activeModeId, Boolean(initialModeId));
  animate();

  // Expose public method for external triggers (e.g. "Xem mặt này trên 3D" buttons)
  rootEl.chronoController = {
    selectMode: (id) => setActiveMode(id, true),
    resetView: () => flyCameraTo('hero'),
    pressButton: () => pressPhysicalButton('toggle')
  };
}

// Auto-boot any [data-chrono-showcase] element on the page
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const urlMode = params.get('mode');
  document.querySelectorAll('[data-chrono-showcase]').forEach((el) => {
    initChronoCubeShowcase(el, urlMode);
  });
});
