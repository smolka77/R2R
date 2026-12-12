import type { APIRoute, ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';
import { getImage } from 'astro:assets';
import { services, company } from '../data/site';
import { serviceContent } from '../data/services-content';
import gallery from '../data/gallery.json';
import { galleryImage } from '../lib/images';

/**
 * XML sitemap of all indexable pages (redirect stubs and 404 excluded), with the build date as
 * <lastmod> and image entries (Google Images): share images, service and article photos and
 * the full photo archive on /realizacje/.
 */
type Img = { loc: string; title?: string; caption?: string };

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Optimised 1600 px WebP copy of a gallery/asset image (same pipeline as the pages use). */
async function photo(src: ImageMetadata, caption: string, title?: string): Promise<Img> {
  const img = await getImage({ src, width: Math.min(1600, src.width), format: 'webp', quality: 72 });
  return { loc: img.src, caption, title };
}

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://r2r.com.pl');
  const lastmod = new Date().toISOString().slice(0, 10);
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);

  const servicePages = await Promise.all(
    services.map(async (s) => ({
      path: `/oferta/${s.id}/`,
      priority: '0.9',
      images: [
        { loc: `/og/oferta-${s.id}.jpg`, title: `${s.title} – ${company.name}` },
        await photo(galleryImage(s.photo), serviceContent[s.id]?.alt ?? s.photoAlt, s.title),
      ],
    })),
  );
  const articlePages = await Promise.all(
    articles.map(async (a) => ({
      path: `/warto-wiedziec/${a.id}/`,
      priority: '0.7',
      images: [await photo(a.data.cover, a.data.coverAlt, a.data.title)],
    })),
  );
  const archive = await Promise.all(
    gallery.map((g) => photo(galleryImage(g.src), g.alt, g.title ?? undefined)),
  );

  const pages: { path: string; priority: string; images?: Img[] }[] = [
    { path: '/', priority: '1.0', images: [{ loc: '/og/home.jpg', title: company.name }] },
    { path: '/oferta/', priority: '0.9', images: [{ loc: '/og/oferta.jpg' }] },
    ...servicePages,
    { path: '/realizacje/', priority: '0.8', images: [{ loc: '/og/realizacje.jpg' }, ...archive] },
    { path: '/o-nas/', priority: '0.8', images: [{ loc: '/og/o-nas.jpg' }] },
    { path: '/warto-wiedziec/', priority: '0.7', images: [{ loc: '/og/warto-wiedziec.jpg' }] },
    ...articlePages,
    { path: '/kontakt/', priority: '0.8', images: [{ loc: '/og/kontakt.jpg' }] },
    { path: '/polityka-prywatnosci/', priority: '0.2' },
  ];
  const url = (p: string) => esc(new URL(p, base).href);
  const imageXml = (i: Img) =>
    `    <image:image><image:loc>${url(i.loc)}</image:loc>` +
    (i.title ? `<image:title>${esc(i.title)}</image:title>` : '') +
    (i.caption ? `<image:caption>${esc(i.caption)}</image:caption>` : '') +
    '</image:image>\n';
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    pages
      .map(
        (p) =>
          `  <url>\n    <loc>${url(p.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${p.priority}</priority>\n` +
          (p.images ?? []).map(imageXml).join('') +
          '  </url>',
      )
      .join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
