# Craft CMS 6 (beta) on Laravel 13 — trial project

**Goal:** a Craft 6 showcase — the *same site and content* rendered every supported way (Twig, Blade, Inertia, headless GraphQL), ready to show off when Craft 6 goes GA (planned March 2027). See "Rendering options" in `docs/craft6-laravel-reference.md`. **Build plan, decisions and phase status: `docs/showcase-plan.md`** (Europa-style concept, React Inertia, TanStack Start headless, subdomains `twig.` / `blade.` / `inertia.` / `headless.`).

Craft 6 is a **Laravel package**, not a standalone app. This repo is a stock Laravel 13 skeleton with `craftcms/cms` auto-discovered (`CraftCms\Cms\Providers\CraftServiceProvider`). Fuller research notes: `docs/craft6-laravel-reference.md`.

## Stack (verified 2026-11-12 — all at latest)
- craftcms/cms **6.0.0-beta.1** (Solo edition) · laravel/framework **13.42** · PHP **8.5** · Postgres 18 · DDEV 1.25.5
- Also pulled in by Craft: laravel/ai 1.4, laravel/passport 13.11, inertia-laravel 3.7, laravel/wayfinder 0.1.23
- Front end: Vite 8, Tailwind 4, laravel-vite-plugin 3

## Running things — host has NO PHP, always go through DDEV
- `ddev artisan …` (Laravel + Craft commands) · `ddev php craft …` (Craft console kernel) · `ddev composer …` · `ddev npm …`
- Craft commands are `craft:*` with colons: `craft:up` (migrations + project config apply), `craft:project-config:apply`, `craft:resave:entries`, `craft:clear-caches:all`, `craft:gc:run`, `craft:mcp:serve --user=<id|username|email>`
- ⚠️ `artisan up` is Laravel's *exit maintenance mode*, **not** Craft's migrate — use `craft:up`
- No `exec`/`shell` command — use `ddev artisan tinker`
- Logs: `ddev artisan pail` · Tests: `ddev composer test`
- Not a git repo yet, so `pint --dirty` fails. Pass paths instead: `ddev exec vendor/bin/pint app/… --format agent`
- Site: https://my-craft-project.ddev.site · CP: `/admin`

## Where things live
- `config/craft/` — Craft config (`general.php` is fluent `GeneralConfig::create()->…`; `CRAFT_*` env overrides still work); `config/craft/project/` = project config YAML
- `config/*.php` — standard Laravel config (DB via `DB_*` env, mail, queue, filesystems, auth, session). Publish more with `artisan config:publish <name>`
- `resources/views/` — Twig (and Blade) templates · `lang/` — translations · `public/` — web root
- `routes/web.php` — custom routes. **`config/craft/routes.php` is only read by the Yii2 adapter** (not installed) — don't add rules there
- `app/Models/User.php` extends `CraftCms\Cms\User\Models\User`

## Showcase renderers (Phase 0 in place, reviewed 2026-11-12)
| Host (`*.my-craft-project.ddev.site`) | Served by | Code |
|---|---|---|
| root | Landing page at `/`; every other non-reserved path 301s to the Twig host | `LandingController`, `resources/views/_landing.blade.php` |
| `twig.` | Craft's own site routing, and **the primary site** (`baseUrl: $PRIMARY_SITE_URL`) | `resources/views/index.twig`, `resources/views/_twig/**`, `resources/views/errors/_<code>.twig` |
| `blade.` | `Route::domain` group in `routes/web.php`, rendered via `pageTemplate()` | `app/Http/Controllers/Blade/*`, `resources/views/_blade/**`, components in `resources/views/_components/**` |
| `inertia.` | `Route::domain` group + our `App\Http\Middleware\HandleInertiaRequests` | `app/Http/Controllers/Inertia/*`, root view `resources/views/_inertia/app.blade.php`, pages `resources/js/inertia/pages/` |
| `headless.` | TanStack Start in `headless/`: DDEV daemon on :3000, proxied by `.ddev/nginx_full/headless.conf` (`/admin`, `/actions` → 302 to root host) | `headless/src/routes/*`, env in `headless/.env` (typed in `src/env.d.ts`) |

- Shared: `config/showcase.php` + `App\Support\Showcase` (`host()` throws on a missing URL, plus `hosts()`, `url()`, `switcher()` (keeps the query string) and `reservedPaths()`); `resources/css/app.css` (tokens + component classes, `source(none)` + explicit `@source`); `resources/js/ui/` (React components shared by Inertia and headless through the `@ui` alias).
- GraphQL: `/api` (named `showcase.api`, middleware `craft`+`craft.web`, CSRF-exempt in `bootstrap/app.php`, always JSON errors) and `/actions/graphql/api`. Requires a token/schema (Phase 1). CORS is not configured yet (Phase 5: `config:publish cors`, paths `api`, origin `HEADLESS_URL`, no credentials, never allow the `X-Craft-Gql-Schema` header).
- Domain catch-alls use `Showcase::reservedPaths()` (built from `cpTrigger`/`actionTrigger` plus `api|up|.well-known|storage|build|vendor|cpresources`, with a `/`-or-end boundary) so Craft and Laravel routes work on every host.
- Domain groups use `->withLazySession()`, as Craft's own front-end routes do: no cookies until a session is needed.
- Twig gets a `showcase` global via `TemplateGlobalsResolving` in `AppServiceProvider` (scoped, so it's safe per request).
- Assets: `ddev npm run build`, or `ddev npm run dev` (Vite on `https://my-craft-project.ddev.site:5173`). After an unclean dev-server stop, `rm -f public/hot` (otherwise every page points at a dead server). Headless deps: `ddev exec --dir /var/www/html/headless npm install`. Daemon logs: `ddev logs -s web | grep headless`. Headless prod: `vite build` then `node .output/server/index.mjs` (Nitro).
- Hosts are baked into routes at registration, so after changing any `*_URL` value re-run `route:cache` as well as `config:cache`.
- ⚠️ **Every file in `resources/views` is a public URL via Craft template routing unless its path segment starts with `_`.** Put layouts, partials, components, root views and Blade page views under `_` folders. Only real Twig page templates (e.g. `index.twig`) stay public.
- ⚠️ Blade pages must render through `\CraftCms\Cms\pageTemplate('_blade/x', [...])` (slash path), **not** `view()`. Otherwise `@craftHead`/`@craftBeginBody`/`@craftEndBody` print raw `CRAFT-BLOCK` placeholders and Craft-registered assets and Live Preview never inject.
- ⚠️ Craft 6 error templates: `resources/views/errors/<code>.twig` or `_<code>.twig` (not the root `404.twig` of Craft 5). Routes with the `craft` middleware (including our Blade/Inertia groups) render Craft's error pages, so per-renderer 404s are still TODO.
- ⚠️ Never name a front-end view `app`: that's Craft's CP Inertia root view.
- ⚠️ Inertia: `INERTIA_SSR_ENABLED=false`. SSR config is global and would also target Craft's CP. When adopting SSR, scope it with `Inertia::disableSsr(fn () => request()->getHost() !== Showcase::host('inertia'))`. Never set `inertia.pages.ensure_pages_exist` to true (it breaks the CP). Page props live in `<script data-page type="application/json">`, and React renders client-side for now.
- ⚠️ `trustHosts`/`trustProxies` are set in `bootstrap/app.php`; `trustHosts` is a no-op when `APP_ENV=local`. Production needs `TRUSTED_PROXIES` as a real env var.

## Content model & seed (Phase 1)
- Showcase name: **The Kiln House**, a fictional museum of making in Stoke-on-Trent (`SHOWCASE_NAME`). All copy is invented. Photos come from Wikimedia Commons (CC0/PD/CC BY/CC BY-SA), each credited in the asset's `credit` field.
- Rebuild from scratch: `ddev artisan craft:up` (applies project config) → `ddev artisan showcase:schema` (idempotent; only needed if project config is missing) → `ddev artisan showcase:seed --fresh` → `ddev artisan showcase:graphql` (token → `headless/.env`).
  - Seed content: `database/seeders/showcase/content.php` (refs are `section:slug`, blocks are `[type, fields]`, dates relative to now).
  - Downloaded images are cached in `storage/app/showcase-seed/` (manifest, files and `misses.json` for queries with no result), so re-runs and `--fresh` runs work offline. Re-runs without `--fresh` only fill entries created in that run and leave seeded singles alone. Commons rate-limits anonymous clients hard (429); the seeder backs off.
- Code: `app/Console/Commands/Showcase/{BuildSchema,SeedContent,SetupGraphql}Command.php`, `app/Showcase/Seed/ImageLibrary.php`.
- Sections: `home` and `siteSettings` (singles); `exhibitions`, `events`, `news`, `artists`, `topics` (channels); `pages` (structure, URI `{parent ? parent.uri ~ '/'}{slug}`). Section templates are `_twig/entries/<type>.twig` (Phase 1 placeholders).
- The page builder is a Matrix field `pageBuilder` with blocks `textBlock`, `imageBlock`, `galleryBlock`, `quoteBlock`, `ctaBlock`, `videoBlock`, `mapBlock`, `hoursBlock` and `relatedBlock`.
- GraphQL: private schema **Headless (read-only)** (all query scopes except user groups) + token "Headless renderer". The public schema has no scope.
- ⚠️ Craft 6 API gotchas found while building this:
  - `hasTitleField` is derived from the layout on save, so add `new EntryTitleField` (`FieldLayout\LayoutElements\Entries\EntryTitleField`) to title-bearing entry types.
  - Matrix values are `['entries' => ['new1' => ['type' => handle, 'fields' => [...]]], 'sortOrder' => [...]]`.
  - Link values are `['type' => 'url'|'entry', 'value' => url|id, 'label' => …]`.
  - Assets are created with `tempFilePath`, `newFolderId`, `volumeId` and `ruleset->useScenario(AssetRules::SCENARIO_CREATE)`.
  - Volumes use Laravel disks (`fs` = disk handle).

## Craft 6 conventions (differ from Craft 5)
- Namespace `craft\` → `CraftCms\Cms\`. `Craft::$app->x` → facades (`Entries`, `Elements`, `Sections`, `Fields`, `Sites`, `Users`, `Assets`, `ProjectConfig`…; full list in `vendor/craftcms/cms/composer.json` → `extra.laravel.aliases`). Prefer DI; many services are `#[Singleton]`/`#[Scoped]` classes.
- Twig: no `craft.app`; facades are globals; `entries({ section: 'news' }).all()`; `sanitize` replaces `purify`; form errors via `errors` + `old()`.
- Blade works: `@craftHead/@craftBeginBody/@craftEndBody`, `@craftCache`, `@craftPaginate`, `@craftRequireLogin`, `@craftRequirePermission`, `@craftCss/@craftJs`, `@craftHook`, `@craftRedirect`. Twig can call `blade()`.
- Render helpers: `template()`, `pageTemplate()`, `renderString()`; `Route::view('path', 'template')`.
- Eloquent → elements: extend `CraftCms\Cms\Element\Eloquent\EloquentElement` (`modelClass()`), register via `EloquentElements::register()` in a provider `boot()`; backfill with `craft:eloquent-elements:sync`.
- Craft permissions are Laravel Gate abilities (resolved in `Gate::after`; your own Gates/Policies win). Craft's auth guard is `craft`; MCP/GraphQL use Passport.
- Middleware groups for Craft-like routes: `craft`, `craft.web`, `craft.cp`.
- Filesystems = Laravel disks (`config/filesystems.php`); mail = `config/mail.php`; logging/cache/session/queue = Laravel.
- Categories/Globals/Tags are deprecated (use entries/singles). HTMLPurifier → Symfony HtmlSanitizer. Markdown → CommonMark.
- Element queries' low-level `where()` etc. now use Laravel's query builder syntax.

## Laravel 13 gotchas
- CSRF middleware is `PreventRequestForgery` (Craft excludes GraphQL/API paths).
- `config/cache.php` `serializable_classes` — don't lock down without testing Craft caching.
- Production needs: queue worker (`queue:work`, set `CRAFT_RUN_QUEUE_AUTOMATICALLY=false`), scheduler cron (`schedule:run` — required for Craft scheduled releases), Passport keys, `artisan optimize` on deploy. Octane is **not** known to be supported.

## Looking things up (docs are sparse in beta)
1. Craft source: `vendor/craftcms/cms/src` (most reliable) and docblocks
2. Craft 6 docs: https://github.com/craftcms/docs/tree/main/docs/6.x (`compatibility.md`, `upgrade.md`, `extend/*.md`) · https://craftcms.com/docs/6.x/
3. Laravel 13 docs: https://laravel.com/docs/13.x (append `.md` to a page URL for raw markdown, e.g. `/docs/13.x/queues.md`)
4. Many Craft 6 doc pages still link to 5.x — check concepts there but verify APIs against source.

## MCP servers & Laravel Boost
- `.mcp.json` registers two stdio servers, both run via DDEV (DDEV must be running):
  - **laravel-boost** (`ddev artisan boost:mcp`) — `search-docs` (version-aware Laravel/Inertia/Tailwind docs — use it before Laravel work), `database-query`, `database-schema`, `last-error`, `read-log-entries`, `browser-logs`, `record-rule`. Covers Laravel, **not Craft**.
  - **craft** (`ddev artisan craft:mcp:serve --user=admin`) — Craft's built-in MCP, acting as the admin user: content model, config, project config diff/status, permissions, plugins, workflows, revisions. It can write — confirm before destructive calls.
- Boost has no DDEV support: `boost:install` rewrites `.mcp.json` with `php artisan …` (broken on this host) — restore the `ddev` commands afterwards. `boost:update` refreshes guidelines/skills (`.claude/skills/`).
- The Boost block below is generic Laravel guidance and assumes local PHP: prefix every `php artisan`/`composer`/`npm` with `ddev`, and where it conflicts with Craft conventions above (models, routes, auth, templates), **Craft wins**.

===

<laravel-boost-guidelines>
=== foundation rules ===

# Laravel Boost Guidelines

## Foundational Context

This application is a Laravel application running on PHP 8.5. Always use the APIs that match the installed major version of each package — do not assume a version.

Before relying on a package's API, confirm its installed version:
- PHP packages: run `composer show --direct` to list direct dependencies with versions, or `composer show <vendor/package>` for a single package.
- JS packages: check `package.json` for the installed versions.

## Skills Activation

This project has domain-specific skills available in `**/skills/**`. You MUST activate the relevant skill whenever you work in that domain—don't wait until you're stuck.

## Conventions

- You must follow all existing code conventions used in this application. When creating or editing a file, check sibling files for the correct structure, approach, and naming.
- Use descriptive names for variables and methods. For example, `isRegisteredForDiscounts`, not `discount()`.
- Check for existing components to reuse before writing a new one.

## Verification Scripts

- Do not create verification scripts or tinker when tests cover that functionality and prove they work. Unit and feature tests are more important.

## Application Structure & Architecture

- Stick to existing directory structure; don't create new base folders without approval.
- Do not change the application's dependencies without approval.

## Frontend Bundling

- If a frontend change doesn't show in the UI or you get a "Unable to locate file in Vite manifest" error, run `npm run build` or ask the user to run `npm run dev` or `composer run dev`.

## Documentation Files

- You must only create documentation files if explicitly requested by the user.

=== boost rules ===

# Laravel Boost

## Tools

- Laravel Boost is an MCP server with tools designed specifically for this application. Prefer Boost tools over manual alternatives like shell commands or file reads.
- Use `database-query` to run read-only queries against the database instead of writing raw SQL in tinker.
- Use `database-schema` to inspect table structure before writing migrations or models.
- Use `get-absolute-url` to resolve the correct scheme, domain, and port for project URLs. Always use this before sharing a URL with the user.
- Use `browser-logs` to read browser logs, errors, and exceptions. Only recent logs are useful, ignore old entries.

## Searching Documentation (IMPORTANT)

- Use `search-docs` before changes that depend on Laravel ecosystem APIs, behavior, configuration, or version-specific syntax. Skip it for copy-only edits and other changes where package documentation is irrelevant. Reuse sufficient results already in context instead of searching again.
- Pass a `packages` array to scope results when you know which packages are relevant.
- Use multiple broad, topic-based queries: `['rate limiting', 'routing rate limiting', 'routing']`. Expect the most relevant results first.
- Do not add package names to queries because package info is already shared. Use `test resource table`, not `filament 4 test resource table`.

### Search Syntax

1. Use words for auto-stemmed AND logic: `rate limit` matches both "rate" AND "limit".
2. Use `"quoted phrases"` for exact position matching: `"infinite scroll"` requires adjacent words in order.
3. Combine words and phrases for mixed queries: `middleware "rate limit"`.
4. Use multiple queries for OR logic: `queries=["authentication", "middleware"]`.

## Project Rules

- This project contains committed, area-grouped rules in `.ai/rules` when that directory exists, including path-scoped framework guidelines under `.ai/rules/boost`. Before you enter plan mode or create/edit any file, you MUST first: open @.ai/rules/index.md (it maps file globs to rule files), read every rule file whose globs cover the path(s) in scope, and run `grep -rin 'keyword' .ai/rules` to catch what a path match alone misses. Do not write code until you have read and are following every matching rule. If `.ai/rules` does not exist, continue without it.

## Artisan

- Run Artisan commands directly via the command line (e.g., `php artisan route:list`). Use `php artisan list` to discover available commands and `php artisan [command] --help` to check parameters.
- Inspect routes with `php artisan route:list`. Filter with: `--method=GET`, `--name=users`, `--path=api`, `--except-vendor`, `--only-vendor`.
- Read configuration values using dot notation: `php artisan config:show app.name`, `php artisan config:show database.default`. Or read config files directly from the `config/` directory.

## Tinker

- Execute PHP in app context for debugging and testing code. Do not create models without user approval, prefer tests with factories instead. Prefer existing Artisan commands over custom tinker code.
- Always use single quotes to prevent shell expansion: `php artisan tinker --execute 'Your::code();'`
  - Double quotes for PHP strings inside: `php artisan tinker --execute 'User::where("active", true)->count();'`

=== php rules ===

# PHP

- Always use curly braces for control structures, even for single-line bodies.
- Use PHP 8 constructor property promotion: `public function __construct(public GitHub $github) { }`. Do not leave empty zero-parameter `__construct()` methods unless the constructor is private.
- Use explicit return type declarations and type hints for all method parameters: `function isAccessible(User $user, ?string $path = null): bool`
- Use TitleCase for Enum keys: `FavoritePerson`, `BestLake`, `Monthly`.
- Prefer PHPDoc blocks over inline comments. Only add inline comments for exceptionally complex logic.
- Use array shape type definitions in PHPDoc blocks.

=== deployments rules ===

# Deployment

- Laravel can be deployed using [Laravel Cloud](https://cloud.laravel.com/), which is the fastest way to deploy and scale production Laravel applications.
- Activate the `deploying-to-cloud` skill whenever deploying to Laravel Cloud, configuring Cloud environments or resources, using the Cloud CLI, or troubleshooting Cloud deployments.

=== inertia-laravel/core rules ===

# Inertia

- Inertia creates fully client-side rendered SPAs without modern SPA complexity, leveraging existing server-side patterns.
- Components live in `resources/js/Pages` (unless specified in `vite.config.js`). Use `Inertia::render()` for server-side routing instead of Blade views.
- ALWAYS use `search-docs` tool for version-specific Inertia documentation and updated code examples.

# Inertia v3

- Use all Inertia features from v1, v2, and v3. Check the documentation before making changes to ensure the correct approach.
- New v3 features: standalone HTTP requests (`useHttp` hook), optimistic updates with automatic rollback, layout props (`useLayoutProps` hook), instant visits, simplified SSR via `@inertiajs/vite` plugin, custom exception handling for error pages.
- Carried over from v2: deferred props, infinite scroll, merging props, polling, prefetching, once props, flash data.
- When using deferred props, add an empty state with a pulsing or animated skeleton.
- Axios has been removed. Use the built-in XHR client with interceptors, or install Axios separately if needed.
- `Inertia::lazy()` / `LazyProp` has been removed. Use `Inertia::optional()` instead.
- Prop types (`Inertia::optional()`, `Inertia::defer()`, `Inertia::merge()`) work inside nested arrays with dot-notation paths.
- SSR works automatically in Vite dev mode with `@inertiajs/vite` - no separate Node.js server needed during development.
- Event renames: `invalid` is now `httpException`, `exception` is now `networkError`.
- `router.cancel()` replaced by `router.cancelAll()`.
- The `future` configuration namespace has been removed - all v2 future options are now always enabled.

=== laravel/core rules ===

# Do Things the Laravel Way

- Use `php artisan make:` commands to create new files (i.e. migrations, controllers, models, etc.). You can list available Artisan commands using `php artisan list` and check their parameters with `php artisan [command] --help`.
- If you're creating a generic PHP class, use `php artisan make:class`.
- Pass `--no-interaction` to all Artisan commands to ensure they work without user input. You should also pass the correct `--options` to ensure correct behavior.

### Model Creation

- When creating new models, create useful factories and seeders for them too. Ask the user if they need any other things, using `php artisan make:model --help` to check the available options.

## APIs & Eloquent Resources

- For APIs, default to using Eloquent API Resources and API versioning unless existing API routes do not, then you should follow existing application convention.

## URL Generation

- When generating links to other pages, prefer named routes and the `route()` function.

## Testing

- When creating models for tests, use the factories for the models. Check if the factory has custom states that can be used before manually setting up the model.
- Faker: Use methods such as `$this->faker->word()` or `fake()->randomDigit()`. Follow existing conventions whether to use `$this->faker` or `fake()`.
- When creating tests, make use of `php artisan make:test [options] {name}` to create a feature test, and pass `--unit` to create a unit test. Most tests should be feature tests.

=== wayfinder/core rules ===

# Laravel Wayfinder

Use Wayfinder to generate TypeScript functions for Laravel routes. Import from `@/actions/` (controllers) or `@/routes/` (named routes).

=== pint/core rules ===

# Laravel Pint Code Formatter

- If you have modified any PHP files, you must run `vendor/bin/pint --dirty --format agent` before finalizing changes to ensure your code matches the project's expected style.
- Do not run `vendor/bin/pint --test --format agent`, simply run `vendor/bin/pint --format agent` to fix any formatting issues.

=== phpunit/core rules ===

# PHPUnit

- This project uses PHPUnit. Create tests with `php artisan make:test --phpunit {name}`.
- Do not include the test suite directory in `{name}`. Use `SomeFeatureTest`, not `Feature/SomeFeatureTest`.
- Read the `testing-best-practices` skill for guidance on coverage, naming, structure, dependency isolation, and review.

## Running Tests

- Run the narrowest set of tests that covers the change. Pass a file path or `--filter=testName` to `php artisan test --compact`.
- Rerun a test after each change to it.
- Run `vendor/bin/phpunit` to call the test runner directly. It accepts the same file path and `--filter=testName` arguments.

</laravel-boost-guidelines>
