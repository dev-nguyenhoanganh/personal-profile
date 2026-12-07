import { defineConfig } from 'vite';
import path from 'node:path';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Firebase Hosting serves the site from the domain root. The GitHub Pages build
  // sets BASE_PATH=/personal-profile/ because Pages serves it from a sub-folder.
  base: process.env.BASE_PATH || '/',
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  server: { port: Number(process.env.PORT) || 9000 },
});
