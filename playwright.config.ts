import { defineConfig } from '@playwright/test'

const deployedURL = process.env.PLAYWRIGHT_BASE_URL
const previewURL = 'http://localhost:4174/'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  timeout: 45000,
  fullyParallel: true,
  workers: 3,
  expect: { timeout: 5000 },
  use: {
    actionTimeout: 6000,
    baseURL: deployedURL || previewURL,
    viewport: { width: 390, height: 844 },
    locale: 'pt-PT',
    timezoneId: 'Europe/Lisbon',
    hasTouch: true,
    isMobile: true,
    screenshot: 'only-on-failure',
  },
  webServer: deployedURL
    ? undefined
    : {
        command: 'npm run preview -- --port 4174 --strictPort',
        url: previewURL,
        reuseExistingServer: false,
      },
})
