import { test, expect } from '@playwright/test';
import { origin, ready, renderers } from './support/site.mjs';

for (const renderer of renderers) {
    test(`${renderer}: menu, navigation, search and history`, async ({ page }, testInfo) => {
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto(origin(renderer));
        await ready(page);
        await page.evaluate(() => { window.__showcaseNavigationProbe = 'retained'; });

        if (testInfo.project.name === 'mobile') {
            const toggle = page.locator('[data-menu-toggle]');
            await toggle.click();
            await expect(page.locator('#mobile-menu')).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(page.locator('#mobile-menu')).not.toBeVisible();
            await expect(toggle).toBeFocused();
            await toggle.click();
            await page.getByRole('navigation', { name: 'Mobile navigation', exact: true }).getByRole('link', { name: 'Visit', exact: true }).click();
        } else {
            await page.getByRole('navigation', { name: 'Main navigation', exact: true }).getByRole('link', { name: 'Visit', exact: true }).click();
        }
        await expect(page).toHaveURL(new URL('/visit', origin(renderer)).href);
        await ready(page);
        await expect(page.locator('#mobile-menu')).not.toBeVisible();
        if (['inertia', 'headless'].includes(renderer)) {
            expect(await page.evaluate(() => window.__showcaseNavigationProbe), 'Framework link should preserve the document').toBe('retained');
        }
        await page.goBack();
        await expect(page).toHaveURL(new URL('/', origin(renderer)).href);
        await ready(page);

        await page.goto(new URL('/search', origin(renderer)).href);
        await ready(page);
        await page.locator('#search-query').fill('ceramics');
        await page.locator('main form').getByRole('button', { name: 'Search', exact: true }).click();
        await expect(page).toHaveURL(new URL('/search?q=ceramics', origin(renderer)).href);
        await expect(page.getByRole('heading', { name: /results? for “ceramics”/ })).toBeVisible();
        await expect(page.locator('#search-query')).toHaveValue('ceramics');
        await ready(page);
        expect(errors, 'Uncaught browser errors').toEqual([]);
    });
}

for (const renderer of ['inertia', 'headless']) {
    test(`${renderer}: compact mobile menu works before hydration`, async ({ browser, page }, testInfo) => {
        test.skip(testInfo.project.name !== 'mobile', 'The disclosure is for narrow viewports.');
        const context = await browser.newContext({ javaScriptEnabled: false, ignoreHTTPSErrors: true, viewport: page.viewportSize() });
        try {
            const fallback = await context.newPage();
            await fallback.goto(origin(renderer));
            const header = fallback.locator('[data-menu-root]');
            const summary = header.locator('summary');
            await expect(summary).toBeVisible();
            const { height } = await header.boundingBox();

            await page.goto(origin(renderer));
            await expect(page.locator('[data-menu-toggle]')).toBeVisible();
            expect((await page.locator('[data-menu-root]').boundingBox()).height).toBe(height);

            await summary.focus();
            await summary.press('Enter');
            const link = header.getByRole('link', { name: 'Visit', exact: true });
            await expect(link).toBeVisible();
            await link.focus();
            await link.press('Enter');
            await expect(fallback).toHaveURL(new URL('/visit', origin(renderer)).href);
        } finally {
            await context.close();
        }
    });
}
