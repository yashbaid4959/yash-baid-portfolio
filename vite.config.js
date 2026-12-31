import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: '/yash-baid-portfolio/',
  build: {
    target: 'es2020',
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        about: resolve(__dirname, 'about.html'),
        leadership: resolve(__dirname, 'leadership.html'),
        work: resolve(__dirname, 'work.html'),
        technology: resolve(__dirname, 'technology.html'),
        commerce: resolve(__dirname, 'case-studies/commerce.html'),
        measurement: resolve(__dirname, 'case-studies/measurement.html'),
        retailGrowth: resolve(__dirname, 'case-studies/retail-growth.html'),
        premiumDemand: resolve(__dirname, 'case-studies/premium-demand.html'),
        performanceRecovery: resolve(__dirname, 'case-studies/performance-recovery.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
});
