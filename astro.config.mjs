import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://levanta-io.com',
  trailingSlash: 'never',
  build: {
    format: 'directory'
  }
});
