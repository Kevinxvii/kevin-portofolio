// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: Set this to the production domain before deploying, or pass SITE_URL
// in the build environment (e.g. `SITE_URL=https://example.com npm run build`).
// Canonical URLs, Open Graph URLs, robots.txt and sitemap all derive from it.
const SITE_URL = process.env.SITE_URL ?? 'https://your-domain.example';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'it',
        locales: { it: 'it-IT', en: 'en-US' },
      },
    }),
  ],
});
