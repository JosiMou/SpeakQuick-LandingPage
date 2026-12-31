import type { APIRoute } from 'astro';
import { articles, otherOf, pathOf } from '../lib/blog';
import { address } from '../lib/site';

const pair = (en: string, de: string) => [{ path: en, en, de }, { path: de, en, de }];

export const GET: APIRoute = async () => {
  const pages: { path: string; en?: string; de?: string; day?: string }[] = [
    ...pair('/', '/de'), ...pair('/blog', '/de/blog'), ...pair('/privacy', '/de/datenschutz'), ...pair('/legal-notice', '/de/impressum'),
  ];
  for (const lang of ['en', 'de'] as const) {
    for (const article of await articles(lang)) {
      const path = pathOf(lang, article.id);
      const other = await otherOf(lang, article);
      const day = (article.data.updated ?? article.data.date).toISOString().slice(0, 10);
      pages.push({ path, day, ...(other && (lang === 'en' ? { en: path, de: other } : { en: other, de: path })) });
    }
  }
  const alternate = (lang: string, path: string) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${address(path)}"/>`;
  const urls = pages.map(({ path, en, de, day }) =>
    `<url><loc>${address(path)}</loc>${day ? `<lastmod>${day}</lastmod>` : ''}${en && de ? alternate('en', en) + alternate('de', de) : ''}</url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
