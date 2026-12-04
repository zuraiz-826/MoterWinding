import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { getSiteConfig } from './site.config.mjs';

export default defineConfig(({ mode }) => {
  // Load non-VITE_ variables from .env files too, while letting real process
  // environment variables (Vercel) take precedence.
  const fileEnv = loadEnv(mode, process.cwd(), '');
  const site = getSiteConfig({ ...fileEnv, ...process.env });

  return {
    plugins: [react()],
    define: {
      // Replaced at build time in both the client and prerender bundles.
      __SITE_URL__: JSON.stringify(site.siteUrl),
      __NOINDEX__: JSON.stringify(site.noindex),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
  };
});
