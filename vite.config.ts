import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { seoPlugin } from './vite-plugin-seo.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin()],
  build: {
    // The 3D scene (three.js) is one lazy chunk of ~880 kB that loads after first paint, on GPUs only.
    chunkSizeWarningLimit: 1000,
    // Never inline fonts as data: URIs (keeps the Content-Security-Policy strict: font-src 'self').
    assetsInlineLimit: (file) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
});
