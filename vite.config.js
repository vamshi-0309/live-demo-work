import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        services: resolve(__dirname, 'services.html'),
        demo: resolve(__dirname, 'demo.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
      },
    },
  },
});
