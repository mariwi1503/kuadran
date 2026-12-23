// @ts-check
import { defineConfig } from 'astro/config';

// Static output only, so the result runs on any host.
export default defineConfig({
  site: 'https://kuadranteknologi.com',
  output: 'static',
  i18n: {
    locales: ['en', 'id'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
