import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = new URL('.', import.meta.url).pathname;

export default defineConfig(({ command }) => ({
  // GitHub Pages hosts this repository at /SuttonB-000/.
  // Keep local development at the root URL for convenience.
  base: command === 'build' ? '/SuttonB-000/' : '/',
  root: new URL('./react-app', import.meta.url).pathname,
  publicDir: new URL('./public', import.meta.url).pathname,
  plugins: [react()],
  build: {
    outDir: new URL('./dist', import.meta.url).pathname,
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: new URL('./react-app/index.html', import.meta.url).pathname,
        notFound: new URL('./react-app/404.html', import.meta.url).pathname,
        moneyBags: new URL('./react-app/projects/money-bags.html', import.meta.url).pathname,
        securePackager: new URL('./react-app/projects/secure-packager.html', import.meta.url).pathname,
        secretScanner: new URL('./react-app/projects/SecretScannerPy/SecretScanner.html', import.meta.url).pathname,
      },
    },
  },
}));
