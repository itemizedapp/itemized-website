// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://itemizedapp.com';

function discoverDocsPages() {
  const docsDir = path.resolve('public/docs');
  if (!fs.existsSync(docsDir)) return [];

  /** @type {string[]} */
  const urls = [];

  /** @param {string} dir */
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith('.html')) {
        const rel = path.relative(docsDir, full).split(path.sep).join('/');
        if (rel === 'index.html') {
          urls.push(`${SITE_URL}/docs/`);
        } else if (rel.endsWith('/index.html')) {
          urls.push(`${SITE_URL}/docs/${rel.slice(0, -'index.html'.length)}`);
        } else {
          urls.push(`${SITE_URL}/docs/${rel}`);
        }
      }
    }
  }

  walk(docsDir);
  return urls.sort();
}

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      customPages: discoverDocsPages(),
    }),
  ],
});
