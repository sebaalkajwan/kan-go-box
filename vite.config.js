import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://87wb1gm3-3000.eun1.devtunnels.ms',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});