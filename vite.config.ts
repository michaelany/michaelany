import {readFileSync} from 'node:fs'
import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import {VitePWA} from 'vite-plugin-pwa'

import COLOR from './src/styles/colors.ts'

const logo = new URL('./src/assets/images/logo.svg', import.meta.url)
const accentColors = JSON.stringify(Object.keys(COLOR.accent))

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    {
      name: 'preloader',
      transformIndexHtml: {
        order: 'pre',
        handler: html =>
          html
            .replace('<!-- preloader-logo -->', () =>
              readFileSync(logo, 'utf8')
            )
            .replaceAll('__BRAND_COLOR__', COLOR.brand)
            .replaceAll('__WHITE_COLOR__', COLOR.white)
            .replaceAll(
              '__GRAPHITE_COLOR__',
              COLOR.palette.dark.background.default
            ),
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,wasm,css,html,glb}'],
        navigateFallbackDenylist: [/^\/.*\.[^/]+$/],
      },
      includeAssets: [
        'assets/logo.svg',
        'assets/safari-pinned-tab.svg',
        'assets/apple-touch-icon.png',
      ],
      manifest: {
        name: 'Michael Any',
        short_name: 'Michael Any',
        description:
          'Personal website of Michael Any, a Frontend Engineer & YouTuber',
        start_url: '/',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: COLOR.white,
        background_color: COLOR.white,
        icons: [
          {
            src: 'assets/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'assets/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
        screenshots: [
          {
            src: 'assets/preview.jpg',
            sizes: '1200x630',
            type: 'image/jpeg',
          },
        ],
      },
    }),
  ],
  server: {
    open: true,
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      styles: '/src/styles',
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @use 'styles/variables' as v with ($accent-colors: ${accentColors});
          @use 'styles/functions' as f;
          @use 'styles/mixins' as m;
        `,
      },
    },
  },
})
