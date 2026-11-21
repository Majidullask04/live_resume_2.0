import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    server: {
      port: 3005,
      host: '0.0.0.0',
      strictPort: false,
    },
    plugins: [react(), tailwindcss()],
  };
});
