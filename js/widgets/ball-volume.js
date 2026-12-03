// Demo widget: volume of the unit n-ball and surface area of the unit sphere, by dimension.
// Shows how to draw a custom interactive plot on a plain <canvas> (no library needed).
//
// Options: { "max": 25 }

export default function mount(el, options, ctx) {
  const max = Math.max(3, Math.min(60, options.max || 25));

  // V_0 = 1, V_1 = 2, V_n = (2*pi/n) * V_{n-2}
  const V = [1, 2];
  for (let n = 2; n <= max; n++) V[n] = (2 * Math.PI / n) * V[n - 2];
  const S = (n) => n * V[n]; // area of the unit sphere S^{n-1} in R^n

  let mode = 'volume';
  let selected = 5;

  el.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.style.height = '280px';
  canvas.style.cursor = 'pointer';
  el.append(canvas);

  const controls = document.createElement('div');
  controls.className = 'widget-controls';
  controls.innerHTML =
    '<label><input type="radio" name="m" value="volume" checked> Volume of the unit ball</label>' +
    '<label><input type="radio" name="m" value="area"> Surface area of the unit sphere</label>' +
    '<label>Dimension <input type="range" min="1" max="' + max + '" value="' + selected + '"></label>';
  el.append(controls);

  const readout = document.createElement('div');
  readout.className = 'widget-readout';
  el.append(readout);

  const slider = controls.querySelector('input[type=range]');
  const num = (x) => (x >= 1e-3 ? x.toPrecision(5) : x.toExponential(3));

  function draw() {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);

    const fg = ctx.cssVar('--fg');
    const muted = ctx.cssVar('--muted');
    const border = ctx.cssVar('--border');
    const accent = ctx.cssVar('--accent');
    const accent2 = ctx.cssVar('--accent2');

    const val = (n) => (mode === 'volume' ? V[n] : S(n));
    const top = Math.max(...Array.from({ length: max }, (_, i) => val(i + 1))) * 1.12;
    const m = { l: 44, r: 10, t: 12, b: 30 };
    const pw = w - m.l - m.r;
    const ph = h - m.t - m.b;
    const slot = pw / max;
    const bw = slot * 0.72;
    const y = (v) => m.t + ph * (1 - v / top);

    g.font = '12px system-ui, sans-serif';
    g.textBaseline = 'middle';
    const step = top > 20 ? 10 : top > 8 ? 2 : 1;
    g.textAlign = 'right';
    for (let v = 0; v <= top; v += step) {
      g.strokeStyle = border;
      g.beginPath(); g.moveTo(m.l, y(v)); g.lineTo(w - m.r, y(v)); g.stroke();
      g.fillStyle = muted;
      g.fillText(String(v), m.l - 6, y(v));
    }

    g.textAlign = 'center';
    g.textBaseline = 'top';
    for (let n = 1; n <= max; n++) {
      const x = m.l + slot * (n - 0.5);
      g.fillStyle = n === selected ? accent2 : accent;
      g.globalAlpha = n === selected ? 1 : 0.75;
      g.fillRect(x - bw / 2, y(val(n)), bw, y(0) - y(val(n)));
      g.globalAlpha = 1;
      if (max <= 30 || n % 5 === 0 || n === selected) {
        g.fillStyle = n === selected ? fg : muted;
        g.fillText(String(n), x, y(0) + 6);
      }
    }
  }

  function readoutUpdate() {
    const n = selected;
    const tex = mode === 'volume'
      ? `V_{${n}}=\\dfrac{\\pi^{${n}/2}}{\\Gamma\\!\\left(\\frac{${n}}{2}+1\\right)}\\approx ${num(V[n])}`
      : `S^{${n - 1}}\\text{ has area }${n}\\,V_{${n}}\\approx ${num(S(n))}`;
    readout.innerHTML = ctx.tex(tex, false);
  }

  function refresh() { draw(); readoutUpdate(); slider.value = selected; }

  controls.addEventListener('change', (e) => {
    if (e.target.name === 'm') mode = e.target.value;
    if (e.target === slider) selected = +slider.value;
    refresh();
  });
  slider.addEventListener('input', () => { selected = +slider.value; refresh(); });
  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const slot = (r.width - 54) / max;
    const n = Math.round((e.clientX - r.left - 44) / slot + 0.5);
    if (n >= 1 && n <= max) { selected = n; refresh(); }
  });

  const ro = new ResizeObserver(draw);
  ro.observe(canvas);
  refresh();

  return { dispose() { ro.disconnect(); } };
}
