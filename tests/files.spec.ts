import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

// Every page that was built, without a list that somebody has to keep.
const SITE = 'https://speakquick.app';
const pages = () => readdirSync('dist', { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.html') && !file.startsWith('updates'))
  .map((file) => '/' + file.replace(/\.html$/, '').replace(/^index$/, ''));
const fileOf = (path: string) => [`dist${path}`, `dist${path}.html`, 'dist/index.html'].find((file, i) => (i < 2 ? /\.\w+$/.test(file) && existsSync(file) : path === '/'));
const canonical = (path: string) => SITE + (path === '/' ? '' : path);

const read = (page: Page) => page.evaluate(() => {
  const all = (css: string, attr: string) => [...document.querySelectorAll(css)].map((e) => e.getAttribute(attr)!);
  return {
    lang: document.documentElement.lang, title: document.title, h1: document.querySelectorAll('h1').length,
    description: all('meta[name=description]', 'content')[0], canonical: all('link[rel=canonical]', 'href')[0], hidden: all('meta[name=robots]', 'content')[0] === 'noindex',
    image: all('meta[property="og:image"]', 'content')[0], links: all('a[href]', 'href'), noAlt: document.querySelectorAll('img:not([alt])').length,
    ids: [...document.querySelectorAll('[id]')].map((e) => e.id),
    versions: [...document.querySelectorAll('link[hreflang]')].map((e) => [e.getAttribute('hreflang')!, e.getAttribute('href')!]),
    data: [...document.querySelectorAll('script[type="application/ld+json"]')].map((e) => JSON.parse(e.textContent!)),
  };
});

test('every page is complete, and every link leads somewhere', async ({ page }) => {
  await page.route(/openpanel/, (route) => route.abort());
  const found = new Map<string, Awaited<ReturnType<typeof read>>>();
  const paths = pages();
  expect(paths.length).toBeGreaterThanOrEqual(15);
  for (const path of paths) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    found.set(path, await read(page));
  }
  for (const [path, it] of found) {
    expect.soft(it.lang, path).toBe(path.startsWith('/de') ? 'de' : 'en');
    expect.soft(it.h1, `${path}: one h1`).toBe(1);
    expect.soft(it.title, path).toContain('SpeakQuick');
    expect.soft(it.description, path).toBeTruthy();
    expect.soft(it.noAlt, `${path}: pictures without alt`).toBe(0);
    expect.soft(it.canonical, path).toBe(it.hidden ? undefined : canonical(path));
    expect.soft(existsSync('dist' + it.image.replace(SITE, '')), `${path}: ${it.image}`).toBe(true);
    for (const [lang, href] of it.versions) {
      const other = [...found].find(([p]) => canonical(p) === href);
      expect.soft(other?.[1].versions, `${path}: ${lang} answers with the same list`).toEqual(it.versions);
    }
    for (const link of it.links.filter((href) => /^[/#]/.test(href))) {
      const [to, id] = link.split('#');
      expect.soft(!to || fileOf(to), `${path} links to ${link}`).toBeTruthy();
      if (id) expect.soft((to ? found.get(to) : it)?.ids, `${path} links to ${link}`).toContain(decodeURIComponent(id));
    }
  }
  const app = found.get('/')!.data.find((entry) => entry['@type'] === 'SoftwareApplication');
  expect(app.offers.map((offer: Record<string, string>) => offer.price + offer.priceCurrency)).toEqual(['38EUR', '38USD']);

  const inMap = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url).sort();
  expect(inMap).toEqual([...found].filter(([, it]) => !it.hidden).map(([path]) => canonical(path)).sort());
});

test('old addresses still work', async ({ request }) => {
  const go = (path: string) => request.get(path, { maxRedirects: 0 });
  for (const path of ['/', '/de', '/blog', '/de/blog', '/privacy', '/de/datenschutz', '/legal-notice', '/de/impressum', '/thank-you', '/blog/how-to-dictate-on-mac', '/sitemap.xml', '/robots.txt']) {
    expect((await go(path)).status(), path).toBe(200);
  }
  expect((await go('/blog/')).headers().location).toBe('/blog');
  const german = await go('/de/nothing-here');
  expect(german.status()).toBe(404);
  expect(await german.text()).toContain('Diese Seite gibt es nicht');
  // The app that people have today looks for new versions here.
  for (const file of readdirSync('public/updates').filter((name) => name.endsWith('.xml'))) {
    expect((await go(`/updates/${file}`)).status(), file).toBe(200);
  }
});
