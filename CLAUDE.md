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
- Git: local `main` branch; baseline commit `2094f68` captures Phases 0–1. Ignore policy and primary sources: `docs/gitignore-research.md`.
- DDEV Mutagen excludes `.git`, so Pint inside DDEV still needs explicit paths: `ddev exec vendor/bin/pint app/… tests/… --format agent`. Host Git commands work normally.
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

- Shared: `config/showcase.php` + `App\Support\Showcase` (`host()` throws on a missing URL, plus `hosts()`, `url()`, `switcher()` (keeps the query string) and `reservedPaths()`); `resources/css/app.css` (tokens + utility sources, `source(none)` + explicit `@source`); `resources/js/ui/` (React components shared by Inertia and headless through the `@ui` alias).
- GraphQL: `/api` (named `showcase.api`, middleware `craft`+`craft.web`, CSRF-exempt in `bootstrap/app.php`, always JSON errors) and `/actions/graphql/api`. Requires a token/schema (Phase 1). CORS in `config/cors.php` applies only to `/api`, allows `HEADLESS_URL`, explicit headers and POST/OPTIONS, with no credentials or `X-Craft-Gql-Schema`. Headless keeps the token server-side.
- Domain catch-alls use `Showcase::reservedPaths()` (built from `cpTrigger`/`actionTrigger` plus `api|up|.well-known|storage|build|vendor|cpresources`, with a `/`-or-end boundary) so Craft and Laravel routes work on every host.
- Domain groups use `->withLazySession()`, as Craft's own front-end routes do: no cookies until a session is needed.
- Twig gets a `showcase` global via `TemplateGlobalsResolving` in `AppServiceProvider` (scoped, so it's safe per request).
- Assets: `ddev npm run build`, or `ddev npm run dev` (Vite on `https://my-craft-project.ddev.site:5173`). After an unclean dev-server stop, `rm -f public/hot` (otherwise every page points at a dead server). Headless deps: `ddev exec --dir /var/www/html/headless npm install`. Daemon logs: `ddev logs -s web | grep headless`. Headless prod: `vite build` then `node .output/server/index.mjs` (Nitro).
- Hosts are baked into routes at registration, so after changing any `*_URL` value re-run `route:cache` as well as `config:cache`.
- ⚠️ **Every file in `resources/views` is a public URL via Craft template routing unless its path segment starts with `_`.** Put layouts, partials, components, root views and Blade page views under `_` folders. Only real Twig page templates (e.g. `index.twig`) stay public.
- ⚠️ Blade pages must render through `\CraftCms\Cms\pageTemplate('_blade/x', [...])` (slash path), **not** `view()`. Otherwise `@craftHead`/`@craftBeginBody`/`@craftEndBody` print raw `CRAFT-BLOCK` placeholders and Craft-registered assets and Live Preview never inject.
- ⚠️ Craft 6 error templates: `resources/views/errors/<code>.twig` or `_<code>.twig` (not the root `404.twig` of Craft 5). Blade overrides public HTML errors through `BladeErrorPages`; Inertia uses `InertiaErrorPages` through v3's `handleExceptionsUsing()` API. Both preserve API/CP handling.
- ⚠️ Never name a front-end view `app`: that's Craft's CP Inertia root view.
- ⚠️ Inertia SSR is enabled for the public `inertia.*` host only; `AppServiceProvider` excludes CP and other hosts through `Inertia::disableSsr()`. `config/inertia.php` keeps `pages.ensure_pages_exist=false` (Craft's CP has its own resolver). Props live in `<script data-page type="application/json">`. DDEV manages the built SSR daemon; `ddev npm run build` builds both bundles and restarts it automatically. Do not start another worker manually. `ddev npm run dev` provides SSR through Vite. Runtime/deploy requirements and restart checks: `docs/inertia-runtime.md`.
- ⚠️ `trustHosts`/`trustProxies` are set in `bootstrap/app.php`; `trustHosts` is a no-op when `APP_ENV=local`. `TRUSTED_PROXIES` is read by `config/trustedproxy.php` and survives `config:cache`; empty trusts no proxies. Host patterns are anchored and escaped.

## Content model & seed (Phase 1)
- Showcase name: **The Kiln House**, a fictional museum of making in Stoke-on-Trent (`SHOWCASE_NAME`). All copy is invented. Photos come from Wikimedia Commons (CC0/PD/CC BY/CC BY-SA), each credited in the asset's `credit` field.
- Rebuild from scratch: `ddev artisan craft:up` (applies project config) → `ddev artisan showcase:schema` (idempotent; only needed if project config is missing) → `ddev artisan showcase:seed --fresh` → `ddev artisan showcase:graphql` (token → `headless/.env`).
  - Seed content: `database/seeders/showcase/content.php` (refs are `section:slug`, blocks are `[type, fields]`, dates relative to now).
  - Photos: each `img`/`images` value is a search query. `database/seeders/showcase/images.php` pins hand-picked Commons files to queries (curated 2026-11-13: 32 pins). Change a pin there, then run `showcase:seed --fresh` to download it. Unpinned queries use the first openly licensed landscape search result.
  - Downloaded images are cached in `storage/app/showcase-seed/` (manifest, files and `misses.json` for queries with no result), so re-runs and `--fresh` runs work offline. Re-runs without `--fresh` only fill entries created in that run and leave seeded singles alone. Commons rate-limits anonymous clients hard (429); the seeder backs off.
- Code: `app/Console/Commands/Showcase/{BuildSchema,SeedContent,SetupGraphql}Command.php`, `app/Showcase/Seed/ImageLibrary.php`.
- Sections: `home` and `siteSettings` (singles); `exhibitions`, `events`, `news`, `artists`, `topics` (channels); `pages` (structure, URI `{parent ? parent.uri ~ '/'}{slug}`). Section templates are `_twig/entries/<type>.twig`.
- The page builder is a Matrix field `pageBuilder` with blocks `textBlock`, `imageBlock`, `galleryBlock`, `quoteBlock`, `ctaBlock`, `videoBlock`, `mapBlock`, `hoursBlock` and `relatedBlock`.
- GraphQL: private schema **Headless (read-only)** (all query scopes except user groups) + token "Headless renderer". The public schema has no scope.
- ⚠️ Craft 6 API gotchas found while building this:
  - `hasTitleField` is derived from the layout on save, so add `new EntryTitleField` (`FieldLayout\LayoutElements\Entries\EntryTitleField`) to title-bearing entry types.
  - Matrix values are `['entries' => ['new1' => ['type' => handle, 'fields' => [...]]], 'sortOrder' => [...]]`.
  - Link values are `['type' => 'url'|'entry', 'value' => url|id, 'label' => …]`.
  - Assets are created with `tempFilePath`, `newFolderId`, `volumeId` and `ruleset->useScenario(AssetRules::SCENARIO_CREATE)`.
  - Volumes use Laravel disks (`fs` = disk handle).

## Twig reference implementation (Phase 2, reviewed 2026-11-13)
- Twig is the **canonical markup**: Blade, Inertia and headless must reproduce its HTML structure and classes. Public templates: `exhibitions.twig`, `events.twig`, `news.twig`, `search.twig`, `credits.twig`; entries render through `_twig/entries/<type>.twig`; layouts, partials and the nine Matrix blocks live in `_twig/_layouts`, `_twig/_partials`, `_twig/_blocks`.
- **Content vs copy rule:** facts, images and editorial copy come from Craft (Home: `heading`, `eyebrow`, `tagline`, `intro`, `visitImage`; Site settings: `admission`, hours, location, links). Short section labels ("Visit the potbank.", "Meet the makers", "See event") are template copy that every renderer repeats word for word. Don't hard-code content or look assets up by filename.
- **Images:** `config/showcase.php` defines the responsive WebP widths. Keep the headless GraphQL image fragment and `srcset` mapping in sync with that contract. Twig exposes the transforms as `showcase.imageTransforms`. Eager-load them with `.withTransforms(showcase.imageTransforms)` (lists use `item.image.eagerly().withTransforms(…)`, relations use `.with([['image', {withTransforms: …}]])`). All renderers use the root host's public disk at `/storage`. The base layout loads `entryImage` once for the hero, video poster and og:image (1200×630 crop).
- **Query budget:** listings ~22 queries, entry pages ~37–47, home ~36 (about 10 of these are framework boot). Check after template changes: `ddev exec php tests/Fixtures/query-count.php /exhibitions --top=5`.
- The renderer switcher is a sticky iron-oxide bar at the very top of every page (`_twig/_partials/switcher.twig`, included from `base.twig`). Blade (`_components/showcase/switcher.blade.php`) and React (`resources/js/ui/Switcher.tsx`) use identical markup, so keep all three in sync.
- Exhibitions have a `permanent` lightswitch: cards show "Permanent" and the page shows "Permanent collection" instead of dates.
- Review regression fixtures cover one/two-word Home headings, image placeholders and expired-today events. Pagination fixtures freeze their own clock and roll back temporary event dates; live content is not reseeded.
- Behaviour: events listing and the Home "What's on" programme show upcoming events only, soonest first; card dates always include the year; `?page=` past the last page is a 404 (`_partials/pagination.twig`); links use `link.getUrl(false)` so disabled or expired targets don't render.
- Errors: `errors/_404.twig` uses the full layout. `_503`/`_error` use `_twig/_layouts/minimal.twig`, which makes no database calls (Craft answers 503 when the DB is unreachable).
- **Styling is Tailwind 4 utilities in the markup** (decided 2026-11-13, following tailwindcss.com/docs). `resources/css/app.css` holds only the design tokens (`@theme`: colours `paper/surface/ink/muted/kiln/clay`, fonts, a named type scale `text-eyebrow/ui/card/title/display/lead/quote/shout/programme/poster/signature`, `ease-soft`, the `animate-*` keyframes), bare-element defaults (`@layer base`) and one custom utility, `wrap` (page gutter and max width). There is no component CSS.
  - Reuse comes from **template partials**, not CSS classes: `_twig/_partials/{button,text-link,arrow,card,card-grid,card-section,prose,image,pagination}.twig`. Blade and React should mirror them as components with identical class strings.
  - Follow the Tailwind docs. Write mobile-first breakpoints (`md:`, `lg:`). Use `motion-safe:` for animation and transitions. Use complete class names only (never build them from strings; partials pick from maps of full strings). Use arbitrary variants only for HTML we don't control (Markdown in `prose.twig`). Use `aria-[current=page]:` and `group-data-[…]:` rather than JS-toggled styling classes. Use `data-*` attributes as JS hooks (`data-menu-toggle`, `data-menu-root`, `data-poster`, `data-museum-map`).
  - Twig gotcha: `include()` passes the whole context, so a partial's own `class` param leaks into nested includes. Include the arrow with `include('_twig/_partials/arrow', {…}, false)`.
  - Body text runs at a 1.5 line height at every size (`--text-{xs…xl}--line-height` in `@theme`). Corners are `rounded` (4px) everywhere, except the hero photo, which is square.
- `resources/js/museum.js`: mobile dialog, lazy Leaflet maps, poster entrance. Fonts: Inter Tight and Playfair Display via Fontsource (OFL), `resources/css/fonts.css`.
- Palette "slip and fire" (`@theme` in `app.css`): bisque paper `#f6f0e6`, surface `#ece2d3`, iron-oxide ink `#2a1c15` (text; also the footer and mobile menu), muted `#6a5447`, **terracotta kiln** `#ad4420` (buttons, the events band, eyebrow accents; paper text on it is 5.1:1), **pale slip** `#f0d9c0` (quote bands). The hero is light (ink on paper). No teal anywhere.
- Design status: BYQ Supply's Culture Exchange is **inspiration/foundation only**. It will be reworked into an original identity before launch (notes: `docs/design/art-direction.md`). Don't copy further BYQ sections verbatim.
- Search covers public entry sections. Searchable fields are set by `showcase:schema`. After pulling those project-config changes into an existing install, run `ddev artisan craft:resave:entries --all-sections --update-search-index --no-interaction`.
- Tests: `ddev composer test` runs `tests/Feature/TwigSiteTest.php` against the running, seeded site (outside DDEV, set `SHOWCASE_TEST_URL` or they skip). They assert seeded copy, so reseed (`showcase:seed --fresh`) after editing `content.php`. The 503 case runs with `DB_HOST=db.invalid` to prove the error page is DB-free.
- Local DNS: `use_dns_when_possible: false` lives in the gitignored `.ddev/config.local.yaml` (per machine; it avoids ~6 s cold Chromium DNS stalls).

## Blade renderer (Phase 3 complete, 2026-11-13)
- `SitePageData` resolves Home, listings, all public entry URIs, structure pages, topics, search and credits for Blade and Inertia; their controllers retain native rendering/pagination. `App\Support\SiteViewData` prepares CMS data in PHP (extracted from `BladeViewData` for Phase 4); components receive prepared values. `_blade` pages and `_components` mirror Twig’s structure/classes, including all nine Matrix blocks through `<x-builder.block>`.
- Render public pages with Craft `pageTemplate()` and the site's lifecycle directives. Listing/search/topic root templates execute `@craftPaginate` on controller-prepared queries, then call `withPagination()` to set the Blade base path and cards. Keep this setup in the root template: Blade includes have their own variable scope. Canonicals point to Twig; internal navigation stays on Blade.
- Credits use Craft’s dependency-aware query cache in `SitePageData`, shared with Inertia; saves invalidate results, and preview/token requests bypass caching. `BladeErrorPages` handles public Blade HTML 404/500/503 responses; 404 uses the full layout, while 500/503 use a database-free Laravel view. API/JSON and CP errors retain their existing handlers.
- Responsive images share `config/showcase.php` and Craft placeholders. Dates use `I18N::getFormatter()` with `php:` formats for Twig locale parity. Link/Country values use their PHP getters (`getElement()`, `getName()`); Twig property syntax can hide these calls. Separate adjacent Blade directives with whitespace so the compiler recognises both.
- `tests/Feature/BladeSiteTest.php` discovers all seeded public routes and compares text, main DOM attributes/classes, metadata and renderer links against Twig. Fixtures cover all nine blocks, search states, fixed-clock pagination and database-free errors. Run alongside Twig checks with `ddev composer test`; the completed suite passes 85 tests / 1,408 assertions.

## Inertia renderer (Phase 4 complete, 2026-11-14)
- All public routes use native React pages in `resources/js/inertia/pages/`: Home, Listing, Entry, Search, Credits and Error. `SiteViewData('inertia')` shares image/date/card preparation with Blade. `SitePageResource` converts sanitized Htmlable values and pagination into serializable props and rejects unsupported objects; resolve queries before that boundary.
- `resources/js/ui/` holds typed, renderer-independent presentation and all nine builder blocks. `inertia/SitePage.tsx` supplies metadata, shared layout and an Inertia link adapter; external/media/mail links use normal anchors. `@inertiajs/vite` lazily resolves pages and builds both client and SSR bundles. Menu, poster and map effects clean up on navigation; React maps preserve their fallback iframe and dispose Leaflet instances.
- Search uses Inertia `<Form>` with a Wayfinder action and accessible shared validation errors. `npm run routes` regenerates ignored route helpers before dev/build/typecheck. Keep CMS navigation URLs in server props. Contact uses the local-only demo described below; there is no submission endpoint.
- Navigation policy lives in `ui/site-navigation.ts`: reserved endpoints and known file extensions use native anchors; other dotted page slugs use Inertia. `Showcase::nativePathPrefixes()` is the shared source for route exclusions and `site.nativePathPrefixes`, including configured CP/action prefixes. Run `ddev npm run test:ui` for the 37 Node navigation/accessibility regressions. Normalize optional quote/location text to empty strings; map coordinates stay nullable, with empty strings used only for HTML attributes/URLs.
- `InertiaErrorPages` uses the documented v3 exception API with explicit site middleware/root view, including errors thrown before route middleware runs. 404 has the full layout; 500/503 have database-free props. Development diagnostics, API/JSON/CP handlers, configured action prefixes and exception headers retain their intended behavior.
- `tests/Feature/InertiaSiteTest.php` compares all 46 seeded public routes against Twig, including metadata and DOM classes/attributes. Fixtures cover all nine blocks, search states/escaping, shared form errors, fixed-clock pagination, native errors and CP SSR exclusion. `InertiaErrorPagesTest` covers HTTP 4xx/5xx responses, interface boundaries, headers and privacy. Run the seeded DDEV site and SSR service for live tests. The full suite passes **151 tests / 2,647 assertions**; TypeScript, Pint and both builds pass. Listing title/order/intro are shared through `config/showcase.php`. The application navigation listener announces headings/results and restores focus without overriding validation, fragment or retained history focus.

## Headless renderer (Phase 5 complete, 2026-11-16)
- TanStack Start SSR loaders resolve native GraphQL Page/Settings/Collection/Credits operations; no PHP view-data endpoint or direct database access. All public pages and nine builder blocks match Twig. Shared presentation lives in `resources/js/ui/pages`; Inertia/headless provide adapters. Listing copy/order is shared in `resources/js/ui/listings.json`, read by `config/showcase.php`.
- Server-only modules are `headless/src/{graphql,pages}.server.ts`, behind the validated `pages.functions.ts` server function. Never send `GRAPHQL_TOKEN` to client code or put it in `VITE_*` variables. Use the backend hostname in `GRAPHQL_URL`; an assumed Host-header override on localhost is insufficient. Restart the headless daemon after changing credentials.
- Queries: `headless/src/gql/queries.graphql`. Run `ddev exec --dir /var/www/html/headless npm run codegen` after query/schema changes and commit generated operation types/documents. The schema snapshot is ignored. Builds do not fetch the schema. Run headless `typecheck`, `test`, `build` and `check:boundary`; dependencies use patched minimatch via a tooling override.
- Search uses a native GET form enhanced with TanStack navigation; plain GET-form text uses URLSearchParams and a Unicode-aware limit; do not emulate PHP precedence for duplicate/bracket-array parameters. Internal Markdown links are root-relative (`/visit`) or use Craft URI references (`/{entry:ID:uri}`), so all renderers use native CMS HTML without rewriting. Absolute URLs keep their explicit destination. Metadata uses the route head API, including 404s. GraphQL failures return a private, database-independent headless 503. Navigation announcements/focus live in the HTML shell and run after `onRendered`; menu/poster/maps clean up normally.
- The public disk's `asset_transformer` generates missing transforms before returning URLs, avoiding PHP image actions and request-host-dependent pending URLs. Dates use the project's `Europe/London` timezone and `en-GB` locale. Keep those synchronized if the Craft site locale changes.
- `HeadlessSiteTest` compares all 46 routes, header/footer, search, edge statuses, metadata and native-GraphQL builder fixtures against Twig without saving fixture content. Phase 5 verification is recorded in the showcase plan. Runtime, security boundary, native Live Preview and official-doc links: `docs/headless-renderer.md`.

## Showcase polish (Phase 6 complete, 2026-11-16)
- Contact is a local demo: native validation and a dismissible live-status toast, no submission request, backend endpoint, mail or persistence. Inputs omit submission names. SSR fields stay disabled until handlers attach. `resources/js/contact-demo.js` is shared by Twig/Blade and the React wrapper; preserve cleanup on SPA unmount.
- Native Live Preview uses four targets on all seven public sections. `showcase:preview-targets` updates existing installs idempotently; schema builds use the same target definitions. Craft validates temporary tokens/placeholders; no custom preview controller. Headless forwards temporary credentials only to the fixed GraphQL upstream and keeps the bearer server-only.
- Beta preview gotchas: explicitly scope PHP URI queries to the current site and GraphQL Page to the configured single-site handle `default` (new drafts otherwise 404). Non-Twig targets use the canonical URI so renamed draft slugs still query their source. Existing/new/unpublished/renamed draft regression details: `docs/headless-renderer.md`.
- `CollectionLoan` is the small native Eloquent-element demo, registered in `AppServiceProvider`; apply its Laravel migration with `ddev artisan migrate`. Craft supplies its CP editor/index and model synchronization. It is separate from contact, has no public route/API and inserts no example rows. See `docs/eloquent-element.md`.
- Browser checks use installed Chrome and discover live routes: `npm run test:browser` / `test:parity` on host Node. Exact exclusions and artifact locations: `tests/browser/README.md`. Artifacts are ignored; no automatic baseline approval.
- `resources/css/fonts.css` retains Inter Tight + Playfair. Native Vite asset URLs and TanStack head links preload the critical Inter Tight face; keep those preload paths aligned when changing the font files.
- Quality scripts and committed local-lab reports live under `scripts/quality/` and `docs/phase6-*`. Run measurements serially with built assets and the production headless worker, then restore the managed headless dev daemon. Built checks inspect loaded resource URLs, not script tags/HTML alone (TanStack can import its dev client indirectly). The root landing accepts only complete, successful built reports through `ShowcaseMetrics`; audit timing is not field CWV or proof of WCAG conformance. README has the full workflow.

## Railway deployment preparation (Phase 7)
- Deployment is not authorized. Current IaC, production image, local recovery checks and cost assumptions: `docs/railway-deployment.md`. The chosen topology wakes all four renderers together in one web service; PostgreSQL stays awake. Preserve mounted storage and stable keys. Actual Railway edge sleep/wake remains a hosted rollout check.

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
