// Checks run on the finished website (the dist folder) after every build. Any ERROR stops the build.
// Run alone with: npm run check   (after npm run build)
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://shankarsurgery.com';

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const exists = async (p) => !!(await stat(p).catch(() => null));
const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  if (m) return decode(m[2] ?? m[3] ?? m[4] ?? '');
  // An attribute with no value, such as alt (written alt="" in the source), counts as present and empty.
  return new RegExp(`\\s${name}(?=[\\s>/])`, 'i').test(tag) ? '' : null;
};

/** The words a visitor or search engine reads on a page: body text, title, description, image descriptions, search data. */
function readableText(html) {
  const bits = [];
  // Web addresses inside the search data are addresses, not wording (for example a profile at .../find-an-expert/...), so they are not word-checked. Every other word in the search data still is.
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) bits.push(m[1].replace(/https?:\/\/[^"\s\\]+/g, ' '));
  const noScripts = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  for (const m of noScripts.matchAll(/<(?:img|meta|a|link)\b[^>]*>/gi)) {
    for (const n of ['alt', 'content', 'title', 'aria-label']) {
      const v = attr(m[0], n);
      if (v) bits.push(v);
    }
  }
  bits.push(noScripts.replace(/<[^>]+>/g, ' '));
  return decode(bits.join('\n'));
}

export async function runChecks({ dist, clinic: clinicArg, log = console }) {
  const errors = [];
  const warnings = [];
  const err = (page, msg) => errors.push(`${page}: ${msg}`);
  const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

  const files = await walk(dist);
  const pages = files.filter((f) => f.endsWith('.html'));
  const rel = (f) => '/' + path.relative(dist, f).split(path.sep).join('/');
  const urlOf = (f) => {
    let u = rel(f).replace(/\.html$/, '');
    if (u === '/index') u = '/';
    return u;
  };

  const words = JSON.parse(await readFile(path.join(root, 'scripts/banned-words.json'), 'utf8'));
  const clinic = clinicArg ?? (await import(pathToFileURL(path.join(root, 'src/sites/shankar-surgery/clinic.ts')).href)).clinic;

  // ---- redirects ----
  const redirects = [];
  const redirectsFile = path.join(dist, '_redirects');
  if (await exists(redirectsFile)) {
    for (const line of (await readFile(redirectsFile, 'utf8')).split('\n')) {
      const t = line.trim();
      if (!t || t.startsWith('#')) continue;
      const [from, to, code] = t.split(/\s+/);
      redirects.push({ from, to, code });
    }
  }
  const pageUrls = new Set(pages.map(urlOf));
  const resolves = (u) => pageUrls.has(u) || redirects.some((r) => r.from === u);
  for (const r of redirects) {
    if (r.code !== '301') err('_redirects', `${r.from} should be a permanent (301) redirect, found ${r.code}`);
    if (!pageUrls.has(r.to.split('#')[0])) err('_redirects', `${r.from} points to ${r.to}, which is not a page on this site`);
  }
  for (const must of ['/', '/services', '/about', '/contact', '/patient-education', '/posts/srirams-first-blog', '/blog']) {
    if (!resolves(must)) err('redirects', `old address ${must} neither exists nor redirects (it must keep working)`);
  }

  // ---- draft pages must not be in the built site, and their source text is held to the same word rules ----
  const contentDir = path.join(root, 'src/sites', clinic.siteId ?? 'shankar-surgery', 'content');
  if (await exists(contentDir)) {
    for (const f of (await walk(contentDir)).filter((x) => x.endsWith('.md'))) {
      if (path.basename(f).startsWith('DRAFT')) continue; // notes for the clinic, not website text
      const src = await readFile(f, 'utf8');
      const name = 'source ' + path.relative(contentDir, f);
      for (const w of words.banned) {
        const m = src.match(new RegExp(w.pattern, 'i'));
        if (m) {
          const i = m.index ?? 0;
          err(name, `BANNED WORD "${w.word}": "...${src.slice(Math.max(0, i - 40), i + 60).replace(/\s+/g, ' ')}..."`);
        }
      }
    }
  }
  for (const f of pages) {
    // On the private review site (PUBLIC_SHOW_DRAFTS=true) drafts are built on purpose, so this is only a warning there.
    if (/class="draft-banner"/.test(await readFile(f, 'utf8'))) (process.env.PUBLIC_SHOW_DRAFTS === 'true' ? warn : err)(urlOf(f), 'a draft page was built (it shows the DRAFT banner)');
  }

  // ---- read every page once ----
  const loaded = [];
  const ids = new Map();
  for (const f of files.filter((x) => x.endsWith('.html'))) {
    const url = urlOf(f);
    const html = await readFile(f, 'utf8');
    loaded.push({ url, html });
    ids.set(url, new Set([...html.matchAll(/\sid=(?:"([^"]+)"|'([^']+)')/g)].map((m) => m[1] ?? m[2])));
  }

  const titles = new Map();
  const canonicals = new Set();
  for (const { url, html } of loaded) {
    const label = url;
    const isNoindex = /<meta[^>]+name="robots"[^>]+noindex/i.test(html);

    // banned words
    const text = readableText(html);
    for (const w of words.banned) {
      const m = text.match(new RegExp(w.pattern, 'i'));
      if (m) {
        const i = m.index ?? 0;
        err(label, `BANNED WORD "${w.word}": "...${text.slice(Math.max(0, i - 40), i + 60).replace(/\s+/g, ' ')}..."`);
      }
    }
    const textNoUrls = text.replace(/https?:\/\/\S+/g, ' ');
    for (const w of words.review) {
      const m = textNoUrls.match(new RegExp(w.pattern, 'i'));
      if (m) {
        const i = m.index ?? 0;
        warn(label, `to review, ${w.word}: "...${textNoUrls.slice(Math.max(0, i - 30), i + 50).replace(/\s+/g, ' ')}..."`);
      }
    }

    // head basics
    const title = decode((html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim());
    const desc = html.match(/<meta[^>]+name="description"[^>]*>/i);
    const descText = desc ? attr(desc[0], 'content') : null;
    const canon = html.match(/<link[^>]+rel="canonical"[^>]*>/i);
    const canonHref = canon ? attr(canon[0], 'href') : null;
    if (!title) err(label, 'missing <title>');
    else {
      if (title.length > 70) err(label, `title is ${title.length} characters (70 or fewer; aim for 60)`);
      if (titles.has(title)) err(label, `same title as ${titles.get(title)}`);
      titles.set(title, label);
    }
    if (!isNoindex) {
      if (!descText) err(label, 'missing meta description');
      else if (descText.length > 160) err(label, `description is ${descText.length} characters (160 or fewer)`);
      if (!canonHref) err(label, 'missing canonical link');
      else {
        const expect = url === '/' ? `${SITE}/` : `${SITE}${url}`;
        if (canonHref !== expect) err(label, `canonical is ${canonHref}, expected ${expect}`);
        canonicals.add(expect);
      }
    }
    if (!/<html[^>]+lang="/i.test(html)) err(label, 'missing lang attribute on <html>');
    const h1s = [...html.matchAll(/<h1[\s>]/gi)].length;
    if (h1s !== 1) err(label, `needs exactly one <h1>, found ${h1s}`);
    let prev = 0;
    for (const m of html.matchAll(/<h([1-6])[\s>]/gi)) {
      const n = +m[1];
      if (prev && n > prev + 1) {
        err(label, `heading level jumps from h${prev} to h${n}`);
        break;
      }
      prev = n;
    }
    for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
      if (attr(m[0], 'alt') === null) err(label, `image without alt text: ${attr(m[0], 'src')}`);
      if (!attr(m[0], 'width') || !attr(m[0], 'height')) warn(label, `image without width and height (causes layout shift): ${attr(m[0], 'src')}`);
    }

    // advertising rules: no forms, no review links, no WhatsApp
    if (/<form[\s>]/i.test(html)) err(label, 'contains a <form>; the clinic decided on call and email buttons only');
    for (const m of html.matchAll(/<a\b[^>]*>/gi)) {
      const href = attr(m[0], 'href');
      if (!href) {
        err(label, `link without address: ${m[0].slice(0, 80)}`);
        continue;
      }
      if (/wa\.me|whatsapp/i.test(href)) err(label, `WhatsApp link: ${href}`);
      if (/g\.page\/r\/|search\.google\.com\/local\/reviews|[?&]review|tripadvisor|trustpilot|yelp\.|doctoranytime|ratemds|\/reviews/i.test(href)) err(label, `link to a review page: ${href}`);
    }

    // links
    for (const m of html.matchAll(/<a\b[^>]*>/gi)) {
      const href = attr(m[0], 'href');
      if (!href) continue;
      if (/^(mailto:|tel:|javascript:)/i.test(href)) continue;
      if (href.startsWith('#')) {
        if (href.length > 1 && !ids.get(url).has(href.slice(1))) err(label, `broken in-page link ${href}`);
        continue;
      }
      let u;
      if (/^https?:/i.test(href)) {
        u = new URL(href);
        if (!/^(www\.)?shankarsurgery\.com$/i.test(u.hostname)) continue; // outside links are not checked here
      } else u = new URL(href, `${SITE}${url}`);
      const target = u.pathname.replace(/\/$/, '') || '/';
      if (/\.[a-z0-9]{2,5}$/i.test(target)) {
        if (!(await exists(path.join(dist, target)))) err(label, `broken link to file ${href}`);
        continue;
      }
      if (!resolves(target)) {
        err(label, `broken link ${href}`);
        continue;
      }
      if (u.hash && pageUrls.has(target) && !ids.get(target).has(u.hash.slice(1))) err(label, `link ${href}: no section "${u.hash.slice(1)}" on ${target}`);
    }
    for (const m of html.matchAll(/(?:src|href)="(\/[^"#?]+\.[a-z0-9]{2,5})"/gi)) {
      if (!(await exists(path.join(dist, m[1])))) err(label, `missing file ${m[1]}`);
    }

    // structured data
    const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
    if (!blocks.length && !isNoindex) err(label, 'no structured data (JSON-LD)');
    const nodes = [];
    for (const b of blocks) {
      let j;
      try {
        j = JSON.parse(b);
      } catch (e) {
        err(label, `structured data is not valid JSON: ${e.message}`);
        continue;
      }
      if (j['@context'] !== 'https://schema.org') err(label, 'structured data @context must be https://schema.org');
      nodes.push(...(j['@graph'] ?? [j]));
    }
    const typeOf = (n) => [].concat(n['@type'] ?? []);
    const idsHere = new Set(nodes.map((n) => n['@id']).filter(Boolean));
    const json = JSON.stringify(nodes);
    if (/"(aggregateRating|review|reviews|ratingValue|reviewRating)"/i.test(json)) err(label, 'structured data contains reviews or ratings, which the advertising rules forbid');
    for (const m of json.matchAll(/\{"@id":"([^"]+)"\}/g)) if (!idsHere.has(m[1])) err(label, `structured data refers to ${m[1]}, which is not defined on the page`);
    if (!isNoindex) {
      const clinicNode = nodes.find((n) => typeOf(n).includes('MedicalClinic'));
      if (!clinicNode) err(label, 'structured data has no MedicalClinic');
      else {
        for (const k of ['name', 'url', 'telephone', 'address', 'openingHoursSpecification', 'sameAs', 'logo']) if (!clinicNode[k]) err(label, `MedicalClinic is missing ${k}`);
        if (clinicNode.telephone !== clinic.phone) err(label, 'MedicalClinic phone differs from the clinic facts file');
        if (clinicNode.address?.postalCode !== clinic.address.postalCode) err(label, 'MedicalClinic postcode differs from the clinic facts file');
        for (const s of clinic.sameAs) if (!clinicNode.sameAs?.includes(s)) err(label, `MedicalClinic sameAs is missing ${s}`);
        for (const s of clinicNode.sameAs ?? []) if (!/^https:\/\//.test(s)) err(label, `sameAs link must be https: ${s}`);
      }
      for (const n of nodes.filter((x) => typeOf(x).includes('Physician'))) {
        if (!n.name) err(label, 'Physician without name');
        const d = clinic.doctors.find((x) => x.name === n.name);
        if (n.jobTitle && d && !d.titleConfirmed) err(label, `${n.name}: a title that is not confirmed on the SMC register is in the structured data`);
      }
      const crumbs = nodes.find((n) => typeOf(n).includes('BreadcrumbList'));
      if (crumbs) {
        crumbs.itemListElement.forEach((it, i) => {
          if (it.position !== i + 1) err(label, 'breadcrumb positions are not 1, 2, 3...');
          if (!String(it.item).startsWith(SITE)) err(label, `breadcrumb address is not absolute: ${it.item}`);
        });
      } else if (url !== '/') err(label, 'no breadcrumb data');
    }
  }

  // ---- sitemap and robots ----
  const sm = path.join(dist, 'sitemap.xml');
  if (!(await exists(sm))) err('sitemap.xml', 'missing');
  else {
    const xml = await readFile(sm, 'utf8');
    const entries = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)];
    const locs = new Set(entries.map((e) => e[1]));
    for (const e of entries) if (!/^\d{4}-\d\d-\d\d$/.test(e[2] ?? '')) err('sitemap.xml', `${e[1]} has no valid lastmod date`);
    for (const c of canonicals) if (!locs.has(c)) err('sitemap.xml', `${c} is missing`);
    for (const l of locs) if (!canonicals.has(l)) err('sitemap.xml', `${l} is listed but is not an indexable page`);
  }
  if (!(await exists(path.join(dist, 'robots.txt')))) err('robots.txt', 'missing');
  else {
    const r = await readFile(path.join(dist, 'robots.txt'), 'utf8');
    if (!/Sitemap:\s*https:\/\/shankarsurgery\.com\/sitemap\.xml/.test(r)) err('robots.txt', 'does not point to the sitemap');
    if (/^Disallow:\s*\/\s*$/m.test(r)) err('robots.txt', 'blocks the whole site (decision 7 allows all crawlers)');
  }
  if (!pageUrls.has('/404')) err('404', 'no 404 page');

  // ---- speed budget: first load weight of each page (page, stylesheets, preloaded fonts, main image) ----
  for (const { url, html } of loaded) {
    let bytes = Buffer.byteLength(html);
    const seen = new Set();
    for (const m of html.matchAll(/<link[^>]+rel="(?:stylesheet|preload)"[^>]*>|<img\b[^>]*loading="eager"[^>]*>/gi)) {
      const u = attr(m[0], 'href') ?? attr(m[0], 'src');
      if (!u || !u.startsWith('/') || seen.has(u)) continue;
      seen.add(u);
      const s = await stat(path.join(dist, u)).catch(() => null);
      if (s) bytes += s.size;
    }
    if (bytes > 500 * 1024) err(url, `first load is about ${(bytes / 1024).toFixed(0)} KB; the budget is 500 KB`);
  }

  log.log(`site checks: ${loaded.length} pages, ${redirects.length} redirects, ${warnings.length} warning(s), ${errors.length} error(s)`);
  for (const w of warnings) log.log(`  warning  ${w}`);
  for (const e of errors) log.log(`  ERROR    ${e}`);
  return { errors, warnings };
}

// Run alone: node scripts/site-checks.mjs
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { errors } = await runChecks({ dist: path.join(root, 'dist') });
  process.exit(errors.length ? 1 : 0);
}
