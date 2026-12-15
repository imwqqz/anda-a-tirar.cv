import { defineConfig } from 'astro/config';

// Both are optional. Set them at build time when deploying to a known URL or subpath.
export default defineConfig({
  site: process.env.SITE_URL,
  base: process.env.BASE_PATH,
});
