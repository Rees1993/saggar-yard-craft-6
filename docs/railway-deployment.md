# Railway Hobby preparation

[The Saggar Yard](https://saggaryard.com) is running on Railway with Serverless enabled and a `/up` health check. Railway manages DNS for `saggaryard.com` and `*.saggaryard.com`. PostgreSQL 18 has its own persistent volume and no public TCP proxy. The app's `DB_URL` references `Postgres.DATABASE_URL` over Railway's private network. The Craft dump was restored over a private tunnel and verified at 300 elements and 63 asset records. `APP_KEY` and `GRAPHQL_TOKEN` are sealed. The 1 GB `showcase-storage` volume is mounted at `/app/storage`. The first deployment used a source snapshot from the local checkout. After the mount became available, the media archive was uploaded, verified and extracted, and Craft issued a fresh Solo key on the volume.

### Proxy trust before rollout

Railway terminates public TLS and replaces forwarding headers at its HTTP edge. Calls from another service in the same environment bypass that edge. Railway publishes no stable ingress CIDR or request-level way to authenticate its edge. Leave `TRUSTED_PROXIES` unset on Railway. The container takes the PHP HTTPS setting from `APP_URL` and the scheme sent to TanStack from `HEADLESS_URL`. Caddy uses its default handling of forwarded host and client IP headers and removes the inbound forwarded port and standard `Forwarded` header before proxying to TanStack. Laravel derives the origin from the configured HTTPS scheme and retains its exact host checks. Client IPs seen by the app describe the immediate peer. [Railway ingress behavior](https://docs.railway.com/networking/public-networking/specs-and-limits) · [Railway proxy trust guidance](https://station.railway.com/questions/supported-proxy-trust-configuration-for-198549e9) · [Caddy reverse proxy headers](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy#defaults)

## Smallest topology

One Serverless `showcase` web service contains classic-mode FrankenPHP/Caddy, built Inertia SSR and built TanStack Start. PostgreSQL also runs with Serverless enabled. Each service has one replica, capped at 1 vCPU and 1 GB RAM for the app and 0.5 vCPU and 0.5 GB RAM for PostgreSQL. A persistent volume mounts at `/app/storage` for public files/transforms, sessions, file cache, license file and Passport keys. There is no Redis, queue poller, scheduler loop or separate SSR service.

All four renderers share one wake cycle. Headless GraphQL uses a loopback-only PHP listener. The app’s first private database connection can also wake PostgreSQL. Visiting any renderer keeps the shared web service awake and can delay the database’s next idle window.

The base domain and one wildcard are the web service's **two custom domains**, within Hobby's limit. For `museum.example.com`:

| Host | Renderer |
| --- | --- |
| `museum.example.com` | Public requests redirect to Twig. Craft control panel, public media and GraphQL are served here. |
| `twig.museum.example.com` | Native Twig |
| `blade.museum.example.com` | Native Blade |
| `inertia.museum.example.com` | Inertia + React SSR |
| `headless.museum.example.com` | TanStack Start SSR |

Use Railway's exact CNAME/TXT/ACME records for the base and wildcard domains. DNS-only records avoid needing a second wildcard certificate from a proxy/CDN. There is no need for four individual custom domains. The application still validates exact configured hosts.

## CDN caching

The origin opts anonymous Twig and Blade HTML into a 15-minute shared cache with `public, max-age=0, s-maxage=900`. It excludes query strings, cookies, authorization, Craft preview/token headers, search, contact, Craft admin/actions, GraphQL, and health checks. HTML from Inertia and TanStack does not opt in.

Before enabling the CDN, add or replace [the bypass rule](../deploy/railway/cdn-bypass-rule.json) in the Railway dashboard. Retain the unknown-host and scanner rules and adapt the hostnames when using a different domain. The rule bypasses cache lookup for requests with cookies or Craft token headers even when the anonymous URL is already cached. On Inertia and Headless it permits caching only under `/build/assets/*` and `/assets/*` respectively. Caddy sets a one-year immutable header on existing fingerprinted Inertia build files, and Nitro sets it on Headless build assets. Enable CDN caching in **Auto** mode. Railway bypasses requests with Authorization and includes the full query string in its cache key, so ordinary tokenized Live Preview URLs use a separate key and keep their origin `no-store` policy.

Publishing in Craft takes effect at the origin immediately. A previously cached anonymous page can show its old content until its 15-minute TTL expires. Use **Settings → Edge → Purge HTML** (or `railway cdn purge html` for the linked `showcase` service) when a correction or unpublish needs to take effect immediately. This clears all cached HTML for the service. Live Preview goes to the origin and can show draft edits while the public copy is warm. [Railway CDN](https://docs.railway.com/networking/cdn) · [Railway Edge Rules](https://docs.railway.com/networking/edge-rules)

The main domain serves Craft's public WebP images under `/storage/`. The bypass rule permits caching those URLs, and Caddy adds `public, max-age=0, s-maxage=300` to existing WebP files on that host. The edge can serve a replaced image for up to five minutes, and browsers revalidate their cached copy. To remove a cached image immediately, use **Purge All**, which clears both HTML and static files for the service.

## Files and readiness

- `Dockerfile`: PHP 8.5 and Node 24; builds both frontends and retains only production root Node dependencies for Inertia SSR. It excludes local environments, database files, local licenses and keys. The native `CRAFT_LICENSE_KEY_PATH` points to the persistent volume.
- `deploy/railway/Caddyfile`: host routing, public static storage, cross-origin public modules/fonts, loopback GraphQL and native health routing. PHP runs in classic request mode.
- `deploy/railway/start.sh`: prepares the mounted directories, preserves/generates one Passport key pair, builds native Laravel caches, then starts the three supervised processes. It does not migrate, install, seed or reset data on wake.
- `deploy/railway/release.sh`: native Laravel migrations plus `craft:up` for an installed CMS, once per deployment. It fails on database/migration errors. Pre-deploy has no mounted volume, so keys/assets belong in startup or one-time setup. Craft's pre-deploy backup is disabled because that container's filesystem is discarded; configure database volume backups before updates.
- `/up`: Laravel's native `DiagnosingHealth` event checks the database and both Node health endpoints. An unavailable renderer makes it unhealthy. The Railway health hostname is accepted only for `/up`; regular hosts keep exact validation. The headless internal endpoint uses a native TanStack server route.
- Supervisor restarts crashed processes. None of these processes polls another service while idle.

Railway health checks gate deployment; they are not a continuous uptime monitor. Do not add an external uptime pinger if the aim is sleeping. Railway may take 5–10 minutes after the last network activity to sleep a service. Its first waking request can return an edge-level **502**; application code cannot replace an error returned before it runs. Refresh/retry is the fallback. Avoid claiming uninterrupted first-request availability with Serverless enabled.

## Offline configuration

The project uses current Railway IaC in `.railway/railway.ts`; it deliberately does not use deprecated `railway.json` or `railway.toml`. Its SDK lives separately from app dependencies.

```sh
(cd .railway && npm ci && npm run check)
```

For a future **read-only plan**, after explicitly linking the intended Railway project/environment:

```sh
SHOWCASE_DOMAIN=museum.example.com railway config plan
```

`SHOWCASE_DOMAIN` is a public authoring value, without a scheme or path. It defines both domains and all public URLs. The Saggar Yard domain defaults to the existing storage volume’s region. When planning against another project with an existing volume, set `SHOWCASE_STORAGE_REGION` to that volume’s assigned region. Review any volume changes in the plan before applying. The offline check evaluates the authoring file and TypeScript. Use a linked plan to check production drift.

A future apply/provision/deploy is a separate action. No automatic deploy workflow is installed. Attach the repo root or upload the root checkout to the `showcase` service; do not deploy only `headless/`. Public URLs are Docker build arguments, so rebuild after changing the domain. Keep one replica because the volume belongs to this one service.

Keep these runtime variables sealed in Railway:

- `APP_KEY`: generate once with native `php artisan key:generate --show`; retain it on all subsequent deployments.
- `GRAPHQL_TOKEN`: the existing read-only Craft token if importing this database, or a newly created read-only token after installing. Never use a `VITE_` variable for it.

IaC preserves these values instead of putting secrets in source. It configures private PostgreSQL references, file sessions/cache, HTTPS cookies, strict Inertia SSR, aggregate readiness and sleeping. Passport keys live on the volume and are not recreated on wake. An incomplete key pair stops startup for recovery rather than silently rotating credentials.

## One-time content setup

Choose one native CMS setup route before calling the demo ready:

1. **Import the existing demo**: take a PostgreSQL 18 custom-format dump with `--no-owner --no-acl`. Restore into the empty Railway database over a private tunnel before the first app deployment with `pg_restore --exit-on-error --single-transaction --no-owner --no-acl`. Transfer the `storage/app/public` archive into the web volume's `app/public` once the mount is active. Retain the matching read-only GraphQL token. Keep the dump and credentials in private storage. Review imported Craft administrator accounts before exposing the control panel.
2. **Fresh install**: use native `php artisan craft:install` interactively in the service, apply `craft:up`, then the existing `showcase:seed` and `showcase:graphql` commands. Configure `GRAPHQL_TOKEN` in Railway after creating the token. This route may download licensed seed photos; imports avoid that work.

Railway's native volume file tools can upload an archive, then native SSH can extract it inside `/app/storage/app/public`. Keep archives outside the public directory and remove them after extracting. Apply ownership for the web user (`www-data`) when importing files. Native preview targets already reference the renderer URL environment variables, so domain changes propagate when configuration/routes are rebuilt. Run `showcase:preview-targets` only if an older imported schema is missing those targets.

Use a fresh Craft Solo license in production. Let Craft issue the key on first use and persist it at `/app/storage/license.key`. The local development key stays with the local installation.

Run in-container Craft maintenance that writes to the cache or sessions as `www-data`, the same user as the web worker. Running it as root can leave files and lock directories the web worker cannot write to.

Readiness checks process/database availability; they do not certify seeded content or token validity. After setup, check all four home pages, listings, search, contact demo, media and native Live Preview. Contact remains local-only, with no submission endpoint or mail.

## Queues and cron

For this small demo, retain Craft's **native on-demand queue runner** (`CRAFT_RUN_QUEUE_AUTOMATICALLY=true`) and the database queue. It runs queued CMS work on demand without an always-on polling worker. Keep the CP open while editing until its queued work completes. Sleeping is not a guarantee that unattended jobs will be processed at a particular time.

There are currently no application scheduled tasks. No cron service is provisioned just to wake an idle demo. If time-sensitive jobs are added, use a separate finite Railway cron task or an always-on worker/scheduler and budget for it. Railway cron's five-minute minimum cannot execute Laravel's one-minute schedule reliably. A second service cannot share this local-files volume; file-processing workers would require a shared-storage design first.

## Local production-image and restart proof

On 2026-11-30, the current Saggar Yard dump restored to isolated PostgreSQL 18 and the production release hook passed. The image built with `saggaryard.com` origins passed the 16-route SSR smoke check and native Live Preview with refresh on each renderer. The proxy test supplied forged scheme, host, port and client IP headers to the local app and verified PHP and the TanStack upstream kept the expected public origin. A served media file matched the local original byte for byte. No Railway deployment or import was performed.

`deploy/railway/compose.yaml` provisions only a local isolated database and storage volume. Copy its `.env.example` to `.env` and populate local test secrets. The file is ignored. Import a local test database and copy matching public assets before checking content.

```sh
docker compose -p craft-phase7 -f deploy/railway/compose.yaml build web
docker compose -p craft-phase7 -f deploy/railway/compose.yaml up -d
node scripts/railway/check-runtime.mjs
node scripts/railway/check-runtime.mjs --recovery
```

The smoke script checks aggregate readiness, 16 server-rendered pages across all four renderers, CP routing and built assets. The optional `--recovery` check recreates only the local `web` container, verifies a public file and OAuth/license key hashes persist, pauses each Node worker to prove `/up` fails, then resumes them and rechecks readiness. This tests process/container recovery, not Railway's edge or real sleep timing.

The existing browser suite accepts `TWIG_URL`, `BLADE_URL`, `INERTIA_URL` and `HEADLESS_URL` overrides for the `.localhost:8090` hosts. Keep the CMS data stable during parity captures. Shut down the local Compose project after testing; its volumes remain available until explicitly removed. DDEV's normal services are separate.

### Validation record (2026-11-17)

The production image passed the 16-page SSR smoke check and container recreation checks: public media, license and OAuth keys persisted, and readiness failed/recovered when either Node worker was paused/resumed. The separate, volume-free pre-deploy command also completed against the isolated imported database.

All **122 browser checks** passed against the production image, including navigation, search, local-only contact behaviour and **294 screenshot comparisons across 49 routes**. Full-page dimensions match; maximum changed pixels were **0 desktop / 1 mobile**, with the existing masks and tolerance unchanged. This run exposed and fixed Inertia search losing a custom port in its generated form action; the native Inertia Form and Wayfinder route remain in use.

The full PHP suite passes (**237 tests / 4,103 assertions**), including seven deployment-readiness regressions. The 46 root JavaScript tests, eight headless tests, both frontend TypeScript checks, Pint, offline Railway TypeScript/authoring check and production client credential-boundary check also pass. A macOS invocation cannot use Linux native dependencies installed through DDEV; run the headless tests and TypeScript checks in DDEV, or run `npm ci` on the host first. Do not delete the lockfile to fix a platform mismatch.

An earlier browser attempt stopped after 25 checks when local backend requests timed out. After stopping the concurrent build and restarting only the isolated Compose stack, the complete rerun passed. No application timeouts or screenshot tolerances were increased. These are local production-image checks; Railway's actual idle detection, edge cold response, domains and hosted content still require an authorized rollout.

## Serverless cost estimate (USD, 2026-11-17)

Hobby has a **$5/month minimum including $5 of resource usage**: the bill is the greater of $5 and total usage, rather than $5 plus all usage. For a quiet demo, budget roughly **$5–10/month**; frequent traffic, bots or idle network activity can keep it awake and raise that.

Illustrative model, not measured Railway usage: database averages 0.25 GB RAM + 0.01 vCPU continuously; web averages 0.75 GB + 0.05 vCPU while awake; 2 GB of billed volume storage; 5 GB public egress/month. Both Node renderers are included in the web footprint. A 30-day month and current rates give:

| Web awake time, including idle tails | Approximate Hobby total |
| --- | ---: |
| 2 hours/day | $5.00/month |
| 8 hours/day | $6.08/month |
| Always awake | $11.75/month |

Rates used: RAM $10/GB-month; CPU $20/vCPU-month; volumes $0.15/GB-month; egress $0.05/GB. Compute billing pauses as either service sleeps. The illustration assumes an always-awake database, and volume storage continues billing. Other projects share the same included $5. Domain registration, tax and any Craft license are additional. Measure actual Railway usage after rollout.

Sources: [Railway Serverless](https://docs.railway.com/deployments/serverless), [pricing](https://docs.railway.com/pricing/plans), [domains](https://docs.railway.com/networking/domains/working-with-domains), [IaC](https://docs.railway.com/infrastructure-as-code), [health checks](https://docs.railway.com/deployments/healthchecks), [pre-deploy commands](https://docs.railway.com/deployments/pre-deploy-command), [volumes](https://docs.railway.com/volumes), [TanStack server routes](https://tanstack.com/start/latest/docs/framework/react/guide/server-routes), [FrankenPHP Docker](https://frankenphp.dev/docs/docker/).
