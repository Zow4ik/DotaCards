import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps the bundle portable (GitHub Pages sub-path, any static host).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // All card data is bundled with the app; the gzipped bundle is ~170 KB.
    chunkSizeWarningLimit: 900,
  },
});
