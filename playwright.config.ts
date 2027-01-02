import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const BUILD_DIR = 'node_modules/.cache/e2e-build';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1440, height: 1000 },
    timezoneId: 'Asia/Jakarta',
    actionTimeout: 10_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `pnpm exec vite build --outDir ${BUILD_DIR} && pnpm exec vite preview --outDir ${BUILD_DIR} --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    env: { VITE_DATA_SOURCE: 'demo' },
  },
});
