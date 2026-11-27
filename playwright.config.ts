import { defineConfig, devices } from '@playwright/test';

const live = process.env.BASE_URL;
const baseURL = live ?? 'http://localhost:4392/hassan-mekouar-website-concept/';
const exe = process.env.PW_CHROMIUM;

export default defineConfig({
  testDir: 'tests',
  timeout: 45_000,
  fullyParallel: true,
  workers: live ? 3 : 4,
  retries: live ? 1 : 0,
  reporter: [['list']],
  use: { baseURL, trace: 'off', locale: 'fr-FR', launchOptions: exe ? { executablePath: exe } : {} },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: live
    ? undefined
    : { command: 'node tools/serve.mjs', url: baseURL, reuseExistingServer: true, timeout: 20_000 },
});
