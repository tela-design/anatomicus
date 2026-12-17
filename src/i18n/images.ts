// Therapy photos, keyed by therapy id (files are named after the German slug).
import type { ImageMetadata } from 'astro';
import { content, therapySlug } from './index';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/therapies/*.jpg', { eager: true });

export const therapyImage: Record<number, ImageMetadata> = Object.fromEntries(
  content.de.therapies.map((t) => [t.id, files[`../assets/therapies/${therapySlug('de', t.id)}.jpg`].default]),
);
