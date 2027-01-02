import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after } from 'node:test';
import { createServer } from 'vite';

process.env.VITE_DATA_SOURCE = '';

const server = await createServer({
  appType: 'custom',
  cacheDir: join(tmpdir(), `lms-unit-tests-${process.pid}`),
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});

after(() => server.close());

export function loadAppModule(path: string) {
  return server.ssrLoadModule(path);
}
