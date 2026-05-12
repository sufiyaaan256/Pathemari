import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico'],
      manifest: {
        name: 'Pathemari',
        short_name: 'Pathemari',
        description: 'Gulf Malayali Pulse — your essential daily dashboard',
        theme_color: '#0d4a2f',
        background_color: '#0d4a2f',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        navigateFallbackDenylist: [/^\/sitemap\.xml$/, /^\/robots\.txt$/, /^\/google.*\.html$/],
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,webmanifest,jpg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.exchangerate-api\.com/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'exchange-rate-cache',
              expiration: { maxAgeSeconds: 3600 }
            }
          },
          {
            urlPattern: /^https:\/\/api\.openweathermap\.org/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'weather-cache',
              expiration: { maxAgeSeconds: 1800 }
            }
          },
          {
            urlPattern: /^https:\/\/api\.gold-api\.com/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'gold-cache',
              expiration: { maxAgeSeconds: 3600 }
            }
          }
        ]
      },
      devOptions: {
        enabled: true,
        type: 'module'
      }
    })
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
})
