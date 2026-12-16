// Post-build step: write a static HTML file for /blog and every blog post,
// each with its own <title>, description, canonical and social tags.
//
// Why: this is a single-page app, so without this step Vercel answers every
// URL with dist/index.html, whose canonical is the homepage. Crawlers that
// read the raw HTML (and Google's first pass) then see each blog post as a
// copy of the homepage. Vercel serves real files before applying the
// catch-all rewrite in vercel.json, so /blog/<slug> now gets
// dist/blog/<slug>/index.html while every other route still gets the SPA shell.
//
// Run after `vite build` (see the "build" script in package.json).

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { posts, blogIndexMeta, SITE_URL } from '../src/data/blogPosts.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const escapeAttr = (v) =>
  String(v)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const abs = (p) => (p.startsWith('http') ? p : `${SITE_URL}${p}`);

// Replace the value attribute of exactly one tag, or fail the build loudly
// so a changed index.html can't silently ship homepage tags again.
function setAttr(html, tagPattern, attr, value, label) {
  const re = new RegExp(`(<${tagPattern}[^>]*?\\s${attr}=")[^"]*(")`, 'i');
  if (!re.test(html)) throw new Error(`prerender-blog: ${label} tag not found in index.html`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

function render(template, { title, description, path, image, type }) {
  const url = abs(path);
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(title)}</title>`);
  html = setAttr(html, 'link[^>]*rel="canonical"', 'href', url, 'canonical');
  html = setAttr(html, 'meta[^>]*name="description"', 'content', description, 'description');
  html = setAttr(html, 'meta[^>]*property="og:type"', 'content', type, 'og:type');
  html = setAttr(html, 'meta[^>]*property="og:title"', 'content', title, 'og:title');
  html = setAttr(html, 'meta[^>]*property="og:description"', 'content', description, 'og:description');
  html = setAttr(html, 'meta[^>]*property="og:url"', 'content', url, 'og:url');
  html = setAttr(html, 'meta[^>]*name="twitter:title"', 'content', title, 'twitter:title');
  html = setAttr(html, 'meta[^>]*name="twitter:description"', 'content', description, 'twitter:description');
  if (image) {
    html = setAttr(html, 'meta[^>]*property="og:image"', 'content', abs(image), 'og:image');
    html = setAttr(html, 'meta[^>]*name="twitter:image"', 'content', abs(image), 'twitter:image');
  }
  return html;
}

async function write(path, html) {
  const file = join(dist, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerender-blog: ${path} -> ${file.replace(root + '/', '')}`);
}

const template = await readFile(join(dist, 'index.html'), 'utf8');

await write('/blog', render(template, { ...blogIndexMeta, path: '/blog', type: 'website' }));

for (const [slug, post] of Object.entries(posts)) {
  await write(
    `/blog/${slug}`,
    render(template, {
      title: post.metaTitle,
      description: post.metaDescription,
      path: `/blog/${slug}`,
      image: post.image,
      type: 'article',
    }),
  );
}
