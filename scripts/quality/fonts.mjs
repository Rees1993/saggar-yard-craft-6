import { chromium } from '@playwright/test';
import { assertBuiltAssets, hasDevelopmentAssets } from './runtime.mjs';
import { writeFile } from 'node:fs/promises';

const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-certificate-errors'] });
const report = { generatedAt: new Date().toISOString(), mode: 'built', browser: browser.version(), renderers: [] };
try {
    for (const renderer of ['twig', 'blade', 'inertia', 'headless']) {
        const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 } });
        const page = await context.newPage();
        const requests = [];
        const warnings = [];
        page.on('request', (request) => {
            if (/inter-tight[^/]*\.woff2/.test(request.url())) requests.push(request.url());
        });
        page.on('console', (message) => {
            if (/preload|credentials|crossorigin/i.test(message.text())) warnings.push(message.text());
        });
        const url = process.env[`AUDIT_${renderer.toUpperCase()}_URL`] ?? `https://${renderer}.saggar-yard-craft-6.ddev.site`;
        const response = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
        await page.evaluate(() => document.fonts.ready);
        // Chromium reports an unused-preload warning after the load event.
        await page.waitForTimeout(5000);
        const state = await page.evaluate(() => ({
            preload: [...document.querySelectorAll('link[rel="preload"][as="font"]')].filter((link) => /inter-tight/.test(link.href)).map((link) => ({ href: link.href, type: link.type, crossOrigin: link.crossOrigin })),
            resources: performance.getEntriesByType('resource').filter((entry) => /inter-tight[^/]*\.woff2/.test(entry.name)).map((entry) => ({ url: entry.name, initiatorType: entry.initiatorType, decodedBodySize: entry.decodedBodySize })),
            fontFaces: [...document.fonts].filter((font) => /Inter Tight/.test(font.family)).map((font) => ({ family: font.family, status: font.status })),
            fontUsable: document.fonts.check('650 16px "Inter Tight Variable"'),
            resourceUrls: performance.getEntriesByType('resource').map(resource => resource.name),
        }));
        const { resourceUrls, ...fontState } = state;
        assertBuiltAssets(resourceUrls);
        const devAssets = hasDevelopmentAssets(resourceUrls);
        const httpStatus = response.status();
        const passed = httpStatus === 200 && !devAssets && state.preload.length === 1 && state.preload[0].crossOrigin === 'anonymous' && state.preload[0].type === 'font/woff2' && requests.length === 1 && state.resources.length === 1 && state.resources[0].initiatorType === 'link' && state.fontUsable && state.fontFaces.some((font) => font.status === 'loaded') && warnings.length === 0;
        report.renderers.push({ renderer, url, httpStatus, ...fontState, devAssets, requests, warnings, passed });
        console.log(`${renderer}: ${passed ? 'PASS' : 'FAIL'}`);
        await context.close();
    }
} finally { await browser.close(); }
await writeFile('docs/phase6-fonts.json', `${JSON.stringify(report, null, 2)}\n`);
if (report.renderers.some((renderer) => !renderer.passed)) process.exitCode = 1;
