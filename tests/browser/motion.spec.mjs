import { expect, test } from '@playwright/test';
import { origin, renderers } from './support/site.mjs';

const selected = process.env.SHOWCASE_RENDERER;
const cases = selected ? renderers.filter(renderer => renderer === selected) : renderers;

for (const renderer of cases) {
    test(`${renderer}: the hero title stays still through hydration`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        let releaseScripts;
        const scripts = new Promise(resolve => { releaseScripts = resolve; });
        await page.route(/\.m?js(?:\?|$)/, async route => {
            await scripts;
            await route.continue();
        });
        await page.addInitScript(() => {
            window.posterTitleAnimations = [];
            document.addEventListener('animationstart', event => {
                if (event.target.matches('[data-poster] h1')) window.posterTitleAnimations.push(event.animationName);
            });
        });

        const poster = page.locator('[data-poster]');
        const title = poster.getByRole('heading', { level: 1 });
        const intro = poster.locator('.motion-safe\\:animate-poster-in');
        try {
            await page.goto(origin(renderer), { waitUntil: 'commit' });
            await expect(intro).toHaveCSS('animation-name', 'poster-in');
            await expect(title).toBeVisible();
            await expect(title).toHaveCSS('transform', 'none');
        } finally {
            releaseScripts();
        }
        await expect(page.locator('[data-menu-root]')).toHaveAttribute('data-menu-ready', '');
        await expect(title).toHaveCSS('transform', 'none');
        expect(await page.evaluate(() => window.posterTitleAnimations)).toEqual([]);

        await page.emulateMedia({ reducedMotion: 'reduce' });
        await expect(intro).toHaveCSS('animation-name', 'none');
        await expect(title).toBeVisible();
    });

    test(`${renderer}: reduced motion keeps zoom and keyboard panning usable`, async ({ page }) => {
        await page.route('https://tile.openstreetmap.org/**', route => route.fulfill({
            contentType: 'image/png',
            body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aCpgAAAAASUVORK5CYII=', 'base64'),
        }));
        await page.goto(new URL('/visit', origin(renderer)).href);
        const map = page.getByRole('group', { name: 'Interactive map' });
        await page.locator('[data-museum-map]').scrollIntoViewIfNeeded();
        await expect(map).toBeVisible();
        await expect(map).not.toHaveClass(/leaflet-fade-anim/);

        const pane = map.locator('.leaflet-map-pane');
        const initialTransform = await pane.evaluate(el => el.style.transform);
        await map.press('ArrowRight');
        await expect.poll(() => pane.evaluate(el => el.style.transform)).not.toBe(initialTransform);
        await expect(pane).not.toHaveClass(/leaflet-pan-anim/);

        const zoomTile = page.waitForRequest(request => /^https:\/\/tile\.openstreetmap\.org\/16\//.test(request.url()));
        await map.getByRole('button', { name: 'Zoom in' }).click();
        await zoomTile;
        await expect(map).not.toHaveClass(/leaflet-zoom-anim/);
        await expect(page.getByRole('link', { name: 'Get directions on OpenStreetMap' })).toBeVisible();
    });
}
