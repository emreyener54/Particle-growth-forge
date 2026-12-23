import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // This machine only: a preview is not a public server.
  server: { host: '127.0.0.1', port: 8094 },
  preview: { host: '127.0.0.1', port: 8094 },
});
