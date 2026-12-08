// Copies the Shankar Surgery pages from the Webflow PREVIEW site into this project.
//
// Run with:  npm run import
//
// What it does, for each page:
//   - keeps the <title>, meta description, social (og/twitter) tags, canonical and JSON-LD exactly as published
//   - keeps the page body (text, layout classes) exactly as published, minus Webflow's own scripts
//   - downloads every image from Webflow's CDN into public/images/ and points the page at the local copy
//   - downloads the site stylesheet into public/css/webflow.css, also pointing at local images
//
// Deliberate changes (kept small, listed here so they are easy to find):
//   - the contact form is swapped for a marker; src/pages/contact.astro puts call and email buttons
//     there instead (Akshar's decision, 8 Dec 2026: no form, as messages may contain health data)
//   - the Services video uses Vimeo's own player address instead of Webflow's embed.ly wrapper
//   - Webflow's JavaScript (webflow.js, jQuery) is not copied; src/scripts/site.js replaces the
//     mobile menu and the Services tabs
//
// The JSON-LD is kept exactly as published, including logo addresses on Webflow's CDN.
// Those must be changed to our own address before the Webflow plan is cancelled (see STATUS.md).

import { mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = 'https://shankarsurgery.webflow.io';
const CDN = /https:\/\/cdn\.prod\.website-files\.com\/68b176b40aa9b644f03e01f9\/[0-9a-f]{20,}_[^"'\s]+/g;

const PAGES = [
  { slug: 'index', path: '/' },
  { slug: 'services', path: '/services' },
  { slug: 'about', path: '/about' },
  { slug: 'contact', path: '/contact' },
  { slug: 'patient-education', path: '/patient-education' },
  { slug: 'posts/srirams-first-blog', path: '/posts/srirams-first-blog' },
  { slug: '404', path: '/404' }, // Webflow's "Page Not Found" page; Cloudflare Pages shows 404.html for unknown addresses
];

async function get(url, asText = true) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (site import)' } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return asText ? res.text() : Buffer.from(await res.arrayBuffer());
}

// Webflow file names look like ".../68b176b40aa9b644f03e0232_ZM9mY2Qf-removebg-preview-p-500.png".
// Local name keeps the last 4 characters of Webflow's id (two files share the name "Group 84.png").
function localName(url) {
  const file = url.split('/').pop();
  const [id, ...rest] = file.split('_');
  let name = decodeURIComponent(decodeURIComponent(rest.join('_')));
  const ext = path.extname(name).toLowerCase();
  name = name.slice(0, -ext.length || undefined)
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${id.slice(-4)}-${name}${ext === '.jpeg' ? '.jpg' : ext}`;
}

const assets = new Map(); // cdn url -> local path
function rewrite(text) {
  return text.replace(CDN, (url) => {
    const local = `/images/${localName(url)}`;
    assets.set(url, local);
    return local;
  });
}

function pick(re, html, fallback = '') {
  const m = html.match(re);
  return m ? m[1] : fallback;
}

function extract(html, page) {
  const head = html.split('<body')[0];
  const bodyTag = html.match(/<body([^>]*)>/)[1];
  let body = html.split(/<body[^>]*>/)[1];
  // Drop Webflow's jQuery and webflow.js at the end of the page, but keep any custom code
  // added in Webflow's "before </body>" box, which Webflow prints after them.
  let [bodyMain, bodyTail = ''] = body.split('<script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery');
  body = bodyMain;
  const customBody = bodyTail
    .replace(/^[^>]*><\/script>/, '')
    .replace(/<script src="https:\/\/cdn\.prod\.website-files\.com\/[^"]+\/js\/[^"]+"[^>]*><\/script>/g, '')
    .replace(/<\/body>\s*<\/html>\s*$/, '').trim();

  // Page custom code from Webflow's "inside <head>" box. Webflow prints it after the site-wide
  // custom code (Google Analytics and the Content-Security-Policy, which the layout adds itself)
  // and before its own Google tag scripts.
  const afterCsp = head.split(/<meta http-equiv="Content-Security-Policy"[^>]*>/)[1] ?? '';
  const customHead = afterCsp.split('<script>(function(w,i,g)')[0].trim();

  const metaTags = [...head.matchAll(/<meta [^>]*(?:name="(?:description|twitter:[a-z]+)"|property="og:[a-z]+")[^>]*\/?>/g)]
    .map((m) => m[0].replace(/\/>$/, '>'));
  const jsonld = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);

  // Head links and the JSON-LD stay pointing where Webflow published them; the icons we copy.
  const favicon = rewrite(pick(/<link href="([^"]+)" rel="shortcut icon"/, head));
  const touchIcon = rewrite(pick(/<link href="([^"]+)" rel="apple-touch-icon"/, head));

  body = rewrite(body);

  // Services video: Webflow wraps Vimeo in embed.ly with Webflow's own key. Use Vimeo directly.
  body = body.replace(/<iframe class="embedly-embed" src="[^"]*?player\.vimeo\.com%2Fvideo%2F(\d+)%3Fh%3D([0-9a-f]+)[^"]*"([^>]*)><\/iframe>/,
    (_, id, h, rest) => `<iframe class="embedly-embed" src="https://player.vimeo.com/video/${id}?h=${h}&amp;dnt=1"${rest}></iframe>`);

  if (page.slug === 'contact') {
    const start = body.indexOf('<div class="form-block w-form">');
    const end = body.indexOf('</div></div>', body.indexOf('<div class="w-form-fail">')) + '</div></div></div>'.length;
    if (start < 0 || end < start) throw new Error('Contact form not found: the preview layout changed, update the import script.');
    body = body.slice(0, start) + '<!--CONTACT_FORM_PLACEHOLDER-->' + body.slice(end);
  }

  return {
    source: SOURCE + page.path,
    lang: pick(/<html[^>]* lang="([^"]+)"/, html, 'en'),
    title: pick(/<title>([\s\S]*?)<\/title>/, head),
    metaTags,
    canonical: pick(/<link href="([^"]+)" rel="canonical"/, head),
    jsonld,
    favicon,
    touchIcon,
    customHead: rewrite(customHead),
    bodyClass: pick(/class="([^"]*)"/, bodyTag),
    body,
    customBody: rewrite(customBody),
  };
}

const outDir = path.join(ROOT, 'src/webflow');
let cssUrl = '';
for (const page of PAGES) {
  const html = await get(SOURCE + page.path);
  cssUrl ||= pick(/<link href="([^"]+\.css)" rel="stylesheet"/, html);
  const data = extract(html, page);
  const file = path.join(outDir, `${page.slug}.json`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(data, null, 2) + '\n');
  console.log(`page   ${page.path.padEnd(28)} title: ${data.title}`);
  if (data.customHead || data.customBody) console.log(`       has page custom code (copied as is): ${(data.customHead + data.customBody).length} characters`);
}

const css = rewrite(await get(cssUrl));
await mkdir(path.join(ROOT, 'public/css'), { recursive: true });
await writeFile(path.join(ROOT, 'public/css/webflow.css'), `/* Copied from ${cssUrl} by scripts/import-webflow.mjs */\n` + css);
console.log(`css    ${cssUrl}`);

const imgDir = path.join(ROOT, 'public/images');
await rm(imgDir, { recursive: true, force: true });
await mkdir(imgDir, { recursive: true });
for (const [url, local] of assets) {
  const target = path.join(ROOT, 'public', local);
  if (existsSync(target)) continue;
  await writeFile(target, await get(url, false));
}
console.log(`images ${assets.size} downloaded to public/images/`);
