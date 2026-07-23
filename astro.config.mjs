import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.aristeoibarra.com',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      // monocromo "tinta y papel": los colores reales viven en global.css
      theme: 'css-variables',
    },
  },
});
