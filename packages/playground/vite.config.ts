import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '127.0.0.1',
    port: 3333,
  },
  resolve: {
    alias: {
      '@intuition-bends/crisp-blocks': path.resolve(__dirname, '../community/src'),
    },
  },
});
