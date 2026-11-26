/**
 * Content collections (Astro 5 content layer).
 *
 * articles – knowledge base "Warto wiedzieć" (/warto-wiedziec/<id>/). The entry id is the file name
 * without ".md" and must stay unchanged: old WordPress URLs redirect to these paths (astro.config.mjs).
 * No publication dates on purpose – the original dates are unknown.
 * Article copy comes from the old site; keep legal references (act dates, article numbers) as stated there.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Keep in sync with `services[].id` in src/data/site.ts (used for /oferta/#<id> and /kontakt/?usluga=<id> links). */
const serviceIds = [
  'nadzor-inwestorski',
  'inwestorstwo-zastepcze',
  'nadzor-konserwatorski',
  'przeglady-okresowe',
  'doradztwo-techniczne',
] as const;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      /** Headline (H1, cards). Also the <title> unless `seoTitle` is set. */
      title: z.string(),
      /**
       * Shorter <title> for search results when `title` is too long. Base.astro appends " | R2R",
       * so keep it at 54 characters or less (60 in total). Required whenever `title` exceeds 54 characters.
       */
      seoTitle: z.string().max(54).optional(),
      /** Short label for the last breadcrumb in the article hero (falls back to "Artykuł"). */
      shortTitle: z.string().max(32).optional(),
      /** Meta description (search results) – 155 characters or less. */
      description: z.string().max(155),
      /** Short teaser for cards and the article hero. */
      excerpt: z.string(),
      /** Tag on cards and the hero eyebrow – the title of the related service (services[].title). */
      category: z.string(),
      order: z.number().int(),
      readingMinutes: z.number().int().positive(),
      /** Related service (src/data/site.ts) – drives the service box, /oferta/#<id> and the quote form preset. */
      service: z.enum(serviceIds),
      /** Cover photo, path relative to the .md file (e.g. ../../assets/gallery/zabytkowe/p44.jpg). */
      cover: image(),
      coverAlt: z.string(),
      /**
       * Instagram reels shown under the article – slugs from `projects` in src/data/site.ts.
       * Use only projects whose R2R role is stated in the sources (not garaz-premium or laki-kwietne).
       */
      reels: z.array(z.string()).default([]),
    }),
});

export const collections = { articles };
