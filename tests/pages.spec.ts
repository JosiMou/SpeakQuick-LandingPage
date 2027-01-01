import { devices, expect, test } from '@playwright/test';

const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
const WINDOWS = MAC.replace('Macintosh; Intel Mac OS X 10_15_7', 'Windows NT 10.0; Win64; x64');
const { defaultBrowserType, ...PHONE } = devices['Pixel 5'];
const ARTICLE = '/blog/best-dictation-software-for-mac';

test.beforeEach(({ page }) => page.route(/openpanel/, (route) => route.abort()));

for (const [name, userAgent, first, keys] of [['Windows', WINDOWS, process.env.PUBLIC_DOWNLOAD_WINDOWS ? 'Download for Windows' : 'Windows: coming soon', 'Hold two keys'], ['Mac', MAC, 'Download for Mac', 'Hold one key']] as const) {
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

test('the picture at the top tells its story, and can be stopped', async ({ page }) => {
  await page.goto('/');
  const text = page.locator('.hero .text.now'), bar = page.locator('.hero .listening');
  await expect(text.locator('.word').last()).toBeHidden();
  await expect(bar).toHaveClass(/\bin\b/);
  await expect(page.locator('.hero .keys')).toHaveClass(/\bdown\b/);
  await expect(text.locator('.word').last()).toBeVisible({ timeout: 10_000 });
  expect((await text.innerText()).trim()).toBe('Hi Lena, the shelves look great. I’ll bring the new handles on Thursday.');
  await expect(page.locator('.hero .keys')).not.toHaveClass(/\bdown\b/);
  await expect(page.locator('.hero .then')).toHaveCSS('opacity', '1');
  await page.getByRole('button', { name: 'Pause the animation' }).click();
  await page.waitForTimeout(4000);
  await expect(text.locator('.word').last()).toBeVisible();
  await page.getByRole('button', { name: 'Play the animation' }).click();
  await expect(page.locator('.hero .head span')).toHaveText('Saturday');
});

test('movement at the top hides nothing on the rest of the page', async ({ page }) => {
  // Every section has the same height with and without movement: a hidden text makes its window collapse.
  const sections = () => page.locator('section:not(.hero)').evaluateAll((all) => all.map((one) =>
    [one.className, ...[one, ...one.querySelectorAll('.window, .window .body > :not(.listens)')].map((part) => Math.round(part.getBoundingClientRect().height))].join(' ')));
  for (const width of [390, 1440]) for (const path of ['/', '/de']) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    const still = await sections();
    expect(still.length).toBeGreaterThan(5);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-moves');
    expect(await sections(), `${path} at ${width}px`).toEqual(still);
  }
});

test('the spoken message comes at once after four seconds', async ({ page }) => {
  await page.goto('/');
  const spoken = page.locator('.speed .spoken .text'), bar = page.locator('.speed .listens');
  await expect(spoken).toBeHidden();
  await page.locator('.speed').scrollIntoViewIfNeeded();
  await page.locator('.speed .spoken').scrollIntoViewIfNeeded();
  await expect(bar).toBeVisible();
  await expect(spoken).toBeVisible({ timeout: 8000 });
  await expect(bar).toBeHidden();
  await expect(page.locator('.speed .typed .text')).toHaveText(/^I’m running ten min$/);
});

test('without movement the text is simply there', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.hero .text:visible')).toHaveText(/^Hi Lena,.* on Thursday\.\s*$/);
  await expect(page.locator('.hero .pause')).toBeHidden();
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
    for (const path of ['/', '/de', '/blog', '/de/blog', ARTICLE, '/blog/transcription-software-mac', '/blog/wispr-flow-alternatives', '/de/blog/wispr-flow-alternativen', '/de/blog/word-diktierfunktion', '/de/blog/getting-started-with-speakquick', '/privacy', '/de/datenschutz', '/de/impressum', '/thank-you']) {
      await page.goto(path);
      expect(await page.evaluate(() => [document.documentElement, document.body].map((e) => e.scrollWidth - innerWidth).filter((more) => more > 0)), path).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}
