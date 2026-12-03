// Widget manager.
//
// In a chapter, write:
//     ```widget ball-volume
//     {"max": 25}
//     ```
// The manager loads js/widgets/ball-volume.js and calls its default export:
//     export default function mount(el, options, ctx) { ...; return { dispose() {} }; }
// `ctx` provides: loadScript, loadCSS, cssVar, theme(), tex(src, display).

import { loadScript, loadCSS, cssVar, getTheme } from './loader.js';
import { renderTex, escapeHtml } from './render.js';
import { mountCell } from './cells.js';

const ctx = { loadScript, loadCSS, cssVar, theme: getTheme, tex: renderTex };
let live = [];

function fail(el, msg) {
  el.innerHTML = '<div class="widget-error">' + escapeHtml(msg) + '</div>';
}

async function start(rec) {
  const { el, name, options } = rec;
  el.innerHTML = '<div class="widget-loading">Loading...</div>';
  try {
    const mod = await import('./widgets/' + name + '.js');
    el.innerHTML = '';
    const inst = await mod.default(el, options, ctx);
    rec.dispose = inst && typeof inst.dispose === 'function' ? inst.dispose : null;
  } catch (e) {
    console.error('Widget "' + name + '" failed:', e);
    fail(el, 'Widget "' + name + '" could not be loaded: ' + (e.message || e));
  }
}

export function hydrate(root) {
  root.querySelectorAll('.widget').forEach((el) => {
    const name = el.dataset.widget || '';
    if (!/^[a-z0-9-]+$/.test(name)) return fail(el, 'Invalid widget name: "' + name + '"');
    let options = {};
    try {
      options = JSON.parse(el.dataset.options || '{}');
    } catch (e) {
      return fail(el, 'Widget "' + name + '" has invalid JSON options.');
    }
    const rec = { el, name, options, dispose: null };
    live.push(rec);
    start(rec);
  });
  root.querySelectorAll('.code-cell').forEach(mountCell);
}

/** Stop animations and free memory before another page is shown. */
export function disposeAll() {
  for (const rec of live) {
    try { rec.dispose && rec.dispose(); } catch (e) { console.error(e); }
  }
  live = [];
}

// Widgets draw with theme colors, so rebuild them when the theme changes.
window.addEventListener('themechange', () => {
  for (const rec of live) {
    try { rec.dispose && rec.dispose(); } catch (e) { console.error(e); }
    rec.dispose = null;
    start(rec);
  }
});
