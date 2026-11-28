/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Plugin } from 'vite';

/**
 * Set SITE_URL (e.g. https://girish.dev) at build time to emit a canonical link,
 * absolute Open Graph URLs, sitemap.xml and a Sitemap line in robots.txt.
 * Without it, these are omitted rather than pointing at a placeholder domain.
 */
function siteUrlPlugin(): Plugin {
  const site = process.env.SITE_URL?.replace(/\/$/, '');
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      if (!site) return html.replace('<!--canonical-->', '');
      return html
        .replace('<!--canonical-->', `<link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />`)
        .replace('content="/og-image.png"', `content="${site}/og-image.png"`);
    },
    generateBundle() {
      if (!site) return;
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900, // the lazily loaded three.js chunk is ~870 kB raw / ~230 kB gzip (desktop only)
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (/node_modules\/(three|@react-three|react-reconciler|scheduler|its-fine|zustand|suspend-react|react-use-measure|use-sync-external-store)/.test(id)) return 'three';
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion')) return 'motion';
          if (/node_modules\/(react|react-dom)\//.test(id)) return 'react';
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
