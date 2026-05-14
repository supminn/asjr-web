import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import basicSsl from '@vitejs/plugin-basic-ssl';
import copy from 'rollup-plugin-copy';
import { fileURLToPath } from 'url';
import path from 'path';
import { loadEnv } from 'vite';
import { storyblok } from '@storyblok/astro';
import { rewriteDynamicImportsRollup } from './config/dynamicImportPlugin.js';
import { storyblok } from '@storyblok/astro';

// Get the path to the icons package
const getAssetsFolder = (manifestEntryPoint) =>
  path.dirname(fileURLToPath(import.meta.resolve(manifestEntryPoint)));

const iconsDistFolder = getAssetsFolder(
  '@momentum-design/icons/dist/manifest.json'
);

// Astro's defineConfig does not invoke a callback (unlike Vite). Load env here so
// STORYBLOK_* is available when this file is evaluated (including native .mjs import).
const envMode =
  process.env.NODE_ENV === 'production' ? 'production' : 'development';
const env = loadEnv(envMode, process.cwd(), '');
const storyblokToken = env.STORYBLOK_TOKEN ?? '';
const storyblokRegion =
  env.STORYBLOK_REGION === 'eu' || env.STORYBLOK_REGION === 'EU' ? 'eu' : 'us';

/** HTTPS dev server so Storyblok’s HTTPS Visual Editor can iframe localhost (see STORYBLOK_SETUP.md §5). */
const storyblokLocalHttps =
  env.STORYBLOK_LOCAL_HTTPS === '1' ||
  env.STORYBLOK_LOCAL_HTTPS === 'true';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  outDir: './docs',
  integrations: [
    storyblok({
      accessToken: process.env.STORYBLOK_ACCESS_TOKEN,
      bridge: process.env.STORYBLOK_BRIDGE === 'true',
      apiOptions: {
        region: 'us', // Change to 'eu' if your space is in Europe
      },
      components: {
        latestUpdate: 'storyblok/LatestUpdate',
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    storyblok({
      // Use Preview token from Storyblok (server-only env on Vercel) so draft
      // content works in the Visual Editor; public site still uses published.
      accessToken:
        storyblokToken || 'storyblok-preview-token-placeholder',
      apiOptions: { region: storyblokRegion },
      bridge: true,
      livePreview: true,
      enableFallbackComponent: true,
    }),
  ],
  vite: {
    ...(storyblokLocalHttps
      ? { plugins: [basicSsl()], server: { https: true } }
      : {}),
    build: {
      rollupOptions: {
        plugins: [
          rewriteDynamicImportsRollup({ packageName: 'icons' }),
          copy({
            targets: [
              {
                src: path.join(iconsDistFolder, '/svg/*.svg'),
                dest: 'docs/icons',
              },
              {
                src: path.join(iconsDistFolder, '/svg/*.svg'),
                dest: 'public/icons',
              },
            ],
          }),
        ],
      },
    },
  },
});
