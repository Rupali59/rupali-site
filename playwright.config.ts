import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  reporter: 'list',
  use: { baseURL: 'http://localhost:3040' },
  webServer: {
    command: 'npm run build && npx astro preview --port 3040 --ignore-lock',
    url: 'http://localhost:3040',
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
