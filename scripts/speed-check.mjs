// Speed and accessibility check with Google Lighthouse, simulating a mid-range phone on a slow mobile connection.
// Run: npm run build && npm run speed
// Passes only if, for every page: performance >= 95, accessibility >= 95 (aim 100), best practices >= 95, SEO >= 95
// and the first load is under 500 KB.
import { spawn } from 'node:child_process';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4399;
const base = `http://localhost:${PORT}`;
const MIN = { performance: 95, accessibility: 95, 'best-practices': 95, seo: 95 };
const MAX_KB = 500;
const NOT_FOR_SEARCH_ENGINES = new Set(['/search']); // hidden from Google on purpose, so no SEO score is required

const server = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { cwd: root, stdio: 'ignore', detached: true });
const stop = () => { try { process.kill(-server.pid); } catch {} };
process.on('exit', stop);
for (let i = 0; i < 40; i++) { try { if ((await fetch(base)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }

const dist = path.join(root, 'dist');
const pages = [];
for (const f of await readdir(dist, { recursive: true })) {
  if (!f.endsWith('.html') || f === '404.html') continue;
  pages.push('/' + f.replace(/\.html$/, '').replace(/^index$/, ''));
}
pages.sort();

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
