import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

/** Simple XML sitemap of all indexable pages (redirect stubs and 404 excluded). */
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://r2r.com.pl');
  const articles = await getCollection('articles');
  const paths = [
    '/',
    '/o-nas/',
    '/oferta/',
    '/realizacje/',
    '/warto-wiedziec/',
    ...articles.map((a) => `/warto-wiedziec/${a.id}/`),
    '/kontakt/',
    '/polityka-prywatnosci/',
  ];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
