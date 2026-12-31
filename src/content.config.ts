import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** What stands at the top of an article. `cover`: a picture from src/assets/covers, else one is chosen by category.
 * `other`: the file name of the same article in the other language, if that differs. */
const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  author: z.string().default('SpeakQuick Team'),
  category: z.string().default('Guides'),
  tags: z.array(z.string()).default([]),
  cover: z.enum(['keys-windows', 'keys-mac', 'receipt', 'unplugged', 'words']).optional(),
  other: z.string().optional(),
});
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.mdx$/, '');
export const collections = {
  en: defineCollection({ loader: glob({ pattern: '*.mdx', base: './content/blog', generateId }), schema }),
  de: defineCollection({ loader: glob({ pattern: '*.mdx', base: './content/blog/de', generateId }), schema }),
};
