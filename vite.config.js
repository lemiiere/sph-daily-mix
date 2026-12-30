import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Inline optimized editorial illustrations cleanly so previews never hit proxy 403s on tab switch
    assetsInlineLimit: 300000,
  },
});
