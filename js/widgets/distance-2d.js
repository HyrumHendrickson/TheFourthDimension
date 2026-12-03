// Demo widget: two draggable points in the plane and the distance between them.
// Shows how to use JSXGraph (interactive 2D geometry and graphs).

export default async function mount(el, options, ctx) {
  await ctx.loadCSS('vendor/jsxgraph/jsxgraph.css');
  await ctx.loadScript('vendor/jsxgraph/jsxgraphcore.js');
  const JXG = window.JXG;

  const fg = ctx.cssVar('--fg');
  const muted = ctx.cssVar('--muted');
  const accent = ctx.cssVar('--accent');
  const accent2 = ctx.cssVar('--accent2');
  const border = ctx.cssVar('--border');

  const box = document.createElement('div');
  box.className = 'jxgbox';
  box.id = 'jxg-' + Math.random().toString(36).slice(2);
  box.style.width = '100%';
  box.style.height = '360px';
  el.append(box);

  const readout = document.createElement('div');
  readout.className = 'widget-readout';
  el.append(readout);

  const caption = document.createElement('div');
  caption.className = 'widget-caption';
  caption.textContent = 'Drag either point.';
  el.append(caption);

  const board = JXG.JSXGraph.initBoard(box.id, {
    boundingbox: [-6, 5, 6, -5],
    keepAspectRatio: true,
    axis: false,
    grid: false,
    showCopyright: false,
    showNavigation: false,
    pan: { enabled: false },
    zoom: { enabled: false },
  });

  board.create('grid', [], { strokeColor: border, strokeOpacity: 0.7 });
  board.create('axis', [[0, 0], [1, 0]], { strokeColor: muted, ticks: { strokeColor: muted } });
  board.create('axis', [[0, 0], [0, 1]], { strokeColor: muted, ticks: { strokeColor: muted } });

  const ptOpts = (color) => ({
    size: 5, fillColor: color, strokeColor: color, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5,
    label: { color: fg },
  });
  const A = board.create('point', [-3, -2], { name: 'A', ...ptOpts(accent) });
  const B = board.create('point', [2.5, 3], { name: 'B', ...ptOpts(accent2) });
  const C = board.create('point', [() => B.X(), () => A.Y()], { visible: false, name: '' });

  board.create('segment', [A, C], { strokeColor: muted, dash: 2, strokeWidth: 2, fixed: true });
  board.create('segment', [C, B], { strokeColor: muted, dash: 2, strokeWidth: 2, fixed: true });
  board.create('segment', [A, B], { strokeColor: fg, strokeWidth: 3, fixed: true });

  const f = (x) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(2);

  function update() {
    const dx = B.X() - A.X();
    const dy = B.Y() - A.Y();
    const d = Math.hypot(dx, dy);
    readout.innerHTML = ctx.tex(
      `d=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}=\\sqrt{(${f(dx)})^2+(${f(dy)})^2}=${d.toFixed(3)}`,
      false
    );
  }
  board.on('update', update);
  update();

  return {
    dispose() {
      try { JXG.JSXGraph.freeBoard(board); } catch (e) { /* already gone */ }
    },
  };
}
