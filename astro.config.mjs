// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

const font = {
  provider: fontProviders.fontsource(),
  styles: /** @type {['normal']} */ (['normal']),
  // latin-ext carries ř and ž
  subsets: /** @type {['latin', 'latin-ext']} */ (['latin', 'latin-ext']),
};

// https://astro.build/config
export default defineConfig({
  site: 'https://cross.is-a.dev',
  // GitHub Pages deletes old files on every deploy, while browsers keep pages for 10 minutes.
  // So styles go into the pages, and the other files keep their names.
  build: { inlineStylesheets: 'always' },
  vite: {
    environments: {
      client: {
        build: {
          rollupOptions: {
            output: {
              entryFileNames: '_astro/[name].js',
              chunkFileNames: '_astro/[name].js',
              assetFileNames: '_astro/[name][extname]',
            },
          },
        },
      },
    },
  },
  fonts: [
    { ...font, name: 'Geist', cssVariable: '--font-sans', weights: [400, 500] },
    { ...font, name: 'Unbounded', cssVariable: '--font-heading', weights: [500] },
    { ...font, name: 'Sometype Mono', cssVariable: '--font-mono', weights: [400, 500], fallbacks: ['monospace'] },
    { ...font, name: 'Silkscreen', cssVariable: '--font-pixel', weights: [400], fallbacks: ['monospace'] },
    // Silkscreen has no ř, so the footer, which spells out the name, uses this.
    { ...font, name: 'VT323', cssVariable: '--font-terminal', weights: [400], fallbacks: ['monospace'] },
  ],
});
