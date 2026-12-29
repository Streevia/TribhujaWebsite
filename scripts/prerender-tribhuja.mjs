// Runs after `vite build`. Writes dist/<PAGE_PATH>/index.html: the built
// index.html with the SEO landing page's own title, description, canonical and
// social tags, and the page content rendered into #root. Vercel serves this
// real file before the catch-all rewrite in vercel.json, so crawlers see a
// complete, self-canonical page. The React app then takes over as usual.
import { build } from 'vite';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrOut = path.join(root, 'node_modules', '.tribhuja-ssr');

await build({
  root,
  logLevel: 'warn',
  build: {
    ssr: 'src/entry-tribhuja-server.jsx',
    outDir: ssrOut,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { format: 'es', entryFileNames: 'entry.mjs' } },
  },
});

const { render, meta, PAGE_URL, PAGE_PATH } = await import(pathToFileURL(path.join(ssrOut, 'entry.mjs')).href);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

let html = await readFile(path.join(dist, 'index.html'), 'utf8');

const replaceOnce = (pattern, replacement, label) => {
  const matches = html.match(new RegExp(pattern.source, 'g')) || [];
  if (matches.length !== 1) {
    throw new Error(`prerender-tribhuja: expected exactly one ${label} in index.html, found ${matches.length}`);
  }
  html = html.replace(pattern, replacement);
};

// Each swapped tag keeps the site-wide value in data-site-default, so that
// usePageMeta can put it back when the visitor navigates on to another page.
const attrTag = (selectorRe, attr, value, label) =>
  replaceOnce(
    new RegExp(`(<(?:meta|link)\\s[^>]*${selectorRe}[^>]*\\s${attr}=")([^"]*)(")`),
    (_m, start, original, end) => `${start}${esc(value)}${end} data-site-default="${original}"`,
    label,
  );

replaceOnce(
  /<title>([^<]*)<\/title>/,
  (_m, original) => `<title data-site-default="${original.replace(/"/g, '&quot;')}">${esc(meta.title)}</title>`,
  '<title>',
);
attrTag('name="description"', 'content', meta.description, 'meta description');
attrTag('name="keywords"', 'content', meta.keywords, 'meta keywords');
attrTag('name="robots"', 'content', 'index, follow', 'meta robots');
attrTag('rel="canonical"', 'href', PAGE_URL, 'canonical');
attrTag('property="og:title"', 'content', meta.title, 'og:title');
attrTag('property="og:description"', 'content', meta.description, 'og:description');
attrTag('property="og:url"', 'content', PAGE_URL, 'og:url');
attrTag('property="og:image"', 'content', meta.image, 'og:image');
attrTag('property="og:image:alt"', 'content', meta.imageAlt, 'og:image:alt');
attrTag('name="twitter:title"', 'content', meta.title, 'twitter:title');
attrTag('name="twitter:description"', 'content', meta.description, 'twitter:description');
attrTag('name="twitter:image"', 'content', meta.image, 'twitter:image');
attrTag('name="twitter:image:alt"', 'content', meta.imageAlt, 'twitter:image:alt');

const body = render(PAGE_PATH);
replaceOnce(/<div id="root"><\/div>/, `<div id="root">${body}</div>`, '#root');

const outRel = PAGE_PATH.replace(/^\/+|\/+$/g, '');
const outDir = path.join(dist, outRel);
await mkdir(outDir, { recursive: true });
await writeFile(path.join(outDir, 'index.html'), html);
await rm(ssrOut, { recursive: true, force: true });

console.log(`prerender-tribhuja: wrote dist/${outRel}/index.html (${(html.length / 1024).toFixed(1)} kB)`);
