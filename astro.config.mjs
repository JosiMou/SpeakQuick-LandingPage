import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://speakquick.app',
  // /blog, not /blog/: the addresses the site has always had.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
