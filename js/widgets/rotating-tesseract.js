// Demo widget: a 4D hypercube (tesseract) rotating in any of the six coordinate planes.
// Shows how to do an animation with Three.js, including a 4D -> 3D perspective projection.
// Edge color shows the fourth coordinate w.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';

const PLANES = [['xy', 0, 1], ['xz', 0, 2], ['xw', 0, 3], ['yz', 1, 2], ['yw', 1, 3], ['zw', 2, 3]];

export default function mount(el, options, ctx) {
  // --- geometry of the tesseract: 16 vertices, 32 edges -----------------------------
  const verts = [];
  for (let i = 0; i < 16; i++) verts.push([0, 1, 2, 3].map((b) => ((i >> b) & 1 ? 1 : -1)));
  const edges = [];
  for (let i = 0; i < 16; i++) {
    for (let b = 0; b < 4; b++) {
      const j = i ^ (1 << b);
      if (j > i) edges.push([i, j]);
    }
  }

  // --- state ---------------------------------------------------------------------------
  const angle = Object.fromEntries(PLANES.map((p) => [p[0], 0]));
  const spin = Object.fromEntries(PLANES.map((p) => [p[0], p[0] === 'xw']));
  let playing = true;
  let visible = true;
  const SPEED = 0.7; // radians per second

  // --- DOM -----------------------------------------------------------------------------
  const wrap = document.createElement('div');
  wrap.className = 'three-wrap';
  el.append(wrap);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) {
    el.innerHTML = '<div class="widget-error">This animation needs WebGL, which is not available in this browser.</div>';
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  wrap.append(renderer.domElement);

  const ui = document.createElement('div');
  ui.innerHTML =
    '<div class="widget-controls"><button class="play">Pause</button><button class="reset">Reset</button>' +
    '<span class="widget-caption" style="padding:0">Drag to orbit. Color shows the fourth coordinate ' +
    ctx.tex('w', false) + '.</span></div><div class="plane-rows"></div>';
  el.append(ui);

  const rows = ui.querySelector('.plane-rows');
  const sliders = {};
  const degs = {};
  for (const [name] of PLANES) {
    const row = document.createElement('div');
    row.className = 'plane-row';
    row.innerHTML =
      '<span>' + name + '</span><input type="range" min="-3.1416" max="3.1416" step="0.01" value="0">' +
      '<span class="deg">0&deg;</span><label title="Spin continuously"><input type="checkbox"' +
      (spin[name] ? ' checked' : '') + '> spin</label>';
    rows.append(row);
    sliders[name] = row.querySelector('input[type=range]');
    degs[name] = row.querySelector('.deg');
    sliders[name].addEventListener('input', () => { angle[name] = +sliders[name].value; });
    row.querySelector('input[type=checkbox]').addEventListener('change', (e) => { spin[name] = e.target.checked; });
  }

  const playBtn = ui.querySelector('.play');
  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? 'Pause' : 'Play';
  });
  ui.querySelector('.reset').addEventListener('click', () => {
    for (const [name] of PLANES) angle[name] = 0;
  });

  // --- scene -----------------------------------------------------------------------------
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(3.4, 2.4, 6);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;

  const lineGeo = new THREE.BufferGeometry();
  const linePos = new Float32Array(edges.length * 2 * 3);
  const lineCol = new Float32Array(edges.length * 2 * 3);
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
  lineGeo.setAttribute('color', new THREE.BufferAttribute(lineCol, 3));
  scene.add(new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ vertexColors: true })));

  const ptGeo = new THREE.BufferGeometry();
  const ptPos = new Float32Array(16 * 3);
  const ptCol = new Float32Array(16 * 3);
  ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPos, 3));
  ptGeo.setAttribute('color', new THREE.BufferAttribute(ptCol, 3));
  scene.add(new THREE.Points(ptGeo, new THREE.PointsMaterial({ size: 7, sizeAttenuation: false, vertexColors: true })));

  const cNear = new THREE.Color(ctx.cssVar('--accent2'));  // large w
  const cFar = new THREE.Color(ctx.cssVar('--accent'));    // small w
  const tmp = new THREE.Color();

  const work = verts.map(() => [0, 0, 0, 0]);
  const proj = verts.map(() => [0, 0, 0]);
  const colors = verts.map(() => new THREE.Color());

  function compute() {
    const D = 4; // distance of the 4D "eye" along the w axis
    verts.forEach((v, k) => {
      const p = work[k];
      p[0] = v[0]; p[1] = v[1]; p[2] = v[2]; p[3] = v[3];
      for (const [name, i, j] of PLANES) {
        const a = angle[name];
        if (a === 0) continue;
        const c = Math.cos(a), s = Math.sin(a);
        const pi = p[i], pj = p[j];
        p[i] = c * pi - s * pj;
        p[j] = s * pi + c * pj;
      }
      const f = D / (D - p[3]);
      proj[k][0] = p[0] * f; proj[k][1] = p[1] * f; proj[k][2] = p[2] * f;
      colors[k].copy(tmp.lerpColors(cFar, cNear, Math.min(1, Math.max(0, (p[3] + 2) / 4))));
    });
    edges.forEach(([a, b], e) => {
      for (let t = 0; t < 2; t++) {
        const k = t === 0 ? a : b;
        const o = (e * 2 + t) * 3;
        linePos[o] = proj[k][0]; linePos[o + 1] = proj[k][1]; linePos[o + 2] = proj[k][2];
        lineCol[o] = colors[k].r; lineCol[o + 1] = colors[k].g; lineCol[o + 2] = colors[k].b;
      }
    });
    verts.forEach((_, k) => {
      ptPos[k * 3] = proj[k][0]; ptPos[k * 3 + 1] = proj[k][1]; ptPos[k * 3 + 2] = proj[k][2];
      ptCol[k * 3] = colors[k].r; ptCol[k * 3 + 1] = colors[k].g; ptCol[k * 3 + 2] = colors[k].b;
    });
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.attributes.color.needsUpdate = true;
    ptGeo.attributes.position.needsUpdate = true;
    ptGeo.attributes.color.needsUpdate = true;
  }

  // --- sizing, visibility, loop --------------------------------------------------------
  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();

  const io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; });
  io.observe(wrap);

  let raf = 0;
  let last = performance.now();
  let disposed = false;
  function frame(now) {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!visible) return;
    if (playing) {
      for (const [name] of PLANES) {
        if (spin[name]) {
          let a = angle[name] + SPEED * dt;
          if (a > Math.PI) a -= 2 * Math.PI;
          angle[name] = a;
        }
      }
    }
    for (const [name] of PLANES) {
      sliders[name].value = angle[name];
      degs[name].innerHTML = Math.round((angle[name] * 180) / Math.PI) + '&deg;';
    }
    compute();
    controls.update();
    renderer.render(scene, camera);
  }
  compute();
  raf = requestAnimationFrame(frame);

  return {
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      lineGeo.dispose();
      ptGeo.dispose();
      renderer.dispose();
    },
  };
}
