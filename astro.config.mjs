// @ts-check
import { defineConfig } from 'astro/config';
import search from './scripts/search-integration.mjs';
import checks from './scripts/checks-integration.mjs';

export default defineConfig({
  site: 'https://shankarsurgery.com',
  // Pages are built as about.html (not about/index.html) so Cloudflare Pages serves
  // https://shankarsurgery.com/about with no trailing slash, matching the addresses Google already knows.
  trailingSlash: 'never',
  build: { format: 'file' },
  // The search index is built first so the checks can see its files.
  integrations: [search(), checks()],
});
