import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function normalizeBase(raw: string | undefined): string {
  if (!raw || raw === '/') return '/';
  const withSlash = raw.endsWith('/') ? raw : `${raw}/`;
  return withSlash.startsWith('/') ? withSlash : `/${withSlash}`;
}

// Set VITE_BASE_PATH=/your-repo/ for GitHub Pages (see .github/workflows).
const base = normalizeBase(process.env.VITE_BASE_PATH);

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
