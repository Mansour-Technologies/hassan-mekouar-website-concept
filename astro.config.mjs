import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://mansour-technologies.github.io',
  base: '/hassan-mekouar-website-concept',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
