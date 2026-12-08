import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Morse Code Translator',
        short_name: 'Morse Translator',
        description: 'Translate text and International Morse code.',
        theme_color: '#111315',
        background_color: '#111315',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,svg,ico,png,woff2}'],
        navigateFallback: 'index.html'
      }
    })
  ]
});
