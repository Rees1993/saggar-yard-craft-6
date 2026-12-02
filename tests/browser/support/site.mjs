import { execFileSync } from 'node:child_process';
import { expect } from '@playwright/test';

export const renderers = ['twig', 'blade', 'inertia', 'headless'];
export const origin = renderer => process.env[`${renderer.toUpperCase()}_URL`] || `https://${renderer}.saggar-yard-craft-6.ddev.site`;

export function publicRoutes() {
    if (process.env.SHOWCASE_ROUTES) return process.env.SHOWCASE_ROUTES.split(',').map(path => path.trim());
    const output = execFileSync('ddev', ['exec', 'php', 'tests/Fixtures/render-twig-content.php', 'routes'], {
        cwd: new URL('../../../', import.meta.url), encoding: 'utf8', timeout: 60_000,
    });
    const routes = JSON.parse(output);
    if (!Array.isArray(routes) || routes.length < 6 || routes.some(path => typeof path !== 'string' || !path.startsWith('/'))) {
        throw new Error('Route fixture did not return the seeded public route inventory.');
    }
    return [...new Set([...routes, '/search?q=ceramics', '/search?q=no-such-pottery-result', '/search?q=the&page=2'])];
}

export async function ready(page) {
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('[data-menu-root]')).toHaveAttribute('data-menu-ready', '');
    // Eager loading here triggers every lazy image without changing its src/srcset or dimensions.
    await page.locator('img').evaluateAll(images => images.forEach(image => { image.loading = 'eager'; }));
    await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].filter(image => !image.closest('[data-museum-map]')).map(async image => {
            if (!image.complete) await new Promise(resolve => {
                image.addEventListener('load', resolve, { once: true });
                image.addEventListener('error', resolve, { once: true });
            });
            if (image.naturalWidth) await image.decode().catch(() => {});
        }));
        for (const video of document.querySelectorAll('video')) video.pause();
    });
    const broken = await page.locator('img').evaluateAll(images => images
        .filter(image => !image.closest('[data-museum-map]') && (!image.complete || !image.naturalWidth))
        .map(image => image.currentSrc || image.src));
    expect(broken, 'Broken content images').toEqual([]);
    const posters = await page.locator('video[poster]').evaluateAll(videos => Promise.all(videos.map(async video => {
        const image = new Image();
        image.src = video.poster;
        try {
            await image.decode();
            return null;
        } catch {
            return video.poster;
        }
    })));
    expect(posters.filter(Boolean), 'Broken video posters').toEqual([]);
    const fonts = await page.evaluate(() => ['Inter Tight Variable', 'Playfair Display Variable'].map(family => ({
        family, loaded: [...document.fonts].some(font => font.family.replaceAll(/["']/g, '') === family && font.status === 'loaded'),
    })));
    expect(fonts.filter(font => !font.loaded), 'Both local typefaces must load').toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), 'Horizontal page overflow')
        .toBeLessThanOrEqual(page.viewportSize().width);
    await page.evaluate(() => scrollTo(0, 0));
    await page.mouse.move(0, 0);
}

export async function capture(page, path) {
    const controls = await page.locator('video').evaluateAll(videos => videos.map(video => {
        const enabled = video.controls;
        video.controls = false;
        return enabled;
    }));
    try {
        return await page.screenshot({
            path, fullPage: true, animations: 'disabled', caret: 'hide',
            // Only the external tile/embed canvas is masked; map heading, location and link remain compared.
            mask: [page.locator('[data-museum-map]')], maskColor: '#ece2d3',
            style: 'nav[aria-label="Renderer"] { visibility: hidden !important; } *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }',
        });
    } finally {
        await page.locator('video').evaluateAll((videos, enabled) => videos.forEach((video, index) => { video.controls = enabled[index]; }), controls);
    }
}
