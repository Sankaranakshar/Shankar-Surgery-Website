// Sitemap with a real "last changed" date for every page, built from the content files.
// A page's date is the `updated` date in its Markdown file, so it only changes when the text changes.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { clinic } from '../site';
import { home } from '../sites/shankar-surgery/home';

export const GET: APIRoute = async () => {
  const day = (d: Date | string) => new Date(d).toISOString().slice(0, 10);
  const pages = await getCollection('pages');
  const services = await getCollection('services');
  const articles = await getCollection('articles');
  const urls: { loc: string; lastmod: string }[] = [
    { loc: '/', lastmod: day(home.updated) },
    ...pages.map((p) => ({ loc: `/${p.id}`, lastmod: day(p.data.updated) })),
    ...services.map((p) => ({ loc: `/services/${p.id}`, lastmod: day(p.data.updated) })),
    ...articles.map((p) => ({ loc: `/patient-education/${p.id}`, lastmod: day(p.data.updated) })),
  ];
  urls.sort((a, b) => a.loc.localeCompare(b.loc));
  const body = urls
    .map((u) => `  <url><loc>${clinic.url}${u.loc === '/' ? '/' : u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
