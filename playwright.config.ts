import { defineConfig, devices } from '@playwright/test';

// The tests look at the built site, served the way Cloudflare serves it.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], channel: 'chrome', baseURL: 'http://localhost:4398', screenshot: 'only-on-failure' },
  webServer: {
    command: 'npm run build && npx wrangler dev --port 4398 --local',
    url: 'http://localhost:4398',
    env: { WRANGLER_SEND_METRICS: 'false' },
  },
});
