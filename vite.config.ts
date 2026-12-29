import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// User site → served at the domain root (mstale007.github.io), so base '/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    // Keep the initial shell light; three / R3F / motion load as separate lazy chunks.
    rollupOptions: {
      input: ['index.html', 'USmasters/index.html'],
      output: {
        // React needs its own chunk: otherwise it lands in r3f and /USmasters has to load three.js.
        manualChunks(id) {
          if (/commonjsHelpers|node_modules\/(react|react-dom|scheduler|zustand|use-sync-external-store)\//.test(id)) return 'react';
          if (/node_modules\/three\//.test(id)) return 'three';
          if (/node_modules\/(@react-three|postprocessing)\//.test(id)) return 'r3f';
          if (/node_modules\/(gsap|framer-motion|lenis)\//.test(id)) return 'motion';
        },
      },
    },
  },
});
