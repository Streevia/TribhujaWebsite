// Build-time only: renders the SEO landing page to static HTML so search
// engines get the full content and meta tags without running JavaScript.
// Used by scripts/prerender-tribhuja.mjs; never shipped to the browser.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import TribhujaLanding from './components/TribhujaLanding';

export { meta, PAGE_URL, PAGE_PATH } from './data/tribhujaLanding';

export function render(url) {
  // Footer reads window.innerWidth while rendering; give it a desktop width.
  const hadWindow = 'window' in globalThis;
  if (!hadWindow) globalThis.window = { innerWidth: 1280 };
  try {
    return renderToString(
      <StaticRouter location={url}>
        <TribhujaLanding />
      </StaticRouter>
    );
  } finally {
    if (!hadWindow) delete globalThis.window;
  }
}
