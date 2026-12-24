import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work from any GitHub Pages path (user or project site).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('/components/icons/') || id.includes('/components/illustrations/')) return 'icons';
          if (id.includes('/features/queries/logic')) return 'queries-logic';
          if (id.includes('/features/queries/sections/')) return 'queries-sections';
        },
      },
    },
  },
});
