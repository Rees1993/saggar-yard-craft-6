// Smoke-test any local production-image boot without printing credentials.
// The server-side Host header lets Node use localhost without custom DNS.
import assert from 'node:assert/strict';
import http from 'node:http';
import https from 'node:https';
import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
const origin = process.env.CHECK_ORIGIN || 'http://127.0.0.1:8090';
const domain = process.env.CHECK_DOMAIN || 'showcase.localhost:8090';
const page = (host, path) => new Promise((resolve, reject) => {
    const url = new URL(path, origin);
    const transport = url.protocol === 'https:' ? https : http;
    const request = transport.get(url, { headers: { Host: host }, agent: false }, response => {
        let body = '';
        response.setEncoding('utf8');
        response.on('data', chunk => { body += chunk; });
        response.on('end', () => resolve({ status: response.statusCode, body }));
        response.on('error', reject);
    });
    request.setTimeout(30000, () => request.destroy(new Error('Runtime check timed out.')));
    request.on('error', reject);
});
const health = await page('healthcheck.railway.app', '/up');
assert.equal(health.status, 200, 'Aggregate readiness must include DB and both Node renderers.');
// Optional mutation is restricted to this repo's isolated local Compose project.
if (process.argv.includes('--recovery')) {
    assert.equal(origin, 'http://127.0.0.1:8090');
    assert.equal(domain, 'showcase.localhost:8090');
    const compose = (...args) => execFileSync('docker', [
        'compose', '-p', 'craft-phase7', '-f', 'deploy/railway/compose.yaml', ...args,
    ], { encoding: 'utf8' });
    const inContainer = code => compose('exec', '-T', 'web', 'node', '-e', code).trim();
    const hashes = () => inContainer(`
        const fs=require('node:fs'), crypto=require('node:crypto');
        const files=['storage/oauth-private.key','storage/oauth-public.key','storage/license.key'];
        console.log(JSON.stringify(files.map(p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'))));
    `);
    const awaitHealthy = async () => {
        const deadline = Date.now() + 60000;
        while (Date.now() < deadline) {
            try { if ((await page('healthcheck.railway.app', '/up')).status === 200) return; } catch {}
            await delay(500);
        }
        throw new Error('The local web container did not recover within 60 seconds.');
    };
    const before = hashes();
    const marker = inContainer(`
        const fs=require('node:fs'), crypto=require('node:crypto');
        const name='phase7-'+crypto.randomUUID()+'.txt';
        fs.writeFileSync('storage/app/public/'+name,'volume-persistence-proof');
        console.log(name);
    `);
    compose('up', '-d', '--no-build', '--force-recreate', 'web');
    await awaitHealthy();
    assert.equal(hashes(), before, 'OAuth and license keys must survive container recreation.');
    const persisted = await page(domain, `/storage/${marker}`);
    assert.equal(persisted.status, 200);
    assert.equal(persisted.body, 'volume-persistence-proof');
    inContainer(`require('node:fs').unlinkSync('storage/app/public/'+${JSON.stringify(marker)})`);
    for (const entry of ['bootstrap/ssr/app.js', '.output/server/index.mjs']) {
        const pid = Number(inContainer(`
            const fs=require('node:fs');
            for(const id of fs.readdirSync('/proc').filter(v=>/^\\d+$/.test(v))){
                try {
                    const args=fs.readFileSync('/proc/'+id+'/cmdline','utf8').split('\\0');
                    if(args[0]==='node'&&args[1]===${JSON.stringify(entry)})console.log(id);
                }catch{}
            }
        `));
        assert.ok(Number.isInteger(pid) && pid > 1, `Missing worker: ${entry}`);
        try {
            inContainer(`process.kill(${pid}, 'SIGSTOP')`);
            assert.equal((await page('healthcheck.railway.app', '/up')).status, 500, `Health must fail for ${entry}`);
        } finally {
            inContainer(`process.kill(${pid}, 'SIGCONT')`);
        }
        await awaitHealthy();
    }
    console.log('Container recreation, persisted keys/media and both worker failure/recovery checks passed.');
}
for (const renderer of ['twig', 'blade', 'inertia', 'headless']) {
    for (const path of ['/', '/exhibitions', '/contact', '/search?q=ceramics']) {
        const response = await page(`${renderer}.${domain}`, path);
        assert.equal(response.status, 200, `${renderer} ${path}`);
        const html = response.body;
        assert.match(html, /<main/, `${renderer} must return rendered HTML.`);
        assert.doesNotMatch(html, /CRAFT-BLOCK|@vite\/client/, 'Production responses must use built assets.');
    }
}
assert.equal((await page(`headless.${domain}`, '/admin')).status, 302);
assert.equal((await page('healthcheck.railway.app', '/admin')).status, 400);
console.log('Aggregate readiness and all four renderers passed (16 SSR pages, CP routing, built assets).');
