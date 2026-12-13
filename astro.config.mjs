import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import netlify from '@astrojs/netlify';
import path from 'node:path';

export default defineConfig({
  site: 'https://belgotours.com',

  output: 'static',
  trailingSlash: 'ignore',

  adapter: netlify(),

  // El sitemap oficial es src/pages/sitemap.xml.ts (hand-written,
  // declarado en robots.txt). La integración @astrojs/sitemap se
  // retiró (B06B, 2026-08-22): generaba un sitemap paralelo sin usar
  // en /sitemap-index.xml -> /sitemap-0.xml que incluía rutas /app/*
  // del dashboard privado — ver CURRENT_GATE.md / BACKLOG.md (SEO-006).
  integrations: [
    tailwind()
  ],

  vite: {
    // UX-RESPONSIVE-BOOKING-FIRST-01 — compatibilidad con móviles antiguos:
    // esbuild rebaja la sintaxis JS (p. ej. `||=`, Chrome 85+) y el CSS
    // (p. ej. `inset`, Chrome 87+ / Safari 14.1+) a lo que entienden
    // Chrome/Android WebView 80, Safari 13.1, Firefox 78 y Edge 88.
    // Sin polyfills ni dependencias nuevas.
    build: {
      target: ["es2020", "chrome80", "safari13.1", "firefox78", "edge88"],
      cssTarget: ["chrome80", "safari13.1", "firefox78", "edge88"],
    },
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
  },
});