import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePluginRadar } from 'vite-plugin-radar';
import Sitemap from 'vite-plugin-sitemap';

const dynamicRoutes = ['about', 'contact'].map((name) => `/${name}`);
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    Sitemap({ hostname: 'https://faited.systems', dynamicRoutes }),
    VitePluginRadar({
      // Google Analytics tag injection
      analytics: {
        id: 'G-CM6F4TH4BD',
        consentDefaults: {
          analytics_storage: 'granted',
          ad_storage: 'denied',
          wait_for_update: 500,
        },
      },
    }),
  ],
});
