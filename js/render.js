// Markdown + LaTeX rendering pipeline.
//
// Order of operations (this is what keeps math safe from Markdown):
//   1. stash fenced code (and turn ```widget / ```python run fences into placeholders)
//   2. stash inline code
//   3. render math with KaTeX and stash the HTML
//   4. restore code, expand ::: containers, run Markdown
//   5. put the stashed math / widget HTML back

import macros from './macros.js';

const tokM = (i) => '' + i + '';   // inline math
const tokD = (i) => '' + i + '';   // display math
const tokH = (i) => '' + i + '';   // raw html (widgets, cells)
const tokC = (i) => '' + i + '';   // code
const tokE = '';                         // escaped dollar sign

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Render a TeX string to HTML with KaTeX. */
export function renderTex(src, display = false) {
  try {
    return window.katex.renderToString(src, {
      displayMode: display,
      throwOnError: false,
      strict: 'ignore',
      macros: { ...macros },   // copy: KaTeX mutates this object
    });
  } catch (e) {
    return '<span class="math-error">' + escapeHtml(src) + '</span>';
  }
}

/** Titles may contain $math$. Returns safe HTML. */
export function renderTitle(s) {
  return String(s)
    .split(/(\$[^$]+\$)/g)
    .map((part) => (/^\$[^$]+\$$/.test(part) ? renderTex(part.slice(1, -1), false) : escapeHtml(part)))
    .join('');
}

/** Same title without math markup, for document.title. */
export function plainTitle(s) {
  return String(s).replace(/\$([^$]+)\$/g, '$1');
}

const LABELS = {
  definition: 'Definition',
  theorem: 'Theorem',
  lemma: 'Lemma',
  proposition: 'Proposition',
  corollary: 'Corollary',
  example: 'Example',
  exercise: 'Exercise',
  remark: 'Remark',
  note: 'Note',
  proof: 'Proof',
  solution: 'Solution',
};

// ::: theorem Optional Title   ...   :::
function processContainers(text) {
  const out = [];
  const stack = [];
  for (const line of text.split('\n')) {
    const open = line.match(/^:::\s*([a-zA-Z]+)(?:\s+(.*))?$/);
    if (open && LABELS[open[1].toLowerCase()]) {
      const type = open[1].toLowerCase();
      const title = escapeHtml((open[2] || '').trim());
      stack.push(type);
      if (type === 'solution') {
        out.push('', '<details class="box solution"><summary>Solution</summary><div class="box-body">', '');
      } else if (type === 'proof') {
        out.push('', '<div class="box proof"><div class="box-body">', '');
      } else {
        const name = title ? ' <span class="box-name">(' + title + ')</span>' : '';
        out.push('', '<div class="box ' + type + '"><div class="box-title"><span class="box-label">' +
          LABELS[type] + '</span>' + name + '</div><div class="box-body">', '');
      }
    } else if (/^:::\s*$/.test(line) && stack.length) {
      const t = stack.pop();
      out.push('', t === 'solution' ? '</div></details>' : '</div></div>', '');
    } else {
      out.push(line);
    }
  }
  return out.join('\n');
}

const CELL_LANGS = { python: 'python', py: 'python', js: 'js', javascript: 'js' };

/** Markdown (with math, containers, widgets, code cells) -> HTML string. */
export function renderMarkdown(source) {
  const codes = [];
  const maths = [];
  const htmls = [];
  let s = String(source).replace(/\r\n?/g, '\n');

  // 1. Fenced code blocks.
  s = s.replace(/^(`{3,}|~{3,})([^\n]*)\n([\s\S]*?)\n\1[ \t]*$/gm, (m, fence, info, body) => {
    const [lang = '', ...flags] = info.trim().split(/\s+/);
    const l = lang.toLowerCase();

    if (l === 'widget') {
      const name = flags[0] || '';
      const options = body.trim() || '{}';
      htmls.push('<div class="widget" data-widget="' + escapeHtml(name) +
        '" data-options="' + escapeHtml(options) + '"></div>');
      return '\n\n' + tokH(htmls.length - 1) + '\n\n';
    }
    if (CELL_LANGS[l] && flags.includes('run')) {
      htmls.push('<div class="code-cell" data-lang="' + CELL_LANGS[l] +
        '" data-code="' + escapeHtml(body) + '"></div>');
      return '\n\n' + tokH(htmls.length - 1) + '\n\n';
    }
    codes.push(m);
    return tokC(codes.length - 1);
  });

  // 2. Inline code.
  s = s.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (m) => {
    codes.push(m);
    return tokC(codes.length - 1);
  });

  // 3. Comments, escaped dollars, math.
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/\\\$/g, tokE);

  const pushMath = (tex, display) => {
    maths.push(renderTex(tex, display));
    return (display ? tokD : tokM)(maths.length - 1);
  };
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => pushMath(t, true));
  s = s.replace(/\\begin\{(equation|align|gather)(\*?)\}([\s\S]*?)\\end\{\1\2\}/g, (m) => pushMath(m, true));
  s = s.replace(/\\\[([\s\S]+?)\\\]/g, (m, t) => pushMath(t, true));
  s = s.replace(/\\\(([\s\S]+?)\\\)/g, (m, t) => pushMath(t, false));
  s = s.replace(/\$(?!\s)((?:\\.|[^$\\\n])+?)(?<!\s)\$/g, (m, t) => pushMath(t, false));

  // 4. Restore code, expand containers, run Markdown.
  s = s.replace(/(\d+)/g, (m, i) => codes[i]);
  s = processContainers(s);
  let html = window.marked.parse(s, { gfm: true });

  // 5. Restore stashed pieces. Block-level ones lose their <p> wrapper.
  html = html.replace(/<p>\s*(\d+)\s*<\/p>/g, (m, i) => maths[i]);
  html = html.replace(/<p>\s*(\d+)\s*<\/p>/g, (m, i) => htmls[i]);
  html = html.replace(/[](\d+)[]/g, (m, i) => maths[i]);
  html = html.replace(/(\d+)/g, (m, i) => htmls[i]);
  html = html.split(tokE).join('$');
  return html;
}
