import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { blog, type Lang } from '../copy/blog';

export type Article = CollectionEntry<Lang>;
const covers = import.meta.glob<ImageMetadata>('../assets/covers/*.jpg', { eager: true, import: 'default' });

/** Newest first. */
export const articles = async (lang: Lang): Promise<Article[]> =>
  (await getCollection(lang)).sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));

export const pathOf = (lang: Lang, id: string) => `${blog[lang].path}/${id}`;
export const dateOf = (lang: Lang, date: Date) => date.toLocaleDateString(blog[lang].dates, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const minutesOf = (lang: Lang, { body = '' }: Article) => `${Math.max(1, Math.round(body.split(/\s+/).length / 200))} ${blog[lang].minutes}`;

export function coverOf(lang: Lang, { data }: Article): ImageMetadata {
  const about = `${data.title} ${data.tags.join(' ')}`;
  const name = data.cover
    ?? (/compar|vergleich|alternativ/i.test(data.category) ? 'receipt'
      : /start|schritte/i.test(data.category) ? 'words'
        : /\bmac|macos/i.test(about) && !/windows/i.test(about) ? 'keys-mac' : 'keys-windows');
  // Covers with words on them, and the German keyboard, are there twice.
  return covers[`../assets/covers/${name}-${lang}.jpg`] ?? covers[`../assets/covers/${name}.jpg`];
}

/** The same article in the other language, if there is one. */
export async function otherOf(lang: Lang, { id, data }: Article) {
  const other: Lang = lang === 'de' ? 'en' : 'de';
  const found = (await articles(other)).find((one) => one.id === (data.other ?? id) || one.data.other === id);
  return found && pathOf(other, found.id);
}
