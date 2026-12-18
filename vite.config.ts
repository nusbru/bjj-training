import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'BJJ Strength & Conditioning',
        short_name: 'BJJ S&C',
        lang: 'pt-PT',
        background_color: '#0c0c10',
        theme_color: '#0c0c10',
        display: 'standalone',
        start_url: '/',
        icons: [192, 512].map((size) => ({
          src: `/icon-${size}.png`,
          sizes: `${size}x${size}`,
          type: 'image/png',
        })),
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,woff2,webp,svg,png,txt}'],
        navigateFallback: '/index.html',
      },
    }),
  ],
})
