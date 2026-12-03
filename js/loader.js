// Small helpers shared by the app, widgets, and code cells.

const scripts = new Map();
const styles = new Map();

/** Load a classic <script> once. Resolves when it has executed. */
export function loadScript(src) {
  if (!scripts.has(src)) {
    scripts.set(src, new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => { scripts.delete(src); reject(new Error('Failed to load ' + src)); };
      document.head.append(s);
    }));
  }
  return scripts.get(src);
}

/** Load a stylesheet once. */
export function loadCSS(href) {
  if (!styles.has(href)) {
    styles.set(href, new Promise((resolve, reject) => {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = href;
      l.onload = () => resolve();
      l.onerror = () => { styles.delete(href); reject(new Error('Failed to load ' + href)); };
      document.head.append(l);
    }));
  }
  return styles.get(href);
}

/** Read a CSS custom property from the page (for theme-aware drawing). */
export function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function getTheme() {
  return document.documentElement.dataset.theme || 'light';
}
