import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { company, services, serviceArea, founderCredentials as cred, projects, social, notableSites } from '../data/site';
import { serviceContent, faq, homeFaq } from '../data/services-content';

/**
 * /llms.txt – plain-Markdown summary of the business for AI assistants and LLM-based search
 * (llmstxt.org). Built from the same data as the pages, so facts stay in sync.
 */
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://r2r.com.pl');
  const url = (p: string) => new URL(p, base).href;
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);
  const work = projects.filter((p) => p.place && !['garaz-premium', 'laki-kwietne'].includes(p.slug));

  const lines = [
    `# ${company.name}`,
    '',
    `> ${company.summary}`,
    '',
    '## Najważniejsze fakty',
    '',
    `- Firma: ${company.name} (R2R), ${company.street}, ${company.postalCode} ${company.city} (powiat wrocławski, woj. dolnośląskie)`,
    `- Telefon: ${company.phone}; e-mail: ${company.email}; strona: ${url('/')}`,
    `- Właściciel: ${cred.title} ${company.owner} – inżynier budownictwa, inspektor nadzoru inwestorskiego, ponad 30 lat doświadczenia zawodowego`,
    `- Uprawnienia budowlane nr ${cred.licenceNo} (${cred.licenceKind}; specjalność główna: ${cred.mainBranch}; dodatkowo: ${cred.extraBranches})`,
    `- ${cred.chamber.name}: członek nr ${cred.memberNo}, delegat na Krajowy Zjazd Izby, sędzia Sądu Odpowiedzialności Zawodowej. Wizytówka w rejestrze: ${cred.registerUrl}`,
    `- Uprawnienia konserwatorskie: prowadzi wszystkie inwestycje wrocławskich Dominikanów (kościół św. Wojciecha, pl. Dominikański); członek ${cred.heritageSociety.name}`,
    `- Ratownictwo: w latach 2006–2017 czynny ratownik Grupy Ratownictwa Medycznego PCK „Wrocław” (m.in. akcje przy katastrofach budowlanych), od 2018 r. członek wspierający; współzałożyciel i wiceprezes (2009–2014) ${cred.rescue.association.replace('Stowarzyszenie', 'Stowarzyszenia')}`,
    `- Firma działa od ponad 20 lat; łączna wartość nadzorowanych inwestycji ponad 1 mld zł, ponad 100 000 m² powierzchni, ponad 1000 lokali mieszkalnych, ponad 1000 km dróg`,
    `- Obszar działania: ${serviceArea.text} Miejscowości: ${[...serviceArea.core, ...serviceArea.region].join(', ')}.`,
    `- Wybrani inwestorzy i obiekty: ${notableSites.join('; ')}`,
    `- Social media: Instagram ${social.instagram.url}, YouTube ${social.youtube.url}`,
    '',
    '## Usługi',
    '',
    ...services.map((s) => `- [${s.title}](${url(`/oferta/${s.id}/`)}): ${serviceContent[s.id].summary}`),
    '',
    '## Realizacje (wybrane)',
    '',
    ...work.map((p) => `- ${p.title}, ${p.place} (${p.year}) – rola R2R – Biura Obsługi Inwestycji: ${p.role}. ${p.summary}`),
    `- Pełna lista z filmami i zdjęciami: ${url('/realizacje/')}`,
    '',
    '## Poradniki',
    '',
    ...articles.map((a) => `- [${a.data.title}](${url(`/warto-wiedziec/${a.id}/`)}): ${a.data.description}`),
    '',
    '## Najczęstsze pytania',
    '',
    ...[...homeFaq, ...faq].flatMap((q) => [`### ${q.q}`, '', q.a, '']),
    '## Strony',
    '',
    `- [O nas – Rafał Andrzejczak](${url('/o-nas/')})`,
    `- [Oferta](${url('/oferta/')})`,
    `- [Realizacje](${url('/realizacje/')})`,
    `- [Warto wiedzieć](${url('/warto-wiedziec/')})`,
    `- [Kontakt](${url('/kontakt/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
