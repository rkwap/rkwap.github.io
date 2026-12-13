// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // rkwap.github.io has the custom domain ramit.in, so this project repo is served at ramit.in/rkwap-new.
  // When this becomes the main site: set base to '/' and add public/CNAME containing "ramit.in".
  site: 'https://ramit.in',
  base: '/rkwap-new',
});
