import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build runs on a GitHub Pages subpath, a Vercel domain,
// or the client's Nginx/VPS root without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2018', cssCodeSplit: false },
});
