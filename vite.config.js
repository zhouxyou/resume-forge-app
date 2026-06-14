import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_LEMONSQUEEZY_URL': JSON.stringify(
      process.env.VITE_LEMONSQUEEZY_URL || 'https://your-store.lemonsqueezy.com/checkout'
    ),
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-mui': [
            '@mui/material',
            '@mui/icons-material',
            '@emotion/react',
            '@emotion/styled',
          ],
          'vendor-pdf': ['html2canvas', 'jspdf'],
          'vendor-i18n': ['i18next', 'react-i18next'],
        },
      },
    },
  },
});
