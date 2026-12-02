import { spawn } from 'node:child_process';
import { assertBuiltAssets } from './runtime.mjs';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const directory = await mkdtemp(join(tmpdir(), 'showcase-lighthouse-'));
const samples = Number(process.env.AUDIT_SAMPLES ?? 3);
const names = (process.env.AUDIT_RENDERERS ?? 'twig,blade,inertia,headless').split(',');
const report = { schemaVersion: 1, generatedAt: new Date().toISOString(), evidence: 'local-lighthouse-lab', mode: 'built', samples, fullReports: directory, renderers: {} };
const summarize = (values) => {
    const ordered = [...values].sort((a, b) => a - b);
    return { median: +ordered[Math.floor(ordered.length / 2)].toFixed(4), min: +ordered[0].toFixed(4), max: +ordered.at(-1).toFixed(4) };
};
for (const renderer of names) {
    const url = process.env[`AUDIT_${renderer.toUpperCase()}_URL`] ?? `https://${renderer}.saggar-yard-craft-6.ddev.site`;
    const runs = [];
    for (let index = 0; index < samples; index++) {
        console.log(`Lighthouse ${renderer} ${index + 1}/${samples}`);
        const path = join(directory, `${renderer}-${index}.json`);
        await new Promise((resolve, reject) => {
            const child = spawn(process.execPath, ['node_modules/lighthouse/cli/index.js', url, '--only-categories=performance,accessibility', '--chrome-flags=--headless --ignore-certificate-errors', '--output=json', `--output-path=${path}`, '--quiet'], { stdio: 'inherit' });
            child.on('error', reject);
            child.on('exit', (code) => code === 0 ? resolve() : reject(new Error(`Lighthouse ${renderer} exited ${code}`)));
        });
        const result = JSON.parse(await readFile(path, 'utf8'));
        assertBuiltAssets(result.audits['network-requests']?.details?.items?.map(request => request.url));
        report.conditions ??= { lighthouse: result.lighthouseVersion, browser: result.environment.hostUserAgent, formFactor: result.configSettings.formFactor, screenEmulation: result.configSettings.screenEmulation, throttlingMethod: result.configSettings.throttlingMethod, throttling: result.configSettings.throttling, cache: 'Lighthouse default storage reset per run; application/OS caches warm', fieldData: 'Unavailable for local hosts', interpretation: 'Simulated Lighthouse lab metrics. Scores and timing are separate from the observed Playwright lab series; neither represents real-user p75 or WCAG conformance.' };
        const failedAudits = Object.values(result.audits).filter((audit) => audit.score === 0 && audit.scoreDisplayMode === 'binary').map(({ id, title, details }) => ({ id, title, nodes: details?.items?.map((item) => item.node?.selector).filter(Boolean) ?? [] }));
        runs.push({
            lcpMs: result.audits['largest-contentful-paint'].numericValue,
            cls: result.audits['cumulative-layout-shift'].numericValue,
            tbtMs: result.audits['total-blocking-time'].numericValue,
            fcpMs: result.audits['first-contentful-paint'].numericValue,
            speedIndexMs: result.audits['speed-index'].numericValue,
            performanceScore: result.categories.performance.score,
            accessibilityScore: result.categories.accessibility.score,
            failedAudits,
        });
    }
    report.renderers[renderer] = { url, runs };
    for (const key of ['lcpMs', 'cls', 'tbtMs', 'fcpMs', 'speedIndexMs', 'performanceScore', 'accessibilityScore']) report.renderers[renderer][key] = summarize(runs.map((run) => run[key]));
}
const output = process.env.AUDIT_OUTPUT ?? 'docs/phase6-lighthouse.json';
await writeFile(output, `${JSON.stringify(report, null, 2)}\n`);
console.log(`Saved ${output}; detailed reports: ${directory}`);
if (Object.values(report.renderers).some((renderer) => renderer.runs.some((run) => run.accessibilityScore < 1))) process.exitCode = 1;
