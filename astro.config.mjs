// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.roguekitchen.es',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false, // EN en "/", ES en "/es/"
    },
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-GB', es: 'es-ES' },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
