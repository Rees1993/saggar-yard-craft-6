import { spawnSync } from 'node:child_process';

// Building a deployment artifact must not stop an unrelated production service.
// DDEV supervises the local worker and restarts it when this command stops it.
if (process.env.IS_DDEV_PROJECT === 'true') {
    const result = spawnSync('php', ['artisan', 'inertia:stop-ssr', '--graceful', '--no-interaction'], { stdio: 'inherit' });
    if (result.error) throw result.error;
    process.exitCode = result.status ?? 1;
}
