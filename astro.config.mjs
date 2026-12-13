// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Served at https://ramit.in (custom domain on the rkwap.github.io repo).
  site: 'https://ramit.in',
  // Fonts are served from the site itself.
  fonts: [
    {
      // Inter variable font, Latin subset (from Google Fonts), kept in the repo so builds
      // never depend on a network fetch.
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.local(),
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [{ weight: '400 600', style: 'normal', src: ['./src/assets/fonts/inter-latin.woff2'] }],
      },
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
