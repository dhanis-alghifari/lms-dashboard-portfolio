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
    command === 'serve' && target
      ? { '/v1': { target, changeOrigin: true, headers: { Origin: target, Referer: target } } }
      : undefined;
  return {
    envPrefix: isApiMode ? 'VITE_' : 'VITE_DATA_SOURCE',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'api-connect-policy',
        transformIndexHtml(html) {
          return html
            .replace(' __API_ORIGINS__', apiOrigins.map((o) => (o ? ` ${o}` : '')).join(''))
            .replace(' __IMAGE_SOURCES__', isApiMode ? ' https:' : '');
        },
      },
    ],
    server: { proxy },
    preview: { proxy: {} },
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  };
});
