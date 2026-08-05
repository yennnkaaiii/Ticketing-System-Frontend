import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The backend (FastAPI, run by the backend team) does not have CORS enabled
// and we're not allowed to modify it. Vite's dev server proxy solves this
// without any backend change: the browser only ever talks to Vite (same
// origin as the page), and Vite forwards the request to FastAPI server-side,
// where the browser's CORS policy does not apply.
// Every top-level path the backend exposes is proxied here - if the backend
// team adds a new router with a new prefix, add it to this list too.
const BACKEND_ORIGIN = 'http://localhost:8000';
const PROXIED_PATHS = [
  '/auth',
  '/tickets',
  '/comments',
  '/attachments',
  '/users',
  '/dashboard',
  '/notifications',
  '/activity-logs',
];

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    proxy: Object.fromEntries(
      PROXIED_PATHS.map((path) => [path, { target: BACKEND_ORIGIN, changeOrigin: true }])
    ),
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
