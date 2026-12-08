// @ts-check
import { defineConfig } from 'astro/config';


export default defineConfig({
  site: 'https://shankarsurgery.com',
  // Pages are built as about.html (not about/index.html) so Cloudflare Pages serves
  // https://shankarsurgery.com/about with no trailing slash, matching the canonical addresses.
  trailingSlash: 'never',
  build: { format: 'file' },
  
});
