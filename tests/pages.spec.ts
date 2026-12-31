import { devices, expect, test } from '@playwright/test';

const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
const WINDOWS = MAC.replace('Macintosh; Intel Mac OS X 10_15_7', 'Windows NT 10.0; Win64; x64');
const { defaultBrowserType, ...PHONE } = devices['Pixel 5'];
const ARTICLE = '/blog/best-dictation-software-for-mac';

test.beforeEach(({ page }) => page.route(/openpanel/, (route) => route.abort()));

for (const [name, userAgent, first, keys] of [['Windows', WINDOWS, 'Download for Windows', 'Hold two keys'], ['Mac', MAC, 'Download for Mac', 'Hold one key']] as const) {
  test.describe(name, () => {
    test.use({ userAgent });
    test('gets its own button first and its own keys', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByText(new RegExp(`^\\s*${keys}`)).locator('visible=true').first()).toBeVisible();
      const buttons = page.locator('main .downloads').first().locator('.button:visible');
      await expect(buttons).toHaveCount(2);
      const boxes = await buttons.evaluateAll((all) => all.map((one) => [one.textContent!.trim(), one.getBoundingClientRect().left] as const));
      expect(boxes.sort((a, b) => a[1] - b[1])[0][0]).toBe(first);
    });
  });
}

test.describe('phone', () => {
  test.use(PHONE);
  test('gets a link to send, and a menu', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Send yourself the link' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Download for Windows' })).toHaveCount(0);
    const menu = page.locator('details.small');
    await menu.locator('summary').click();
    await menu.getByRole('link', { name: 'Price' }).click();
    await expect(page).toHaveURL(/#price$/);
    await expect(menu).not.toHaveAttribute('open');
  });
  test('opens the contents of an article', async ({ page }) => {
    await page.goto(ARTICLE);
    const contents = page.locator('.contents details');
    await expect(contents).not.toHaveAttribute('open');
    await contents.locator('summary').click();
    await contents.getByRole('link', { name: 'FAQ' }).click();
    await expect(contents).not.toHaveAttribute('open');
    await expect(page.locator('#faq')).toBeInViewport();
  });
});

test('the contents show what is being read', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(ARTICLE);
  const now = page.locator('.contents [aria-current]');
  await expect(now).toHaveText('TL;DR');
  await page.locator('.contents').getByRole('link', { name: 'Introduction' }).click();
  await expect(now).toHaveText('Introduction');
});

for (const width of [360, 768, 1024, 1100, 1440, 1920]) {
  test(`nothing is wider than ${width} px, and nothing fails`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    page.on('response', (answer) => { if (answer.status() >= 400) errors.push(`${answer.status()} ${answer.url()}`); });
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/de', '/blog', '/de/blog', ARTICLE, '/blog/transcription-software-mac', '/de/blog/wispr-flow-alternativen', '/de/blog/word-diktierfunktion', '/de/blog/getting-started-with-speakquick', '/privacy', '/de/impressum', '/thank-you']) {
      await page.goto(path);
      expect(await page.evaluate(() => [document.documentElement, document.body].map((e) => e.scrollWidth - innerWidth).filter((more) => more > 0)), path).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}
