import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site URL is a placeholder (Cloudflare Pages project name); see README.md.
export default defineConfig({
  site: 'https://rupali-bhatnagar.pages.dev',
  output: 'static',
  integrations: [sitemap()],
  server: { port: 3040 },
});
