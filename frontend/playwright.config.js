import { defineConfig } from '@playwright/test';

export default defineConfig({
  testMatch: 'festival.spec.js',
  use: {
    baseURL: 'http://127.0.0.1:5192/fest_aarohan/',
    channel: 'chrome',
    reducedMotion: 'reduce'
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5192 --strictPort',
    url: 'http://127.0.0.1:5192/fest_aarohan/'
  }
});
