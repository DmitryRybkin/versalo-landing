import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://versalo.pages.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
});
