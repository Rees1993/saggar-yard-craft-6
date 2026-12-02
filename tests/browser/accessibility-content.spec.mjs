import { test, expect } from '@playwright/test';
import { origin, renderers } from './support/site.mjs';

const selected = process.env.SHOWCASE_RENDERER;
const cases = selected ? renderers.filter(renderer => renderer === selected) : renderers;

for (const renderer of cases) {
    test(`${renderer}: Liquid Light has playable captioned and audio-described editions`, async ({ page }) => {
        await page.goto(new URL('/exhibitions/liquid-light', origin(renderer)).href);
        const film = page.locator('video').filter({ has: page.locator('source[src$="/film.mp4"]') });
        const described = page.locator('video').filter({ has: page.locator('source[src$="/film-audio-described.mp4"]') });
        const editions = [film, described];

        await expect(film).toHaveAttribute('aria-label', 'How a wine glass is made');
        await expect(described).toBeHidden();
        const disclosure = page.getByText('Play the audio-described version', { exact: true });
        await disclosure.focus();
        await page.keyboard.press('Enter');
        await expect(described).toBeVisible();

        for (const video of editions) {
            await expect(video.locator('track')).toHaveAttribute('kind', 'captions');
            const metadata = await video.evaluate(async (element) => {
                const track = element.querySelector('track');
                const ready = new Promise((resolve, reject) => {
                    track.addEventListener('load', resolve, { once: true });
                    track.addEventListener('error', reject, { once: true });
                    if (track.readyState === 2) resolve();
                });
                element.preload = 'metadata';
                element.load();
                track.track.mode = 'hidden';
                await ready;
                if (element.readyState === 0) {
                    await new Promise((resolve, reject) => {
                        element.addEventListener('loadedmetadata', resolve, { once: true });
                        element.addEventListener('error', reject, { once: true });
                    });
                }
                element.muted = true;
                await element.play();
                element.pause();
                return { duration: element.duration, cueCount: track.track.cues.length };
            });
            expect(metadata.duration).toBeGreaterThan(218);
            expect(metadata.cueCount).toBeGreaterThan(5);
        }

        await page.getByRole('link', { name: 'Read the descriptive transcript' }).click();
        await expect(page.getByRole('heading', { level: 1, name: 'How a wine glass is made' })).toBeVisible();
        await expect(page.locator('main time')).toHaveCount(22);
    });

    test(`${renderer}: the map has solid contrast and a directions fallback`, async ({ page, browser }) => {
        const visit = new URL('/visit', origin(renderer)).href;
        await page.goto(visit);
        const directions = page.getByRole('link', { name: 'Get directions on OpenStreetMap' });
        expect(await page.locator('[data-museum-map]').evaluate(element => element.offsetHeight)).toBe(420);
        await directions.scrollIntoViewIfNeeded();
        const map = page.getByRole('group', { name: 'Interactive map' });
        await expect(map).toBeVisible();
        const attribution = map.locator('.leaflet-control-attribution');
        await expect(attribution).toHaveCSS('background-color', 'rgb(246, 240, 230)');
        await expect(attribution.getByRole('link', { name: 'OpenStreetMap' })).toHaveCSS('color', 'rgb(42, 28, 21)');
        await expect(attribution.getByRole('link', { name: 'Leaflet' })).toHaveCSS('color', 'rgb(42, 28, 21)');
        const zoom = map.getByRole('button', { name: 'Zoom in' });
        await expect(zoom).toHaveCSS('background-color', 'rgb(246, 240, 230)');
        await expect(zoom).toHaveCSS('color', 'rgb(42, 28, 21)');

        const fallback = await browser.newContext({ javaScriptEnabled: false, ignoreHTTPSErrors: true });
        try {
            const staticPage = await fallback.newPage();
            await staticPage.goto(visit);
            await expect(staticPage.getByText('The Saggar Yard, Saggar Lane, Stoke-on-Trent', { exact: true }).first()).toBeVisible();
            await expect(staticPage.getByRole('link', { name: 'Get directions on OpenStreetMap' })).toBeVisible();
            await expect(staticPage.locator('[data-museum-map] iframe')).toHaveCount(0);
        } finally {
            await fallback.close();
        }
    });
}
