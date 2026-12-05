import { defineConfig } from 'vite';
import path from 'node:path';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /personal-profile/
  base: '/personal-profile/',
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  server: { port: Number(process.env.PORT) || 9000 },
});
