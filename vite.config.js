import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import legacy from '@vitejs/plugin-legacy';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const port = Number(env.PORT || 6001);

  return {
    plugins: [
      react(),
      // webOS Chromium often fails on Vite's modern type="module" bundles.
      // Legacy-only output avoids blank launches on Cloud Test Lab / older TVs.
      legacy({
        targets: ['Chrome >= 79'],
        renderModernChunks: false,
        modernPolyfills: false,
      }),
    ],
    base: './',
    server: {
      port,
      strictPort: true,
      open: true,
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
    },
  };
});
