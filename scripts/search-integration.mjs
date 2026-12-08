// Builds the site's search index (Pagefind, free, no server) after the pages are built.
// Only text inside elements marked data-pagefind-body is searchable (page text, not menus or footers).
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export default function search() {
  return {
    name: 'site-search',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        logger.info('building the search index');
        execFileSync(path.join(root, 'node_modules/.bin/pagefind'), ['--site', out], { stdio: 'inherit' });
      },
    },
  };
}
