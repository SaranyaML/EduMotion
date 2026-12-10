import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true, // lets phones on the same Wi-Fi open the dev site
  },
  build: {
    // Pages load on demand. The largest chunk is three.js for the homepage 3D scene (~530 kB), which is
    // lazy-loaded after the page renders, so the warning threshold sits just above it.
    chunkSizeWarningLimit: 560,
  },
});
