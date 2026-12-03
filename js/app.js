// App shell: table of contents, hash routing, page rendering, theme.

import { renderMarkdown, renderTitle, plainTitle } from './render.js';
import { hydrate, disposeAll } from './widgets.js';

const content = document.getElementById('content');
const sidebar = document.getElementById('sidebar');

let toc = null;
let pages = [];                 // reading order: chapter, its sections, next chapter, ...
const pageByPath = new Map();
let renderCount = 0;

// ---------------------------------------------------------------- helpers

async function loadMarkdown(file) {
  try {
    const r = await fetch(file, { cache: 'no-cache' });
    return r.ok ? await r.text() : '';
  } catch (e) {
    return '';
  }
}

const isBlank = (text) => !text.replace(/<!--[\s\S]*?-->/g, '').trim();

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// ---------------------------------------------------------------- structure

function matterPage(m) {
  return { kind: 'matter', path: '/' + m.id, title: m.title, file: 'content/' + m.file };
}

function buildPages() {
  for (const m of toc.frontmatter || []) pages.push(matterPage(m));
  for (const part of toc.parts) {
    for (const ch of part.chapters) {
      const chapterPage = {
        kind: 'chapter',
        path: '/' + ch.dir,
        title: 'Chapter ' + ch.number + ': ' + ch.title,
        file: 'content/' + ch.dir + '/index.md',
        part, ch,
      };
      pages.push(chapterPage);
      for (const sec of ch.sections || []) {
        pages.push({
          kind: 'section',
          path: '/' + ch.dir + '/' + sec.id,
          title: sec.id + ' ' + sec.title,
          file: 'content/' + ch.dir + '/' + sec.file,
          part, ch, sec,
        });
      }
    }
  }
  for (const m of toc.backmatter || []) pages.push(matterPage(m));
  for (const p of pages) pageByPath.set(p.path, p);
  for (const x of toc.extras || []) {
    pageByPath.set('/' + x.id, { kind: 'extra', path: '/' + x.id, title: x.title, file: x.file });
  }
}

function matterLinks(list) {
  return (list || []).map((m) =>
    '<a class="toc-matter" href="#/' + m.id + '" data-path="/' + m.id + '">' + renderTitle(m.title) + '</a>').join('');
}

function buildSidebar() {
  let h = '<a class="toc-home" href="#/" data-path="/">Contents</a>' + matterLinks(toc.frontmatter);
  for (const part of toc.parts) {
    h += '<details class="toc-part" open><summary>Part ' + part.number + ': ' + renderTitle(part.title) + '</summary>';
    for (const ch of part.chapters) {
      const hasSections = (ch.sections || []).length > 0;
      h += '<div class="toc-chapter" data-chapter="' + ch.dir + '"><div class="toc-row">';
      h += hasSections
        ? '<button class="toc-toggle" aria-label="Show sections of chapter ' + ch.number + '"></button>'
        : '<span class="toc-spacer"></span>';
      h += '<a href="#/' + ch.dir + '" data-path="/' + ch.dir + '">' + ch.number + '. ' + renderTitle(ch.title) + '</a></div>';
      if (hasSections) {
        h += '<ul class="toc-sections">';
        for (const sec of ch.sections) {
          h += '<li><a href="#/' + ch.dir + '/' + sec.id + '" data-path="/' + ch.dir + '/' + sec.id + '">' +
            sec.id + ' ' + renderTitle(sec.title) + '</a></li>';
        }
        h += '</ul>';
      }
      h += '</div>';
    }
    h += '</details>';
  }
  h += '<div class="toc-backmatter">' + matterLinks(toc.backmatter) + '</div>';
  if ((toc.extras || []).length) {
    h += '<div class="toc-extras">';
    for (const x of toc.extras) h += '<a href="#/' + x.id + '" data-path="/' + x.id + '">' + renderTitle(x.title) + '</a>';
    h += '</div>';
  }
  sidebar.innerHTML = h;

  sidebar.addEventListener('click', (e) => {
    const toggle = e.target.closest('.toc-toggle');
    if (toggle) toggle.closest('.toc-chapter').classList.toggle('open');
    if (e.target.closest('a')) document.body.classList.remove('menu-open');
  });
}

function highlightSidebar(path) {
  sidebar.querySelectorAll('a.current').forEach((a) => a.classList.remove('current'));
  const a = sidebar.querySelector('a[data-path="' + path + '"]');
  if (!a) return;
  a.classList.add('current');
  const chapter = a.closest('.toc-chapter');
  if (chapter) chapter.classList.add('open');
  const part = a.closest('details');
  if (part) part.open = true;
  a.scrollIntoView({ block: 'nearest' });
}

// ---------------------------------------------------------------- page rendering

function pagerHtml(page) {
  const i = pages.indexOf(page);
  if (i < 0) return '';
  const prev = pages[i - 1];
  const next = pages[i + 1];
  const link = (p, cls, arrow) =>
    p ? '<a class="' + cls + '" href="#' + p.path + '"><span class="pager-dir">' + arrow + '</span><span>' +
        renderTitle(p.title) + '</span></a>' : '<span></span>';
  return '<nav class="pager">' + link(prev, 'prev', 'Previous') + link(next, 'next', 'Next') + '</nav>';
}

function stubHtml(kind) {
  return '<p class="stub">This ' + kind + ' has not been written yet.</p>';
}

function postProcess(root, file) {
  // Heading ids
  root.querySelectorAll('h2, h3, h4').forEach((h) => { if (!h.id) h.id = slugify(h.textContent); });
  // External links open in a new tab
  root.querySelectorAll('a[href^="http"]').forEach((a) => { a.target = '_blank'; a.rel = 'noopener'; });
  // Images and videos are written relative to their markdown file
  const base = new URL(file, document.baseURI);
  root.querySelectorAll('img[src], video[src]').forEach((el) => {
    const src = el.getAttribute('src');
    if (!/^(https?:|data:|\/)/.test(src)) el.setAttribute('src', new URL(src, base).href);
  });
}

async function renderPage(page, token) {
  let html;
  if (page.kind === 'home') {
    const intro = await loadMarkdown('content/home.md');
    html = '<article class="page home"><header class="page-head"><h1>' + renderTitle(toc.title) + '</h1>' +
      (toc.subtitle ? '<p class="subtitle">' + renderTitle(toc.subtitle) + '</p>' : '') + '</header>';
    if (!isBlank(intro)) html += '<div class="prose">' + renderMarkdown(intro) + '</div>';
    const matterList = (list) => (list && list.length)
      ? '<ul class="home-matter">' + list.map((m) => '<li><a href="#/' + m.id + '">' + renderTitle(m.title) + '</a></li>').join('') + '</ul>'
      : '';
    html += matterList(toc.frontmatter);
    for (const part of toc.parts) {
      html += '<section class="home-part"><h2>Part ' + part.number + ': ' + renderTitle(part.title) + '</h2><ol class="home-chapters" start="' +
        part.chapters[0].number + '">';
      for (const ch of part.chapters) {
        html += '<li><a href="#/' + ch.dir + '">' + renderTitle(ch.title) + '</a></li>';
      }
      html += '</ol></section>';
    }
    html += matterList(toc.backmatter);
    html += '</article>';
    document.title = plainTitle(toc.title);
  } else {
    const md = await loadMarkdown(page.file);
    if (token !== renderCount) return null;           // user already navigated away
    let head;
    if (page.kind === 'section') {
      head = '<div class="eyebrow">Chapter ' + page.ch.number + ': ' + renderTitle(page.ch.title) + '</div><h1>' + renderTitle(page.title) + '</h1>';
    } else if (page.kind === 'chapter') {
      head = '<div class="eyebrow">Part ' + page.part.number + ': ' + renderTitle(page.part.title) + '</div><h1>' + renderTitle(page.title) + '</h1>';
    } else {
      head = '<h1>' + renderTitle(page.title) + '</h1>';
    }
    html = '<article class="page"><header class="page-head">' + head + '</header>';
    html += '<div class="prose">' + (isBlank(md) ? stubHtml(page.kind === 'section' ? 'section' : page.kind === 'chapter' ? 'chapter' : 'page') : renderMarkdown(md)) + '</div>';
    if (page.kind === 'chapter' && page.ch.sections && page.ch.sections.length) {
      html += '<h2 class="sections-heading">Sections</h2><ul class="section-list">';
      for (const sec of page.ch.sections) {
        html += '<li><a href="#/' + page.ch.dir + '/' + sec.id + '"><span class="sec-id">' + sec.id + '</span> ' + renderTitle(sec.title) + '</a></li>';
      }
      html += '</ul>';
    }
    html += pagerHtml(page) + '</article>';
    document.title = plainTitle(page.title) + ' | ' + plainTitle(toc.title);
  }
  return html;
}

async function route() {
  const path = decodeURI(location.hash.replace(/^#/, '')) || '/';
  const token = ++renderCount;
  disposeAll();

  const page = path === '/' ? { kind: 'home', path: '/' } : pageByPath.get(path);
  if (!page) {
    content.innerHTML = '<article class="page"><h1>Page not found</h1><p><a href="#/">Back to the contents</a></p></article>';
    return;
  }

  const html = await renderPage(page, token);
  if (html === null || token !== renderCount) return;
  content.innerHTML = html;

  // Section numbering for theorem/example counters (see CSS).
  const sec = page.kind === 'section' ? page.sec.id : page.kind === 'chapter' ? page.ch.number : '';
  content.style.setProperty('--secdot', sec ? '"' + sec + '."' : '""');

  postProcess(content, page.file || 'index.html');
  hydrate(content);
  highlightSidebar(page.path);
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- theme and menu

function setupChrome() {
  document.getElementById('theme-btn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    window.dispatchEvent(new Event('themechange'));
  });
  document.getElementById('menu-btn').addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
  });
}

// ---------------------------------------------------------------- start

async function init() {
  try {
    const r = await fetch('content/toc.json', { cache: 'no-cache' });
    toc = await r.json();
  } catch (e) {
    content.innerHTML = '<p class="stub">Could not load content/toc.json. If you opened index.html directly from disk, ' +
      'serve the folder instead, for example: <code>python3 -m http.server 8000</code></p>';
    return;
  }
  document.querySelector('.book-title').innerHTML = renderTitle(toc.title);
  buildPages();
  buildSidebar();
  setupChrome();
  window.addEventListener('hashchange', route);
  route();
}

init();
