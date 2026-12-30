import { defineConfig } from 'vite';

export default defineConfig({
  base: '/yash-baid-portfolio/',
  build: {
    target: 'es2020',
    outDir: 'dist',
    emptyOutDir: true
  }
});
