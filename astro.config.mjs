// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with your real domain once you pick one (needed for sitemap/RSS/canonical URLs)
  site: 'https://example.com',
  integrations: [sitemap()]
});