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
  fonts: [
    { ...font, name: 'Geist', cssVariable: '--font-sans', weights: [400, 500] },
    { ...font, name: 'Unbounded', cssVariable: '--font-heading', weights: [500] },
    { ...font, name: 'Sometype Mono', cssVariable: '--font-mono', weights: [400, 500], fallbacks: ['monospace'] },
    { ...font, name: 'Silkscreen', cssVariable: '--font-pixel', weights: [400], fallbacks: ['monospace'] },
    // Silkscreen has no ř, so the footer, which spells out the name, uses this.
    { ...font, name: 'VT323', cssVariable: '--font-terminal', weights: [400], fallbacks: ['monospace'] },
  ],
});
