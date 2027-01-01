import { parseApiOrigin } from './src/utils/apiOrigin.ts';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';

const FIREBASE_ORIGINS = [
  'https://identitytoolkit.googleapis.com',
  'https://securetoken.googleapis.com',
];

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_API_BASE_URL', 'VITE_DATA_SOURCE']);
  const isApiMode = env.VITE_DATA_SOURCE === 'api';
  const target = isApiMode ? parseApiOrigin(env.VITE_API_BASE_URL) : null;
  const apiOrigins = isApiMode ? [...FIREBASE_ORIGINS, command === 'build' ? target : null] : [];
  const proxy =
    command === 'serve' && target ? { '^/v1/': { target, changeOrigin: true } } : undefined;
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'api-connect-policy',
        transformIndexHtml(html) {
          return (
            html
              .replace(' __API_ORIGINS__', apiOrigins.map((o) => (o ? ` ${o}` : '')).join(''))
              // Course thumbnails from the API are hosted elsewhere. The demo only uses its own.
              .replace(' __IMAGE_SOURCES__', isApiMode ? ' https:' : '')
          );
        },
      },
    ],
    server: { proxy },
    preview: { proxy: {} },
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  };
});
