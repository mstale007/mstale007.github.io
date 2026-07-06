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
      output: {
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei', '@react-three/postprocessing', 'postprocessing'],
          motion: ['gsap', 'framer-motion', 'lenis'],
        },
      },
    },
  },
});
