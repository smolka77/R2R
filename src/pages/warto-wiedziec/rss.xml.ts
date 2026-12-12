import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { company } from '../../data/site';

/** RSS 2.0 feed of the "Warto wiedzieć" knowledge base (feed readers, Bing/AI crawlers discover new articles). */
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://r2r.com.pl');
  const url = (p: string) => new URL(p, base).href;
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);
  const items = articles
    .map(
      (a) => `    <item>
      <title>${esc(a.data.title)}</title>
      <link>${url(`/warto-wiedziec/${a.id}/`)}</link>
      <guid isPermaLink="true">${url(`/warto-wiedziec/${a.id}/`)}</guid>
      <category>${esc(a.data.category)}</category>
      <dc:creator>${esc(company.owner)}</dc:creator>
      <description>${esc(a.data.description)}</description>
    </item>`,
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Warto wiedzieć – ${esc(company.name)}</title>
    <link>${url('/warto-wiedziec/')}</link>
    <atom:link href="${url('/warto-wiedziec/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>Poradniki inspektora nadzoru: nadzór inwestorski, inwestor zastępczy, nadzór konserwatorski i przeglądy okresowe budynków – Wrocław i Dolny Śląsk.</description>
    <language>pl-PL</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
