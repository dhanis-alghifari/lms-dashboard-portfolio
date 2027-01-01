import { parseApiOrigin } from './src/utils/apiOrigin.ts';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode, command }) => {
  const target = parseApiOrigin(
    loadEnv(mode, process.cwd(), 'VITE_API_BASE_URL').VITE_API_BASE_URL
  );
  const proxy =
    command === 'serve' && target ? { '^/v1/': { target, changeOrigin: true } } : undefined;
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'api-connect-policy',
        transformIndexHtml(html) {
          return html.replace('__API_ORIGIN__', command === 'build' && target ? target : '');
        },
      },
    ],
    server: { proxy },
    preview: { proxy: {} },
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  };
});
