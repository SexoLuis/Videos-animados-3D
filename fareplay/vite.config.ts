import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `vite build --mode artifact` produces one self-contained HTML file (demo mode) for sharing.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'artifact' ? [viteSingleFile()] : [])],
  build: mode === 'artifact' ? { outDir: 'dist-artifact', copyPublicDir: false } : {},
  server: { port: 5173 },
  preview: { port: 4173 },
  test: { environment: 'node' },
}) as never);
