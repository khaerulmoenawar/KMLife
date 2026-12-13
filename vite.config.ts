import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
    cors: true,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('framer-motion')) return 'motion';
          if (id.includes('@supabase')) return 'supabase';
          if (id.includes('/src/life/')) return 'life-sandbox';
          if (id.includes('/src/components/minigames/')) return 'life-minigames';
          if (id.includes('/src/components/life/')) return 'life-ui';
          if (id.includes('/src/data/stories/')) return 'story-chapters';
          if (id.includes('/src/data/sideMissions/')) return 'story-missions';
          if (id.includes('/src/data/')) return 'story-library';
          return undefined;
        },
      },
    },
  },
});
