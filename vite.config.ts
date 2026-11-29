import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/motion')) return 'vendor-motion';
          if (id.includes('node_modules/react')) return 'vendor-react';
          if (id.includes('node_modules/zod') || id.includes('node_modules/@radix-ui')) {
            return 'vendor-ui';
          }
          return undefined;
        },
      },
    },
  },
});
