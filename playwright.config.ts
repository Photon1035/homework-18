import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    testMatch: '**/*.spec.ts',
    fullyParallel: false,
    forbidOnly: !!process.env.CI,
    retries: 1,
    workers: 1,
    timeout: 60000,
    reporter: 'html',
    use: {
        baseURL: 'https://automationexercise.com',
        trace: 'on-first-retry',
        headless: true,
        screenshot: 'only-on-failure',
        actionTimeout: 15000,
        navigationTimeout: 30000
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        }
    ]
});
