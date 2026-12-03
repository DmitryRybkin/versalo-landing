import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://versalo-landing.rybka-dima1414.workers.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
});
