import { defineConfig } from 'vite';
import { hydrogen } from '@shopify/hydrogen/vite';
import { oxygen } from '@shopify/mini-oxygen/vite';
import { reactRouter } from '@react-router/dev/vite';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    hydrogen(),
    oxygen(),
    reactRouter(),
  ],
  server: {
    // Polling is slower but more stable on Chromebooks
    watch: {
      usePolling: true,
      interval: 1000,
    },
    host: true,
  },
  build: {
    assetsInlineLimit: 0,
    minify: false, // Don't waste CPU minifying during dev
  },
});
