// Compares the built site (dist/) with the Webflow preview, page by page.
// Run after `npm run build` with:  npm run check
// Checks: <title>, meta description, social tags, canonical, H1/H2 headings in order, JSON-LD,
// the Google Analytics tag, the "© 2026" footer, the Plato Medical appointment links,
// and that every local image the page or stylesheet uses exists.
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SOURCE = 'https://shankarsurgery.webflow.io';
const PLATO = 'https://clinic.platomedical.com/book/ZHJzaGFua2Fy/9d7e83a91fdb4c74b30a37c8b427d161';
const PAGES = ['/', '/services', '/about', '/contact', '/patient-education', '/posts/srirams-first-blog'];

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x2F;/g, '/');
const text = (html) => decode(html.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const attr = (tag, name) => decode((tag.match(new RegExp(`${name}="([^"]*)"`)) || [])[1] ?? '');

function facts(html) {
  const head = html.split('<body')[0];
  const metas = {};
  for (const [tag] of head.matchAll(/<meta [^>]*>/g)) {
    const key = attr(tag, 'name') || attr(tag, 'property');
    if (/^(description|og:|twitter:)/.test(key)) metas[key] = attr(tag, 'content');
  }
  return {
    title: text((head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] ?? ''),
    metas,
    canonical: attr((head.match(/<link [^>]*rel="canonical"[^>]*>/) || [''])[0], 'href'),
    headings: [...html.matchAll(/<(h[12])\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => `${m[1]}: ${text(m[2])}`),
    jsonld: [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])),
    // Inline <style>/<script> blocks in the head (page custom code), ignoring Astro's own and the known Google ones.
    customCode: [...head.matchAll(/<(style|script)>([\s\S]*?)<\/\1>/g)].map((m) => m[2].trim())
      .filter((t) => !/data-astro-cid|astro-|gtag\(|google_tags_first_party|w-mod-/.test(t)),
    ga: /googletagmanager\.com\/gtag\/js\?id=G-LYXCDC2595/.test(head) && /gtag\('config', 'G-LYXCDC2595'\)/.test(head),
    footer2026: /© 2026 Shankar Surgery/.test(html),
    platoLinks: [...html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
      .filter((m) => /Appointment/i.test(text(m[2]))).map((m) => m[1] === PLATO),
    localImages: [...new Set([...html.matchAll(/\/images\/[^"'\s,)]+/g)].map((m) => m[0]))],
  };
}

let problems = 0;
const fail = (page, msg) => { problems++; console.log(`  FAIL ${page}: ${msg}`); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

for (const page of PAGES) {
  const file = page === '/' ? 'index.html' : `${page.slice(1)}.html`;
  const built = facts(await readFile(path.join(DIST, file), 'utf8'));
  const live = facts(await (await fetch(SOURCE + page)).text());
  console.log(`${page}`);
  if (built.title !== live.title) fail(page, `title "${built.title}" vs preview "${live.title}"`);
  if (!same(built.metas, live.metas)) fail(page, `meta tags differ\n    built:   ${JSON.stringify(built.metas)}\n    preview: ${JSON.stringify(live.metas)}`);
  const expectedCanonical = 'https://shankarsurgery.com' + (page === '/' ? '' : page);
  if (built.canonical !== expectedCanonical) fail(page, `canonical ${built.canonical}, expected ${expectedCanonical}`);
  if (live.canonical !== expectedCanonical) fail(page, `PREVIEW canonical is ${live.canonical}`);
  if (!same(built.headings, live.headings)) fail(page, `headings differ\n    built:   ${built.headings.join(' | ')}\n    preview: ${live.headings.join(' | ')}`);
  if (built.headings.filter((h) => h.startsWith('h1')).length !== 1) fail(page, 'not exactly one H1');
  if (!same(built.jsonld, live.jsonld)) fail(page, 'JSON-LD differs from preview');
  if (!same(built.customCode, live.customCode)) fail(page, `page custom code differs (${built.customCode.length} blocks built, ${live.customCode.length} on preview)`);
  if (!built.ga) fail(page, 'Google Analytics tag G-LYXCDC2595 missing');
  if (!built.footer2026) fail(page, 'footer "© 2026" missing');
  if (built.platoLinks.length !== live.platoLinks.length || built.platoLinks.includes(false)) fail(page, `appointment links: ${built.platoLinks.length} built vs ${live.platoLinks.length} on preview, all to Plato: ${!built.platoLinks.includes(false)}`);
  for (const img of built.localImages) {
    try { await access(path.join(DIST, decodeURIComponent(img))); } catch { fail(page, `missing image ${img}`); }
  }
  console.log(`  title, meta, canonical, ${built.headings.length} headings, ${built.jsonld.length} JSON-LD, ${built.customCode.length} custom code blocks, GA, footer, ${built.platoLinks.length} appointment links checked`);
}

const css = await readFile(path.join(DIST, 'css/webflow.css'), 'utf8');
for (const [, img] of css.matchAll(/url\("(\/images\/[^"]+)"\)/g)) {
  try { await access(path.join(DIST, img)); } catch { fail('stylesheet', `missing image ${img}`); }
}
if (/website-files\.com\/[^"]*\.(png|jpe?g|svg)/i.test(css)) fail('stylesheet', 'still loads images from Webflow');

for (const f of ['robots.txt', 'sitemap.xml', '_redirects']) {
  try { await access(path.join(DIST, f)); } catch { fail('site', `${f} missing`); }
}
const sitemap = await readFile(path.join(DIST, 'sitemap.xml'), 'utf8');
if (sitemap.includes('/search')) fail('sitemap', 'lists /search');
if (!/^\/blog \/patient-education 301$/m.test(await readFile(path.join(DIST, '_redirects'), 'utf8'))) fail('_redirects', '/blog 301 missing');

console.log(problems ? `\n${problems} problem(s) found` : '\nAll checks passed');
process.exit(problems ? 1 : 0);
