import { defineConfig } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 0,
  globalSetup: path.resolve(__dirname, 'auth/global-setup.ts'),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    headless: true,
    trace: 'on-first-retry',
    storageState: path.resolve(__dirname, 'auth/storage-state.json')
  }
});
