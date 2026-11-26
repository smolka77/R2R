import type { ImageMetadata } from 'astro';

/** All gallery photos, keyed by their path inside src/assets/gallery/ (e.g. "zabytkowe/p44.jpg"). */
const gallery = import.meta.glob<{ default: ImageMetadata }>('/src/assets/gallery/**/*.jpg', { eager: true });

export function galleryImage(path: string): ImageMetadata {
  const mod = gallery[`/src/assets/gallery/${path}`];
  if (!mod) throw new Error(`Gallery image not found: ${path}`);
  return mod.default;
}
