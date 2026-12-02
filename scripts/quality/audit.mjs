import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { gzipSync } from 'node:zlib';
import { dirname } from 'node:path';
import { assertBuiltAssets, hasDevelopmentAssets } from './runtime.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// No browser download, shared CDP connection, CMS mutations or daemon changes.
const mode = process.env.AUDIT_MODE ?? 'built';
const output = process.env.AUDIT_OUTPUT ?? 'docs/phase6-metrics.json';
const names = (process.env.AUDIT_RENDERERS ?? 'twig,blade,inertia,headless').split(',');
const samples = Number(process.env.AUDIT_SAMPLES ?? 3);
const sections = (process.env.AUDIT_SECTIONS ?? 'performance,accessibility,keyboard').split(',');
const routes = (process.env.AUDIT_ROUTES ?? '/,/exhibitions,/exhibitions/fire-and-form,/visit,/search?q=ceramics,/contact').split(',');
const notFoundRoute = process.env.AUDIT_NOT_FOUND_ROUTE;
if (notFoundRoute) routes.push(notFoundRoute);
const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'];
if (process.env.AUDIT_BEST_PRACTICES === '1') axeTags.push('best-practice');
const packageVersion = async (name) => JSON.parse(await readFile(new URL(`../../node_modules/${name}/package.json`, import.meta.url), 'utf8')).version;
const toolVersions = { playwright: await packageVersion('@playwright/test'), axePlaywright: await packageVersion('@axe-core/playwright') };
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-certificate-errors'] });
const report = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    evidence: 'local-lab',
    mode,
    conditions: {
        browser: browser.version(), ...toolVersions,
        viewport: { width: 390, height: 844 }, locale: 'en-GB', timezone: 'Europe/London',
        cpuSlowdown: 4, latencyMs: 150, downloadBitsPerSecond: 1600000, uploadBitsPerSecond: 750000,
        cache: 'fresh browser context for each performance sample, one context per renderer for page scans; application/OS caches warm', samples,
        state: 'anonymous, normal motion, no consent or experiment state',
        fieldData: 'Unavailable: local development domains; no RUM installed.',
        sizes: 'HTML raw and gzip are body bytes and locally gzip-compressed bytes. Resource decoded/encoded sizes use browser Resource Timing; cross-origin resources without Timing-Allow-Origin may be zero. Not an on-wire total.',
        metrics: 'LCP/CLS observed for 3 seconds after load; longTaskBlockingMs sums long-task duration over 50ms in that window, not Lighthouse TBT. Menu/navigation timings include browser automation and are not INP.',
    },
    renderers: {},
    accessibility: { engine: 'axe-core', tags: axeTags, pages: [], keyboard: [], reflow: [], images: [] },
    errors: [],
};
const summary = (values) => {
    const ordered = values.filter(Number.isFinite).sort((a, b) => a - b);
    if (!ordered.length) return null;
    return { median: +ordered[Math.floor(ordered.length / 2)].toFixed(4), min: +ordered[0].toFixed(4), max: +ordered.at(-1).toFixed(4) };
};
async function contextFor(viewport = report.conditions.viewport, throttled = false) {
    const context = await browser.newContext({ ignoreHTTPSErrors: true, viewport, locale: 'en-GB', timezoneId: 'Europe/London', colorScheme: 'light', deviceScaleFactor: 1, serviceWorkers: 'block' });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    page.setDefaultNavigationTimeout(45000);
    if (throttled) {
        const cdp = await context.newCDPSession(page);
        await cdp.send('Network.enable');
        await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
        await cdp.send('Network.emulateNetworkConditions', {
            offline: false, latency: 150, downloadThroughput: 1600000 / 8, uploadThroughput: 750000 / 8,
        });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    }
    return { context, page };
}
async function settle(page) {
    await page.locator('main h1').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(3000);
}
async function assertBuiltPage(page) {
    if (mode !== 'built') return;

    const resourceUrls = await page.evaluate(() => performance.getEntriesByType('resource').map(({ name }) => name));
    assertBuiltAssets(resourceUrls);
}
async function performanceSample(url) {
    const { context, page } = await contextFor(undefined, true);
    try {
        await page.addInitScript(() => {
            window.__quality = { lcp: null, cls: 0, longTaskBlocking: 0 };
            let sessionValue = 0, sessionStart = 0, lastShift = 0;
            new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) window.__quality.lcp = entry.startTime;
            }).observe({ type: 'largest-contentful-paint', buffered: true });
            new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.hadRecentInput) continue;
                    if (entry.startTime - lastShift > 1000 || entry.startTime - sessionStart > 5000) {
                        sessionStart = entry.startTime;
                        sessionValue = 0;
                    }
                    sessionValue += entry.value;
                    lastShift = entry.startTime;
                    window.__quality.cls = Math.max(window.__quality.cls, sessionValue);
                }
            }).observe({ type: 'layout-shift', buffered: true });
            new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) window.__quality.longTaskBlocking += Math.max(0, entry.duration - 50);
            }).observe({ type: 'longtask', buffered: true });
        });
        const response = await page.goto(url, { waitUntil: 'load', timeout: 90000 });
        if (!response?.ok()) throw new Error(`Home returned ${response?.status()}`);
        const body = await response.body();
        await settle(page);
        const metrics = await page.evaluate(() => {
            const nav = performance.getEntriesByType('navigation')[0];
            const resources = performance.getEntriesByType('resource');
            return {
                resourceUrls: resources.map(resource => resource.name),
                ttfbMs: nav.responseStart - nav.requestStart,
                domContentLoadedMs: nav.domContentLoadedEventEnd,
                loadMs: nav.loadEventEnd,
                lcpMs: window.__quality.lcp,
                cls: window.__quality.cls,
                longTaskBlockingMs: window.__quality.longTaskBlocking,
                resourceBytes: {
                    decoded: resources.reduce((sum, item) => sum + item.decodedBodySize, 0),
                    encoded: resources.reduce((sum, item) => sum + item.encodedBodySize, 0),
                    jsDecoded: resources.filter((item) => /\.m?js(?:\?|$)/.test(item.name)).reduce((sum, item) => sum + item.decodedBodySize, 0),
                    cssDecoded: resources.filter((item) => /\.css(?:\?|$)/.test(item.name)).reduce((sum, item) => sum + item.decodedBodySize, 0),
                    timingEntries: resources.length,
                },
            };
        });
        const { resourceUrls, ...measurements } = metrics;
        const dev = hasDevelopmentAssets(resourceUrls);
        if (mode === 'built') assertBuiltAssets(resourceUrls);
        return { ...measurements, httpStatus: response.status(), htmlBytes: { raw: body.length, gzip: gzipSync(body).length }, devAssets: dev };
    } finally { await context.close(); }
}
async function recordAxe(page, renderer, route, state) {
    const axe = await new AxeBuilder({ page }).withTags(axeTags).analyze();
    if (axe.violations.length) console.log(`${renderer} ${route} (${state}): ${axe.violations.map(({ id }) => id).join(', ')}`);
    report.accessibility.pages.push({
        renderer,
        route,
        state,
        violations: axe.violations.map(({ id, impact, description, helpUrl, nodes }) => ({
            id, impact, description, helpUrl,
            nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
        })),
        incomplete: axe.incomplete.map(({ id, nodes }) => ({
            id,
            nodeCount: nodes.length,
            targets: nodes.map(({ target }) => target),
        })),
    });
}
async function accessiblePage(page, renderer, base, route) {
    await page.setViewportSize(report.conditions.viewport);
    const response = await page.goto(new URL(route, base).href, { waitUntil: 'domcontentloaded', timeout: 45000 });
    const expectedStatus = route === notFoundRoute ? 404 : 200;
    if (response?.status() !== expectedStatus) throw new Error(`${route} returned ${response?.status()}, expected ${expectedStatus}`);
    if (await page.locator('[data-menu-root]').count()) await page.locator('[data-menu-ready]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    await assertBuiltPage(page);
    await recordAxe(page, renderer, route, 'mobile');
    if (process.env.AUDIT_BEST_PRACTICES === '1') {
        const images = await page.locator('main img').evaluateAll((items) => items
            .filter((image) => !image.closest('[data-museum-map]'))
            .map((image) => ({
                src: image.getAttribute('src'),
                alt: image.getAttribute('alt'),
                decorative: Boolean(image.closest('[aria-hidden="true"]')),
            })));
        if (images.length) report.accessibility.images.push({ renderer, route, images });
    }
    for (const [label, viewport] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 1000 }], ['200%-desktop-equivalent', { width: 640, height: 450 }], ['320px-reflow', { width: 320, height: 800 }]]) {
        await page.setViewportSize(viewport);
        const reflow = await page.evaluate(() => ({ viewportWidth: innerWidth, contentWidth: document.documentElement.scrollWidth, overflow: document.documentElement.scrollWidth > innerWidth + 1 }));
        report.accessibility.reflow.push({ renderer, route, label, ...reflow });
        if (label === 'desktop' && process.env.AUDIT_DESKTOP_AXE === '1') {
            await recordAxe(page, renderer, `${route}#desktop`, 'desktop');
        }
    }
}
async function keyboard(renderer, base) {
    const { context, page } = await contextFor();
    const checks = { renderer };
    try {
        await page.goto(base, { waitUntil: 'networkidle' });
        await assertBuiltPage(page);
        await page.keyboard.press('Tab');
        checks.firstTabIsSkipLink = await page.locator(':focus').evaluate((el) => el.getAttribute('href') === '#main');
        await page.keyboard.press('Enter');
        checks.skipTargetsMain = await page.evaluate(() => document.activeElement?.tagName === 'MAIN' || location.hash === '#main');
        const menu = page.locator('[data-menu-toggle]');
        await menu.focus();
        const start = Date.now();
        await page.keyboard.press('Enter');
        await page.locator('#mobile-menu[open]').waitFor();
        checks.menuOpenAutomationMs = Date.now() - start;
        checks.closeReceivesFocus = await page.locator('[data-menu-close]').evaluate((el) => el === document.activeElement);
        await page.keyboard.press('Shift+Tab');
        // Chrome may focus browser chrome at a native dialog boundary. BODY then
        // represents no focused page control; only background page focus fails.
        checks.backwardTabContained = await page.locator('#mobile-menu').evaluate((el) => el.matches(':modal') && (el.contains(document.activeElement) || document.activeElement === document.body));
        await page.keyboard.press('Tab');
        checks.forwardTabContained = await page.locator('#mobile-menu').evaluate((el) => el.matches(':modal') && (el.contains(document.activeElement) || document.activeElement === document.body));
        if (process.env.AUDIT_BEST_PRACTICES === '1') await recordAxe(page, renderer, '/#menu-open', 'dialog');
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !document.querySelector('#mobile-menu').open && document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded') === 'false');
        checks.escapeClosesAndRestoresFocus = await menu.evaluate((el) => el === document.activeElement && !document.querySelector('#mobile-menu').open && el.getAttribute('aria-expanded') === 'false');
        await page.goto(new URL('/search', base).href, { waitUntil: 'networkidle' });
        await page.getByRole('searchbox').focus();
        await page.keyboard.type('ceramics');
        await page.keyboard.press('Enter');
        await page.waitForURL(/q=ceramics/);
        await page.getByRole('heading', { name: /results? for/ }).waitFor();
        checks.keyboardSearchWorks = true;
        if (process.env.AUDIT_BEST_PRACTICES === '1') {
            await page.setViewportSize({ width: 320, height: 640 });
        }
        await page.goto(new URL('/contact', base).href, { waitUntil: 'networkidle' });
        const demo = page.locator('[data-demo-contact]');
        await demo.locator('[data-demo-send]').focus();
        await page.keyboard.press('Enter');
        checks.contactRequiredValidationFocus = await page.locator('#contact-name').evaluate((el) => el === document.activeElement && !el.validity.valid);
        await page.locator('#contact-name').fill('Quality check');
        await page.locator('#contact-email').fill('quality@example.test');
        await page.locator('#contact-message').fill('Local browser quality check.');
        await page.keyboard.press('Tab');
        checks.contactFocusIndicatorHasContrast = await demo.locator('[data-demo-send]').evaluate((el) => {
            const style = getComputedStyle(el);
            const background = getComputedStyle(document.body).backgroundColor;
            const luminance = (color) => {
                if (/rgba\([^)]*,\s*0(?:\.0+)?\s*\)/.test(color)) return null;
                const channels = color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
                if (!channels || channels.length !== 3) return null;
                return channels.map((channel) => channel / 255).map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4).reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
            };
            const surrounding = luminance(background);
            const colors = [...(parseFloat(style.outlineWidth) >= 1 && style.outlineStyle !== 'none' ? [style.outlineColor] : []), ...(style.boxShadow.match(/rgba?\([^)]+\)/g) ?? [])];
            return el.matches(':focus-visible') && colors.some((color) => {
                const ring = luminance(color);
                return ring !== null && surrounding !== null && (Math.max(ring, surrounding) + 0.05) / (Math.min(ring, surrounding) + 0.05) >= 3;
            });
        });
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => document.querySelector('[data-demo-status]').textContent.startsWith('Demo complete.'));
        checks.contactKeyboardDemo = true;
        checks.contactToastDoesNotCoverFocusedButton = await demo.evaluate((el) => {
            const a = el.querySelector('[data-demo-send]').getBoundingClientRect();
            const b = el.querySelector('[data-demo-toast]').getBoundingClientRect();
            return Math.min(a.right, b.right) <= Math.max(a.left, b.left) || Math.min(a.bottom, b.bottom) <= Math.max(a.top, b.top);
        });
        await recordAxe(page, renderer, '/contact#demo-complete', 'toast');
        await page.keyboard.press('Tab');
        checks.contactDismissInTabOrder = await demo.locator('[data-demo-dismiss]').evaluate((el) => el === document.activeElement);
        await page.keyboard.press('Enter');
        checks.contactDismissRestoresFocus = await demo.locator('[data-demo-send]').evaluate((el) => el === document.activeElement && document.querySelector('[data-demo-toast]').hidden);
        await page.emulateMedia({ forcedColors: 'active' });
        checks.contactForcedColorsFocusVisible = await demo.locator('[data-demo-send]').evaluate((el) => {
            const style = getComputedStyle(el);
            return el.matches(':focus-visible') && parseFloat(style.outlineWidth) >= 1 && style.outlineStyle !== 'none' && style.outlineColor !== getComputedStyle(document.body).backgroundColor;
        });
        await page.emulateMedia({ forcedColors: 'none' });
        await page.goto(base, { waitUntil: 'networkidle' });
        await page.setViewportSize({ width: 1280, height: 900 });
        const navStart = Date.now();
        await page.getByRole('navigation', { name: 'Main navigation', exact: true }).getByRole('link', { name: 'Exhibitions', exact: true }).click();
        await page.waitForURL(/\/exhibitions$/);
        await page.getByRole('heading', { name: 'Exhibitions', exact: true }).waitFor();
        checks.listingNavigationAutomationMs = Date.now() - navStart;
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(base, { waitUntil: 'networkidle' });
        checks.reducedMotionDisablesPosterEntrance = await page.locator('[data-poster]').evaluate((el) => !el.hasAttribute('data-motion'));
        const linkedPhoto = page.getByRole('link', { name: 'Explore the museum’s story' });
        const photo = linkedPhoto.locator('img');
        const restingScale = await photo.evaluate((image) => getComputedStyle(image).scale);
        await linkedPhoto.hover();
        checks.reducedMotionKeepsPhotoStill = await photo.evaluate((image, resting) => getComputedStyle(image).scale === resting, restingScale);
        checks.passed = Object.entries(checks).every(([key, value]) => !key.endsWith('Ms') && key !== 'renderer' ? value === true : true);
    } catch (error) { checks.error = error.message; checks.passed = false; }
    finally { report.accessibility.keyboard.push(checks); await context.close(); }
}
try {
    for (const renderer of names) {
        const base = process.env[`AUDIT_${renderer.toUpperCase()}_URL`] ?? `https://${renderer}.saggar-yard-craft-6.ddev.site`;
        console.log(`Auditing ${renderer}: ${base}`);
        if (sections.includes('performance')) try {
            // One unreported warm-up isolates browser delivery from first-time CMS transforms.
            await performanceSample(base);
            const runs = [];
            for (let index = 0; index < samples; index++) runs.push(await performanceSample(base));
            const aggregate = { url: base, route: '/', samples, runs };
            for (const key of ['ttfbMs', 'lcpMs', 'cls', 'domContentLoadedMs', 'loadMs', 'longTaskBlockingMs']) aggregate[key] = summary(runs.map((run) => run[key]));
            for (const key of ['htmlBytes', 'resourceBytes']) aggregate[key] = Object.fromEntries(Object.keys(runs[0][key]).map((part) => [part, summary(runs.map((run) => run[key][part]))]));
            report.renderers[renderer] = aggregate;
        } catch (error) { report.errors.push({ renderer, stage: 'performance', message: error.message }); }
        if (sections.includes('accessibility')) {
            const { context, page } = await contextFor();
            try {
                for (const [index, route] of routes.entries()) {
                    try { await accessiblePage(page, renderer, base, route); }
                    catch (error) {
                        console.error(`${renderer} ${route}: ${error.message}`);
                        report.errors.push({ renderer, stage: 'accessibility', route, message: error.message });
                    }
                    if ((index + 1) % 10 === 0 || index + 1 === routes.length) {
                        console.log(`${renderer}: ${index + 1}/${routes.length} routes checked`);
                    }
                }
            } finally { await context.close(); }
        }
        if (sections.includes('keyboard')) {
            try { await keyboard(renderer, base); }
            catch (error) {
                console.error(`${renderer} keyboard: ${error.message}`);
                report.errors.push({ renderer, stage: 'keyboard', message: error.message });
            }
        }
    }
} finally {
    await browser.close();
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, `${JSON.stringify(report, null, 2)}\n`);
    console.log(`Saved ${output}`);
}
const failures = report.errors.length + report.accessibility.pages.filter((page) => page.violations.length).length + report.accessibility.keyboard.filter((item) => !item.passed).length + report.accessibility.reflow.filter((item) => item.overflow).length;
console.log(`${failures} failing audit checks; ${report.accessibility.pages.length} axe pages`);
if (failures) process.exitCode = 1;
