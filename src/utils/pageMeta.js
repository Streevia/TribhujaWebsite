import { useEffect } from 'react';

// Sets a page's title, description, canonical, robots and social tags while
// it is mounted, and puts the previous values back when it unmounts, so that
// client-side navigation to and from the page never leaves stale tags behind.
// The raw HTML for direct visits gets the same values at build time
// (see scripts/prerender-tribhuja.mjs).

const TAGS = [
  ['meta[name="description"]', 'content', (m) => m.description],
  ['meta[name="keywords"]', 'content', (m) => m.keywords],
  ['meta[name="robots"]', 'content', (m) => m.robots],
  ['link[rel="canonical"]', 'href', (m) => m.url],
  ['meta[property="og:type"]', 'content', (m) => m.ogType],
  ['meta[property="og:title"]', 'content', (m) => m.title],
  ['meta[property="og:description"]', 'content', (m) => m.description],
  ['meta[property="og:url"]', 'content', (m) => m.url],
  ['meta[property="og:image"]', 'content', (m) => m.image],
  ['meta[property="og:image:alt"]', 'content', (m) => m.imageAlt],
  ['meta[name="twitter:title"]', 'content', (m) => m.title],
  ['meta[name="twitter:description"]', 'content', (m) => m.description],
  ['meta[name="twitter:image"]', 'content', (m) => m.image],
  ['meta[name="twitter:image:alt"]', 'content', (m) => m.imageAlt],
];

export function usePageMeta(meta) {
  useEffect(() => {
    // On a direct visit to a prerendered page the head already holds this
    // page's values; the site-wide ones are kept in data-site-default.
    const titleEl = document.head.querySelector('title');
    const previousTitle = titleEl?.dataset.siteDefault ?? document.title;
    const restore = [];

    if (meta.title) document.title = meta.title;

    TAGS.forEach(([selector, attr, pick]) => {
      const value = pick(meta);
      if (!value) return;
      const el = document.head.querySelector(selector);
      if (!el) return;
      restore.push([el, attr, el.dataset.siteDefault ?? el.getAttribute(attr)]);
      el.setAttribute(attr, value);
    });

    return () => {
      document.title = previousTitle;
      restore.forEach(([el, attr, value]) => {
        if (value === null) el.removeAttribute(attr);
        else el.setAttribute(attr, value);
      });
    };
  }, [meta]);
}
