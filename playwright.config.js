// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: 1, // Run sequentially to make it easier to watch
    reporter: 'html',
    use: {
        baseURL: 'http://localhost:5173',
        trace: 'on-first-retry',
        headless: false, // Force headed mode
        viewport: { width: 1000, height: 700 }, // Set viewport size
        launchOptions: {
            slowMo: 1000, // Slow down by 1 second per operation
            args: ['--window-size=1000,700', '--window-position=200,100'], // Set window size and position
        },
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
    webServer: {
        command: 'npm run dev',
        url: 'http://localhost:5173',
        reuseExistingServer: !process.env.CI,
    },
});
