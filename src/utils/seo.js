// Per-page SEO tags for client-side navigation.
//
// index.html ships the homepage's title, description, canonical and social
// tags. Pages with their own URL (the blog) call setPageMeta() to swap them,
// and call the returned function on unmount to put the previous values back,
// so navigating from a post to the homepage doesn't leave the post's
// canonical behind.
//
// The same values are written into the static HTML at build time by
// scripts/prerender-blog.mjs, so crawlers that don't run JavaScript see them too.

import { SITE_URL } from '../data/blogPosts';

export const absoluteUrl = (path) =>
  path.startsWith('http') ? path : `${SITE_URL}${path}`;

const TAGS = [
  // [selector, attribute that holds the value, create-attrs, key]
  ['meta[name="robots"]', 'content', { name: 'robots' }, 'robots'],
  ['meta[name="description"]', 'content', { name: 'description' }, 'description'],
  ['link[rel="canonical"]', 'href', { rel: 'canonical' }, 'url'],
  ['meta[property="og:type"]', 'content', { property: 'og:type' }, 'type'],
  ['meta[property="og:title"]', 'content', { property: 'og:title' }, 'title'],
  ['meta[property="og:description"]', 'content', { property: 'og:description' }, 'description'],
  ['meta[property="og:url"]', 'content', { property: 'og:url' }, 'url'],
  ['meta[property="og:image"]', 'content', { property: 'og:image' }, 'image'],
  ['meta[name="twitter:title"]', 'content', { name: 'twitter:title' }, 'title'],
  ['meta[name="twitter:description"]', 'content', { name: 'twitter:description' }, 'description'],
  ['meta[name="twitter:image"]', 'content', { name: 'twitter:image' }, 'image'],
];

export function setPageMeta({ title, description, path, image, type = 'website', robots }) {
  const values = {
    title,
    description,
    url: absoluteUrl(path),
    image: image ? absoluteUrl(image) : undefined,
    type,
    robots,
  };

  const previous = [];
  const prevTitle = document.title;
  if (title) document.title = title;

  for (const [selector, attr, createAttrs, key] of TAGS) {
    const value = values[key];
    if (!value) continue;
    let el = document.head.querySelector(selector);
    const created = !el;
    if (created) {
      el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
      Object.entries(createAttrs).forEach(([k, v]) => el.setAttribute(k, v));
      document.head.appendChild(el);
    }
    previous.push({ el, attr, created, old: el.getAttribute(attr) });
    el.setAttribute(attr, value);
  }

  return () => {
    document.title = prevTitle;
    for (const { el, attr, created, old } of previous) {
      if (created) el.remove();
      else el.setAttribute(attr, old);
    }
  };
}
