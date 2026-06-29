import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',

  testMatch: ['**/*.spec.ts'],

  use: {
    browserName: 'chromium',
    headless: false,
  },
});