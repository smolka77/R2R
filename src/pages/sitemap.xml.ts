import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { services } from '../data/site';

/**
 * XML sitemap of all indexable pages (redirect stubs and 404 excluded), with the build date as
 * <lastmod> and each page's share image as an <image:image> entry.
 */
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://r2r.com.pl');
  const lastmod = new Date().toISOString().slice(0, 10);
  const articles = await getCollection('articles');
  const pages: { path: string; image?: string }[] = [
    { path: '/', image: '/og/home.jpg' },
    { path: '/oferta/', image: '/og/oferta.jpg' },
    ...services.map((s) => ({ path: `/oferta/${s.id}/`, image: `/og/oferta-${s.id}.jpg` })),
    { path: '/realizacje/', image: '/og/realizacje.jpg' },
    { path: '/o-nas/', image: '/og/o-nas.jpg' },
    { path: '/warto-wiedziec/', image: '/og/warto-wiedziec.jpg' },
    ...articles.map((a) => ({ path: `/warto-wiedziec/${a.id}/` })),
    { path: '/kontakt/', image: '/og/kontakt.jpg' },
    { path: '/polityka-prywatnosci/' },
  ];
  const url = (p: string) => new URL(p, base).href;
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    pages
      .map(
        (p) =>
          `  <url>\n    <loc>${url(p.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n` +
          (p.image ? `    <image:image><image:loc>${url(p.image)}</image:loc></image:image>\n` : '') +
          '  </url>',
      )
      .join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
