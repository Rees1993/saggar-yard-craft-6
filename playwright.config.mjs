import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests/browser',
    timeout: 120_000,
    expect: { timeout: 15_000 },
    fullyParallel: false,
    workers: 1,
    retries: 0,
    outputDir: './test-results',
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        browserName: 'chromium',
        launchOptions: process.env.CHROME_EXECUTABLE_PATH
            ? { executablePath: process.env.CHROME_EXECUTABLE_PATH }
            : { channel: 'chrome' },
        ignoreHTTPSErrors: true,
        locale: 'en-GB',
        timezoneId: 'Europe/London',
        colorScheme: 'light',
        reducedMotion: 'reduce',
        deviceScaleFactor: 1,
        serviceWorkers: 'block',
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
    },
    projects: [
        { name: 'desktop', use: { viewport: { width: 1440, height: 1000 } } },
        { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    ],
});
