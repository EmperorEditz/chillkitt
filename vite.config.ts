import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for After Effects 2020 (CEP 9 / Chromium 61) through modern AE versions.
// Uses a single classic IIFE script bundle so file:// origins in CEF 3 load cleanly
// without ES module CORS errors.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'chrome61',
    cssTarget: 'chrome61',
    assetsInlineLimit: 100000,
    rollupOptions: {
      input: 'index.html',
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/chillkit.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
