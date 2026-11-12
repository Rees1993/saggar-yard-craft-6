# Craft CMS 6 + Laravel 13 — research reference

Compiled 2026-11-12 from official docs, GitHub release data, and the installed source in `vendor/`. Craft 6 is in beta: re-verify anything critical against source.

## Craft 6 status
- 6.0.0-beta.1 released 2026-11-10 (latest tag). "Mostly feature-complete". GA planned **March 2027**. Craft 5 security fixes until March 2032.
- Docs flagged "not ready for production"; many pages are stubs.
- Requirements: PHP 8.5; MySQL 8.0.17+ / MariaDB 10.4.6+ / Postgres 13+ (16+ recommended); SQLite 3.38+ experimental; 256MB+ PHP memory; exts incl. bcmath, intl, gd/imagick, zip, dom.

## What's new in Craft 6
- CP rebuilt on Vue + Inertia v3; dark mode; ⌘K command palette; custom nav; notification centre.
- Ask AI (⌘I) via `laravel/ai` — off by default; configure `config/ai.php` `providers` (Craft ignores `ai.default`), then Settings → Connections.
- Built-in MCP server (`craft:mcp:serve --user=…`, stdio; HTTP transport authenticated via Passport `craft-mcp` guard).
- Workflows & Releases (Pro/Enterprise). Releases need the Laravel scheduler (`craft:publish-releases` runs every minute).
- Compare drafts/revisions/sites, copy-paste field values, comments + @mentions, activity timeline.
- Assets: background uploads, duplicate detection, embedded metadata, AI alt text, blurred placeholders.
- Fields: Markdown field, Table link columns, per-site disabled Matrix entries, tips/warnings.
- Eloquent models as elements (`EloquentElement`, `EloquentElementsField` for relations).
- Blade support with Craft directives; Debugbar Elements/Deprecations panels.

## Upgrading from Craft 5 (for later)
- Must be on latest 5.x, deprecations cleared. Tool: `composer global require craftcms/craft6-revamp` → run in project root.
- Optional `craftcms/yii2-adapter` keeps Craft 5 Yii APIs working; "Yii2 Loose Ends" utility tracks removal.
- Pending queue jobs are lost. Set `CRAFT_DISABLED_PLUGINS="*"` during beta upgrades.
- Env renames: `CRAFT_DB_*` → `DB_*`, `CRAFT_DEV_MODE` → `APP_DEBUG`, `CRAFT_SECURITY_KEY` removed (`APP_KEY`).
- Moves: `web/`→`public/`, `templates/`→`resources/views/`, `translations/`→`lang/`, `config/*`→`config/craft/`, filesystems → Laravel disks, `bootstrap.php` deleted.
- Config moves: `timezone`→`config/app.php`, `defaultCookieDomain`/`phpSessionName`→`config/session.php`, `elevatedSessionDuration`→`auth.password_timeout`, `testToEmailAddress`→`Mail::alwaysTo()`. `loginPath` now defaults to `false`.
- Removed Twig: `craft.app`; deprecated filters `filterByValue`, `firstWhere` (non-closure), `index`, `purify`, `ucfirst`.

## How Craft sits inside Laravel (from source)
- `CraftServiceProvider` is an aggregate of ~30 providers (Config, Auth, Filesystem, View, Twig, ProjectConfig, Route, Passport, Mcp, Ai, Element, Gql, Plugin, Asset, User, Queue, …).
- Routes: package `routes/web.php` registers login/OAuth/well-known routes and a catch-all `Route::any('{fallbackPlaceholder}')` → `SiteRouteController` (Craft URI routing). Add your own routes in project `routes/web.php` (loaded first).
- Middleware groups: `craft` (site resolution, locale, 2FA, headers, maintenance, `PreventStaleDatabaseReads`), `craft.web` (web + Craft session + `RunQueue` + template handling), `craft.cp`.
- Auth: guards `craft` (session), `craft-mcp` and GraphQL (Passport). Craft permissions resolved in `Gate::after()` — admins and all Solo users get everything; app Gates/Policies returning true/false take precedence. Element policies: `Gate::check('view'|'save'|'copy', $entry)`.
- Queue: Craft jobs extend `CraftCms\Cms\Queue\Job`; `retry_after` forced ≥360; `runQueueAutomatically` (default true) injects XHR runner into HTML responses — disable in prod and run a worker.
- Passport: tables created by Craft migrations (no `install:api`); still need `passport:keys` or `PASSPORT_*_KEY` env in prod.
- Console: `craft` binary = artisan with `CraftCms\Cms\Console\Kernel`. Old slash syntax (`gc/run`) still accepted.

## Laravel 13 essentials
- Released 2026-03-17; PHP 8.3–8.5; bug fixes ~Q3 2027, security until 2028-03-17. Laravel 14 not released (expected ~Q1 2027).
- Headliners: `laravel/ai` SDK, JSON:API resources, `PreventRequestForgery` (replaces `VerifyCsrfToken`), `Queue::route()`, PHP attributes for controllers (`#[Middleware]`, `#[Authorize]`), jobs (`#[Tries]`, `#[Backoff]`, `#[Timeout]`, `#[Delay]`) and models (`#[Table]`, `#[Fillable]`, `#[Hidden]`), `Cache::touch()`, pgvector `whereVectorSimilarTo()`.
- Upgrade notes: `serializable_classes` in cache config; hyphenated cache/session prefixes; JSON session serialization default.
- 13.x minors: `artisan dev` (13.16), first-party `Image` API (13.20), `#[BindWhen]` (13.22), `PreventStaleDatabaseReads` (13.38 — why Craft needs ^13.38), atomic config/route cache writes, `insertBefore/After` middleware (13.40).
- Slim skeleton: configure in `bootstrap/app.php` (`withRouting`, `withMiddleware`, `withExceptions`, `withSchedule`); schedule in `routes/console.php`; `config:publish` for hidden config files; `env()` only inside config files.
- Container attributes: `#[Singleton]`, `#[Scoped]`, `#[Bind]`, `#[Config]`, `#[CurrentUser]`, `#[Storage]`, `#[DB]`, etc.
- `laravel/pao` (dev): compact JSON test output when an AI agent is detected; under DDEV set `PAO_FORCE=true` or forward agent env vars.

## Rendering options: Twig, Blade, Inertia, headless (verified in source 2026-11-12)
All approaches read the same content and can be mixed per route.

| Approach | Status | How |
|---|---|---|
| **Twig** | First-class, the default | `resources/views/*.twig`; Craft URI routing via sections/entry URIs; `template()` / `pageTemplate()`; sandboxing; most docs examples |
| **Blade** | Officially supported | `view()`; Craft directives (`@craftHead`, `@craftBeginBody`/`@craftEndBody`, `@craftCache`, `@craftPaginate`, `@craftRequireLogin`, `@craftRequirePermission`, `@craftCss`/`@craftJs`, `@craftHook`, `@craftRedirect`); Twig can embed Blade via `blade()` (`src/Twig/Extensions/LaravelExtension.php`) |
| **GraphQL / headless** | First-class | Endpoint `/actions/graphql/api` (`routes/actions.php`); add a clean URL with `Route::any('api', GqlApiController::class)` in `routes/web.php`. GraphiQL in CP (GraphQL → Explore); schemas + tokens in CP or `craft:graphql:create-token`. `enableGql` (default true), `headlessMode` (default false; turns off front-end templates/routing) in `config/craft/general.php` |
| **Inertia (front end)** | DIY — no docs yet | Craft's `HandleInertiaRequests` is CP-only (`craft.cp` group, root view `app`). For site pages: own Inertia middleware + root view + Vue/React via Vite, controllers query elements (`Entries` facade / `Entry::find()`) and return `Inertia::render()`. Live Preview compatibility unverified |
| **Plain JSON** | Works | Laravel routes returning element data / API resources |

**Blade vs Twig:** Blade compiles to plain PHP and has Laravel's component system (`<x-…>`, slots, `@props`), so it's more flexible as a language. Twig remains Craft's primary language: Craft's docs say Blade lacks direct equivalents for every Twig filter/function/test/operator ("near parity"), and Twig powers sandboxed templates (emails, title formats) and nearly all examples.

**Considerations for mixing:**
- `headlessMode` is all-or-nothing for Craft's site routing — keep it **off** if any route renders Twig/Blade/Inertia; serve headless via the GraphQL endpoint instead.
- Entry URIs from section settings route to one template only — rendering the same entry several ways needs explicit Laravel routes (e.g. prefixes) that look the entry up by slug/URI.
- Live Preview / preview targets point at one URL per section; add multiple preview targets to preview each renderer.

## Production checklist
- `composer install --no-dev -o` → `php artisan craft:up` → `php artisan optimize` → `npm ci && npm run build` → `php artisan queue:restart`
- Supervisor/systemd queue worker; cron `* * * * * php artisan schedule:run`
- `CRAFT_RUN_QUEUE_AUTOMATICALLY=false`, `APP_DEBUG=false`, Passport keys present
- Hosting: Laravel Cloud, Forge, Craft Cloud, any PHP-FPM host. Octane: no Craft support found — treat as unsupported.

## Sources
- https://craftcms.com/blog/craft-6-beta-released · https://craftcms.com/laravel
- https://craftcms.com/docs/6.x/upgrade.html · /install.html · /requirements.html
- https://github.com/craftcms/docs/tree/main/docs/6.x (compatibility.md, extend/*)
- https://laravel.com/docs/13.x/releases · /upgrade · /container · /ai-sdk · /passport · /boost
- https://github.com/laravel/framework/blob/13.x/CHANGELOG.md
- https://inertiajs.com/docs/v3/getting-started/upgrade-guide
