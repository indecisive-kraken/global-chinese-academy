import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the production domain before deploying.
  site: 'https://example.com',
  // Emit /president.html etc. so Cloudflare serves the clean URLs without a redirect.
  trailingSlash: 'never',
  build: { format: 'file' },
});
