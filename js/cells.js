// Runnable code cells: Python (in the browser, via Pyodide) and JavaScript.
//
// In a chapter, write:
//     ```python run
//     print(2 + 2)
//     ```
// or  ```js run

import { loadScript } from './loader.js';

// Pyodide is large, so it comes from a CDN and loads only when a reader first presses Run.
const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

let pyodidePromise = null;
function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadScript(PYODIDE_BASE + 'pyodide.js');
      return await window.loadPyodide({ indexURL: PYODIDE_BASE });
    })().catch((e) => { pyodidePromise = null; throw e; });
  }
  return pyodidePromise;
}

// Cells run one at a time so their captured output never mixes.
let queue = Promise.resolve();
const enqueue = (fn) => (queue = queue.then(fn, fn));

async function runPython(code, setStatus) {
  setStatus('Loading Python (first run only, a few seconds)...');
  const py = await getPyodide();
  setStatus('Running...');
  await py.loadPackagesFromImports(code);
  let out = '';
  py.setStdout({ batched: (t) => { out += t + '\n'; } });
  py.setStderr({ batched: (t) => { out += t + '\n'; } });
  try {
    const result = await py.runPythonAsync(code);
    if (result !== undefined && result !== null) {
      out += String(result) + '\n';
      if (typeof result.destroy === 'function') result.destroy();
    }
  } catch (e) {
    out += String(e.message || e) + '\n';
  }
  return out;
}

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

function fmt(v) {
  if (typeof v === 'string') return v;
  try { return typeof v === 'object' ? JSON.stringify(v) : String(v); } catch (e) { return String(v); }
}

async function runJs(code) {
  const lines = [];
  const log = (...a) => lines.push(a.map(fmt).join(' '));
  const fakeConsole = { log, info: log, warn: log, error: log };
  try {
    const fn = new AsyncFunction('console', 'print', code);
    const ret = await fn(fakeConsole, log);
    if (ret !== undefined) lines.push(fmt(ret));
  } catch (e) {
    lines.push(String(e.message || e));
  }
  return lines.join('\n') + '\n';
}

export function mountCell(el) {
  const lang = el.dataset.lang === 'python' ? 'python' : 'js';
  const original = el.dataset.code || '';
  el.removeAttribute('data-code');
  el.innerHTML =
    '<div class="cell-head"><span class="cell-lang"></span>' +
    '<span class="cell-actions"><button class="cell-btn run">Run</button>' +
    '<button class="cell-btn reset">Reset</button></span></div>' +
    '<textarea class="cell-editor" spellcheck="false" autocomplete="off" autocapitalize="off"></textarea>' +
    '<div class="cell-status" hidden></div>' +
    '<pre class="cell-output" hidden></pre>';

  const editor = el.querySelector('.cell-editor');
  const status = el.querySelector('.cell-status');
  const output = el.querySelector('.cell-output');
  const runBtn = el.querySelector('.run');
  el.querySelector('.cell-lang').textContent = lang === 'python' ? 'Python' : 'JavaScript';
  editor.value = original;

  const fit = () => {
    editor.style.height = 'auto';
    editor.style.height = editor.scrollHeight + 2 + 'px';
  };
  fit();
  editor.addEventListener('input', fit);

  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart: a, selectionEnd: b } = editor;
      editor.value = editor.value.slice(0, a) + '    ' + editor.value.slice(b);
      editor.selectionStart = editor.selectionEnd = a + 4;
      fit();
    } else if (e.key === 'Enter' && (e.shiftKey || e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      run();
    }
  });

  const setStatus = (msg) => {
    status.hidden = !msg;
    status.textContent = msg || '';
  };

  function run() {
    runBtn.disabled = true;
    output.hidden = true;
    return enqueue(async () => {
      try {
        const code = editor.value;
        const text = lang === 'python' ? await runPython(code, setStatus) : await runJs(code);
        output.textContent = text.replace(/\n+$/, '') || '(no output)';
        output.classList.remove('error');
      } catch (e) {
        output.textContent = 'Could not run this cell: ' + (e.message || e);
        output.classList.add('error');
      } finally {
        setStatus('');
        output.hidden = false;
        runBtn.disabled = false;
      }
    });
  }

  runBtn.addEventListener('click', run);
  el.querySelector('.reset').addEventListener('click', () => {
    editor.value = original;
    output.hidden = true;
    fit();
  });
}
