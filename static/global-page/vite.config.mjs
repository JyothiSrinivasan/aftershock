import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

// Forge hosts this directory at an installation-specific URL. Absolute /assets
// paths would escape that resource, so every generated asset must be relative.
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2022',
  },
});
