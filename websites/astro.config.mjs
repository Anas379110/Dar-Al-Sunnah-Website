import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://dar-al-sunnah-website.vercel.app',
  integrations: [tailwind()],
  output: 'static',
});
