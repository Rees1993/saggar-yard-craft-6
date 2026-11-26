import { defineRailway, postgres, preserve, project, service, volume } from 'railway/iac';

// Set this public value when planning. Secrets stay in Railway variables.
const domain = process.env.SHOWCASE_DOMAIN;
if (!domain || !/^[a-z0-9]+(?:[.-][a-z0-9]+)+$/i.test(domain)) {
    throw new Error('Set SHOWCASE_DOMAIN to the base hostname, without https:// or a path.');
}

export default defineRailway(() => {
    const db = postgres('postgres');
    const storage = volume('showcase-storage', { sizeMB: 1024 });
    const web = service('showcase', {
        build: { builder: 'DOCKERFILE', dockerfilePath: 'Dockerfile' },
        preDeploy: 'bash deploy/railway/release.sh',
        healthcheck: '/up',
        healthcheckTimeout: 180,
        deploy: { sleepApplication: true, preDeployTimeoutSeconds: 300 },
        replicas: 1,
        domains: [{ domain, port: 8080 }, { domain: `*.${domain}`, port: 8080 }],
        volumeMounts: { '/app/storage': storage },
        env: {
            PORT: '8080',
            APP_ENV: 'production',
            APP_DEBUG: 'false',
            APP_KEY: preserve(),
            APP_URL: `https://${domain}`,
            PRIMARY_SITE_URL: `https://twig.${domain}`,
            BLADE_URL: `https://blade.${domain}`,
            INERTIA_URL: `https://inertia.${domain}`,
            HEADLESS_URL: `https://headless.${domain}`,
            SHOWCASE_NAME: 'The Kiln House',
            DB_CONNECTION: 'pgsql',
            DB_URL: db.env.DATABASE_URL,
            LOG_CHANNEL: 'stderr',
            CACHE_STORE: 'file',
            SESSION_DRIVER: 'file',
            SESSION_SECURE_COOKIE: 'true',
            QUEUE_CONNECTION: 'database',
            CRAFT_RUN_QUEUE_AUTOMATICALLY: 'true',
            CRAFT_ALLOW_ADMIN_CHANGES: 'false',
            CRAFT_LICENSE_KEY_PATH: '/app/storage/license.key',
            INERTIA_SSR_ENABLED: 'true',
            INERTIA_SSR_THROW_ON_ERROR: 'true',
            GRAPHQL_URL: 'http://127.0.0.1:8081/api',
            GRAPHQL_TOKEN: preserve(),
            TRUSTED_PROXIES: '*',
            SHOWCASE_RUNTIME_CHECKS: 'true',
            SHOWCASE_HEALTHCHECK_HOST: 'healthcheck.railway.app',
        },
    });
    return project('craft-showcase', { resources: [db, storage, web] });
});
