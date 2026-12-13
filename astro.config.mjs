// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // rkwap.github.io has the custom domain ramit.in, so this project repo is served at ramit.in/rkwap-new.
  // When this becomes the main site: set base to '/' and add public/CNAME containing "ramit.in".
  site: 'https://ramit.in',
  base: '/rkwap-new',
  // Fonts are downloaded at build time and served from the site itself.
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.google(),
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      // Only used for the "नमस्ते, I'm" greeting: a 3 KB subset with just those letters
      // (from Google Fonts' text= API). Re-fetch it if the greeting text changes.
      name: 'Kalam',
      cssVariable: '--font-kalam',
      provider: fontProviders.local(),
      fallbacks: ['cursive'],
      options: {
        variants: [{ weight: 400, style: 'normal', src: ['./src/assets/fonts/kalam-namaste.woff2'] }],
      },
    },
  ],
});
