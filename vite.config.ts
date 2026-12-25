import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = new URL('.', import.meta.url).pathname;

export default defineConfig(({ command }) => ({
  // Custom domain serves the site from the root URL in production.
  // Keep local development at the root URL for convenience.
  base: '/',
  root: new URL('./react-app', import.meta.url).pathname,
  publicDir: new URL('./public', import.meta.url).pathname,
  plugins: [react()],
  build: {
    outDir: new URL('./dist', import.meta.url).pathname,
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: new URL('./react-app/index.html', import.meta.url).pathname,
        contact: new URL('./react-app/contact.html', import.meta.url).pathname,
        notFound: new URL('./react-app/404.html', import.meta.url).pathname,
        moneyBags: new URL('./react-app/projects/money-bags.html', import.meta.url).pathname,
        securePackager: new URL('./react-app/projects/secure-packager.html', import.meta.url).pathname,
        secretScanner: new URL('./react-app/projects/SecretScannerPy/SecretScanner.html', import.meta.url).pathname,
      },
    },
  },
}));
