// Speed and accessibility check with Google Lighthouse, simulating a mid-range phone on a slow mobile connection.
// Run: npm run build && npm run speed
// Passes only if, for every page: performance >= 95, accessibility >= 95 (aim 100), best practices >= 95, SEO >= 95
// and the first load is under 500 KB.
import http from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The port is chosen by the computer (a free one), so an old server left running on a fixed port can never be measured by mistake.
let base = '';
const MIN = { performance: 95, accessibility: 95, 'best-practices': 95, seo: 95 };
const MAX_KB = 500;
const NOT_FOR_SEARCH_ENGINES = new Set(['/search']); // hidden from Google on purpose, so no SEO score is required

// The check serves the built folder (dist) itself with a tiny web server, so it never depends on, or collides with, any
// other preview server left running (the old method, astro preview, reuses a running one and then measured the wrong site).
const dist = path.join(root, 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain', '.pf_meta': 'application/octet-stream', '.pagefind': 'application/octet-stream', '.pf_index': 'application/octet-stream', '.pf_fragment': 'application/octet-stream', '.wasm': 'application/wasm' };
const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const tries = [url, url.replace(/\/$/, '') + '.html', path.join(url, 'index.html')];
  for (const rel of tries) {
    const file = path.join(dist, rel);
    if (!file.startsWith(dist)) continue;
    try { const body = await readFile(file); res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' }); return res.end(body); } catch {}
  }
  res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found');
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
base = `http://127.0.0.1:${server.address().port}`;
const stop = () => { try { server.close(); } catch {} };
process.on('exit', stop);

const pages = [];
for (const f of await readdir(dist, { recursive: true })) {
  if (!f.endsWith('.html') || f === '404.html') continue;
  pages.push('/' + f.replace(/\.html$/, '').replace(/^index$/, ''));
}
pages.sort();
const only = process.env.SPEED_ONLY; // for example SPEED_ONLY=/about,/contact to measure just those pages
if (only) { const keep = new Set(only.split(',')); for (let i = pages.length - 1; i >= 0; i--) if (!keep.has(pages[i])) pages.splice(i, 1); }

const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new', '--no-sandbox'] });
let failed = false;
console.log('page'.padEnd(44), 'perf  a11y  best  seo   first-load  LCP');
for (const p of pages) {
  const r = await lighthouse(base + p, { port: chrome.port, output: 'json', logLevel: 'error', formFactor: 'mobile', screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false }, onlyCategories: Object.keys(MIN) });
  const need = { ...MIN };
  if (NOT_FOR_SEARCH_ENGINES.has(p)) delete need.seo;
  const c = r.lhr.categories;
  const score = (k) => Math.round((c[k]?.score ?? 0) * 100);
  const kb = Math.round((r.lhr.audits['total-byte-weight']?.numericValue ?? 0) / 1024);
  const lcp = (r.lhr.audits['largest-contentful-paint']?.numericValue / 1000).toFixed(1);
  if (r.lhr.runtimeError) console.log('  Lighthouse could not measure this page:', r.lhr.runtimeError.code, '-', String(r.lhr.runtimeError.message).slice(0, 160));
  const bad = Object.entries(need).filter(([k, min]) => score(k) < min).map(([k]) => k);
  if (kb > MAX_KB) bad.push('size');
  if (bad.length) failed = true;
  console.log((p || '/').padEnd(44), String(score('performance')).padEnd(5), String(score('accessibility')).padEnd(5), String(score('best-practices')).padEnd(5), String(score('seo')).padEnd(5), `${kb} KB`.padEnd(11), `${lcp}s`, bad.length ? '  FAIL: ' + bad.join(', ') : '');
  if (bad.length) for (const a of Object.values(r.lhr.audits)) if (a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'manual' && !a.id.includes('byte')) console.log('     -', a.id, a.title);
}
await chrome.kill();
stop();
console.log(failed ? '\nSPEED CHECK FAILED' : '\nSpeed check passed.');
process.exit(failed ? 1 : 0);
