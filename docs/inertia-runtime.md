# Inertia SSR runtime

## Local development

`ddev start` manages the built Inertia SSR worker alongside the headless server. The
worker waits if `bootstrap/ssr/app.js` does not exist yet. Run `ddev npm run build`
to generate both bundles; the final build step stops the local worker and DDEV's
Supervisor starts it again with the new code. Failed builds do not run that step.
The restart step is explicit because this repository disables npm lifecycle scripts.

Check it with:

```sh
ddev exec supervisorctl status webextradaemons:inertia-ssr
ddev artisan inertia:check-ssr
```

Do not start a second worker manually. Local SSR rendering errors are surfaced with
`INERTIA_SSR_THROW_ON_ERROR=true` in DDEV. The parity suite verifies actual server
HTML, rather than accepting an empty client-rendered shell.

For HMR, run `ddev npm run dev`. Inertia's Vite plugin provides development SSR;
the built worker can stay running but is not used for Vite requests. Stop Vite and
remove a stale `public/hot` file before checking built assets.

## Deployment requirements

The build needs PHP 8.5, Composer dependencies and Node.js (the project uses Node
24). `npm run routes` invokes Artisan Wayfinder generation, so a Node-only build
environment is insufficient. Generate routes in the PHP-capable build stage before
type checking or building the front end. Generated routes and SSR bundles are not
committed.

Run `php artisan inertia:start-ssr --no-interaction` under the deployment platform's
process manager, configured to restart even after a successful exit. After publishing
new client and SSR bundles, restart the worker explicitly (for example, use
`php artisan inertia:stop-ssr` when the process manager will restart it). Check
`php artisan inertia:check-ssr` and confirm that an initial public response contains
`<main>` content. Keep SSR restricted to the public Inertia host, excluding Craft's
control panel. Outside DDEV, building artifacts does not stop any running service;
the deployment pipeline owns this restart.

References: [Inertia v3 SSR](https://inertiajs.com/docs/v3/advanced/server-side-rendering),
[DDEV daemons](https://docs.ddev.com/en/stable/users/configuration/config/#web_extra_daemons).

## Phase 4 follow-up verification — 2026-11-16

- DDEV restart preserves SSR. The daemon remains alive without a generated bundle,
  then starts rendering after a build. Successful rebuilds restart the built worker.
- Keyboard page navigation focuses main without changing the router's scroll
  position. A status region announces the rendered heading or search result count;
  search input focus survives query updates. Initial loads, validation errors and
  fragments do not steal focus; history retains existing focus when possible.
  Browser checks exercised keyboard links, search submission and history without
  JavaScript exceptions. This verifies browser behavior and live-region semantics;
  it is not a claim of testing spoken output with a screen reader.
- Inertia image props omit Blade's style string and the redundant per-image poster.
  The placeholder remains available for hydration and client navigation. Video
  blocks retain their own poster. With the same built assets, Home HTML decreased
  from 62,315 to 57,162 bytes (gzip 12,814 to 12,634); Exhibitions decreased from
  56,551 to 51,712 bytes (gzip 11,167 to 11,026). Compression already removed most
  of the repeated data's transfer cost.
- HTTP 4xx/5xx errors have native Inertia responses, with private diagnostics excluded
  and exception headers retained. The 419 page explains session expiry; 429 asks
  visitors to wait. Laravel validation continues using its existing form-error flow.
- Listing title/order/intro live in `config/showcase.php` for Twig, Blade and Inertia.
  Dotted editorial slugs use client navigation; reserved paths and known file
  extensions use native anchors. File-like CMS slugs such as `guide.pdf` remain
  deliberately ambiguous and use a full page load.
- Inter Tight and Playfair Display remain unchanged.
