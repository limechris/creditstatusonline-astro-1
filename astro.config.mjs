// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://creditstatusonline.co.za',
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/about') &&
        !page.includes('/contact') &&
        !page.includes('/disclaimer') &&
        !page.includes('/privacy') &&
        !page.includes('/terms') &&
        !page.includes('/white-list'),
    }),
  ],
});