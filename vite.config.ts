import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@mui/icons-material')) return 'mui-icons';
            if (id.includes('@mui/') || id.includes('@emotion/')) return 'mui';
            return 'vendor';
          }
        },
      },
    },
  },
});
