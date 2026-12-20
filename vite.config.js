import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// Le jeu est publié sur https://garmann31-bot.github.io/ile-aux-couleurs/
export default defineConfig({
  base: '/ile-aux-couleurs/',
  plugins: [
    VitePWA({
      // La tablette télécharge les nouvelles versions toute seule, à la prochaine connexion.
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'icone.svg'],
      manifest: {
        name: "L'île aux couleurs",
        short_name: 'Île aux couleurs',
        description: "Un jeu d'énigmes pour redonner ses couleurs à une île, avec l'aide d'un axolotl.",
        lang: 'fr',
        start_url: '.',
        scope: '.',
        display: 'fullscreen',
        orientation: 'landscape',
        background_color: '#bfe6f5',
        theme_color: '#7cc6e4',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Tout le jeu est gardé sur la tablette, y compris les sons à venir.
        globPatterns: ['**/*.{js,css,html,svg,png,ico,mp3,ogg,woff2}'],
      },
    }),
  ],
});
