import { test, expect } from '@playwright/test';
import { origin, ready, renderers } from './support/site.mjs';

for (const renderer of renderers) {
    test(`${renderer}: contact demo validates and stays local`, async ({ page }) => {
        await page.goto(new URL('/contact', origin(renderer)).href, { waitUntil: 'domcontentloaded' });
        await ready(page);
        const form = page.locator('form[data-demo-contact]');
        const toast = form.locator('[data-demo-toast]');
        const status = form.getByRole('status');
        const send = form.getByRole('button', { name: 'Try demo', exact: true });
        await expect(form.locator('fieldset')).not.toHaveAttribute('disabled');
        await expect(toast).toBeHidden();
        await expect(status).toBeVisible();
        await expect(status).toBeEmpty();
        await expect(form.locator('[name]')).toHaveCount(0);
        await expect(send).toHaveAttribute('type', 'button');
        const requests = [];
        page.on('request', request => {
            if (request.isNavigationRequest() || request.method() !== 'GET' || ['fetch', 'xhr'].includes(request.resourceType())) {
                requests.push(`${request.method()} ${request.url()}`);
            }
        });
        const initialURL = page.url();
        await send.click();
        expect(await form.locator('#contact-name').evaluate(input => input.validity.valueMissing)).toBe(true);
        await expect(form.locator('#contact-name')).toBeFocused();
        await expect(toast).toBeHidden();
        await form.locator('#contact-name').fill('Browser demo');
        await form.locator('#contact-email').fill('invalid-email');
        await form.locator('#contact-message').fill('This is a local browser test.');
        await send.click();
        expect(await form.locator('#contact-email').evaluate(input => input.validity.typeMismatch)).toBe(true);
        await expect(form.locator('#contact-email')).toBeFocused();
        await expect(toast).toBeHidden();
        await form.locator('#contact-email').fill('demo@example.test');
        await send.click();
        await expect(toast).toBeVisible();
        await expect(status).toHaveText('Demo complete. Your message wasn’t sent or saved.');
        await expect(toast.locator('[data-demo-feedback]')).toHaveText(await status.textContent());
        await form.locator('[data-demo-dismiss]').click();
        await expect(toast).toBeHidden();
        await expect(status).toBeEmpty();
        await expect(send).toBeFocused();
        await form.locator('#contact-name').focus();
        await page.keyboard.press('Enter');
        // A button-only form may suppress implicit submit; either way it must stay local.
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        expect(page.url()).toBe(initialURL);
        expect(requests, 'Contact demo must not navigate or submit a request').toEqual([]);
    });

    test(`${renderer}: contact demo stays disabled without JavaScript`, async ({ browser }) => {
        const context = await browser.newContext({ javaScriptEnabled: false, ignoreHTTPSErrors: true });
        const page = await context.newPage();
        try {
            const response = await page.goto(new URL('/contact', origin(renderer)).href, { waitUntil: 'domcontentloaded' });
            expect(response.status()).toBe(200);
            const form = page.locator('form[data-demo-contact]');
            await expect(form.locator('fieldset')).toHaveAttribute('disabled', '');
            await expect(form.locator('#contact-name')).toBeDisabled();
            await expect(form.getByRole('button', { name: 'Try demo', exact: true })).toBeDisabled();
            // Playwright's text matcher intentionally skips noscript contents.
            expect(await form.locator('noscript').evaluate(node => node.textContent)).toContain('Enable JavaScript');
        } finally {
            await context.close();
        }
    });
}
