import { writeFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { capture, origin, publicRoutes, ready, renderers } from './support/site.mjs';

for (const route of publicRoutes()) {
    test(`visual parity ${route}`, async ({ page }, testInfo) => {
        let baseline;
        const comparisons = [];
        for (const renderer of renderers) {
            const response = await page.goto(new URL(route, origin(renderer)).href, { waitUntil: 'domcontentloaded' });
            expect(response.status(), `${renderer} ${route} HTTP status`).toBe(200);
            expect(new URL(page.url()).origin).toBe(new URL(origin(renderer)).origin);
            await ready(page);
            const file = testInfo.outputPath(`${renderer}.png`);
            const pixels = await capture(page, file);
            if (renderer === 'twig') {
                baseline = PNG.sync.read(pixels);
                continue;
            }
            const actual = PNG.sync.read(pixels);
            const dimensionsMatch = actual.width === baseline.width && actual.height === baseline.height;
            const width = Math.max(actual.width, baseline.width);
            const height = Math.max(actual.height, baseline.height);
            const expectedCanvas = new PNG({ width, height });
            const actualCanvas = new PNG({ width, height });
            PNG.bitblt(baseline, expectedCanvas, 0, 0, baseline.width, baseline.height, 0, 0);
            PNG.bitblt(actual, actualCanvas, 0, 0, actual.width, actual.height, 0, 0);
            const diff = new PNG({ width, height });
            const changedPixels = pixelmatch(expectedCanvas.data, actualCanvas.data, diff.data, width, height, {
                threshold: 0.1, includeAA: false,
            });
            comparisons.push({ renderer, route, viewport: testInfo.project.name, changedPixels, dimensionsMatch,
                expected: [baseline.width, baseline.height], actual: [actual.width, actual.height] });
            if (!dimensionsMatch || changedPixels > 32) {
                const diffPath = testInfo.outputPath(`${renderer}-diff.png`);
                await writeFile(diffPath, PNG.sync.write(diff));
                await testInfo.attach(`${renderer} expected (Twig)`, { path: testInfo.outputPath('twig.png'), contentType: 'image/png' });
                await testInfo.attach(`${renderer} actual`, { path: file, contentType: 'image/png' });
                await testInfo.attach(`${renderer} diff`, { path: diffPath, contentType: 'image/png' });
            }
            expect.soft(dimensionsMatch, `${renderer} ${route}: full-page dimensions`).toBe(true);
            expect.soft(changedPixels, `${renderer} ${route}: changed pixels (maximum 32)`).toBeLessThanOrEqual(32);
        }
        const measurements = testInfo.outputPath('comparison.json');
        await writeFile(measurements, JSON.stringify(comparisons, null, 2));
        await testInfo.attach('comparison measurements', { path: measurements, contentType: 'application/json' });
    });
}
