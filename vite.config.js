import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Ensures assets load reliably on any static hosting, subpath, or custom domain
  server: {
    port: 5173,
    host: true,
  },
});
