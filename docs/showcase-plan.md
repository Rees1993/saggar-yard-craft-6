# Craft 6 Showcase — build plan

**Goal:** one Craft 6 site, one set of content, rendered four ways — Twig, Blade, Inertia (React), headless (TanStack Start over GraphQL) — each on its own subdomain, visually identical, ready to show when Craft 6 goes GA (planned March 2027).

**Decisions (2026-11-12):**
- Concept: a marketing site for a fictional cultural venue, modelled on the feature set of Craft's flagship **Europa Museum** demo (page builder, listings, news, map, contact form). Content and branding are original. Name: **The Kiln House**.
- Inertia: **React** (most used adapter on npm).
- Headless: **TanStack Start** (React, SSR), in this repo, sharing React components with the Inertia build.
- URLs: **subdomains** from day one (DDEV locally → `*.site-name.co.uk` in production).
- No plugins in the first pass. Everything uses core Craft 6 + Laravel, to avoid beta plugin risk and to show off what's built in.

---

## Architecture

```
                        ┌─ twig.…      → Craft native routing → resources/views/_twig/**/*.twig
Craft 6 + Laravel 13 ───┼─ blade.…     → Route::domain group  → resources/views/_blade/**/*.blade.php
(one app, one DB)       ├─ inertia.…   → Route::domain group  → Inertia::render → resources/js/inertia (React)
                        └─ /api (GraphQL) ◄── headless.…      → TanStack Start (Node, /headless) → shared React UI
Shared: Tailwind 4 design tokens + markup contract · React components (resources/js/ui) used by Inertia + headless
```

| Host (local) | Served by | Content access |
|---|---|---|
| `twig.my-craft-project.ddev.site` | Craft's catch-all route → section URI formats + templates. Primary site base URL | Twig element queries |
| `blade.…` | `Route::domain()` group in `routes/web.php`, plus its own catch-all so it never falls through to Twig | `Entries` facade / element queries in controllers |
| `inertia.…` | `Route::domain()` group + its own `HandleInertiaRequests` middleware and root view (Craft's is CP-only) | Controllers → arrays/API resources → `Inertia::render()` |
| `headless.…` | TanStack Start dev server as a DDEV `web_extra_daemons` process, exposed via `web_extra_exposed_ports` | GraphQL at `/api` (private read-only "Headless" schema + token) |
| `my-craft-project.ddev.site` | Landing page: what this is, links to all four, CP link | — |

**Routing facts (verified in source):**
- `ResolveSite` matches the request host to a site base URL and falls back to the primary site. One Craft site is enough; the Blade and Inertia hosts resolve to it.
- Domain groups in `routes/web.php` win because Laravel 13 matches domain routes before non-domain routes, and Craft's `{fallbackPlaceholder}` site route is registered with `->fallback()`, which is always tried last. Registration order doesn't matter; Craft's routes are actually registered first.
- `entry.url` always uses the site base URL (Twig host). The other renderers build links from `entry.uri` with their own host, via a small `rendererUrl($entry, 'blade')` helper.

**Parity contract.** Every renderer implements the same route map and emits the same HTML structure and classes:

`/` · `/exhibitions` · `/exhibitions/{slug}` · `/events` · `/events/{slug}` · `/news` · `/news/{slug}` · `/artists/{slug}` · `/visit` · `/about` · `/contact` · `/search?q=` · `/{page-uri}` (structure pages) · 404

A **renderer switcher** bar on every page jumps to the same URL on another subdomain. It also shows render time and the stack used.

---

## Content model (Craft 6, core only)

**Sections**
| Section | Type | Key fields |
|---|---|---|
| Home | Single | Hero (image, heading, CTA link), page builder, featured exhibitions (entries) |
| Exhibitions | Channel | Dates (start/end), hero image, summary, artists (entries), topics (entries), page builder |
| Events | Channel | Date/time, exhibition (entries), location name, ticket link (link) |
| News | Channel | Post date, summary, body (Markdown), topics, image |
| Artists | Channel | Portrait, bio (Markdown), nationality (country), works gallery (assets) |
| Pages | Structure | Page builder (About, Visit sub-pages, etc.) |
| Topics | Channel | Replaces categories/tags, which are deprecated in 6 |
| Site Settings | Single | Replaces globals: nav (entries), footer text, social links (table with Link column, new in 6), contact email |

**Page builder (Matrix → nested entry types):** Text (Markdown), Image, Gallery, Quote, Call to Action (Link), Related Entries, Video Embed, Map (location name + lat/lng number fields → Leaflet + OpenStreetMap), Opening Hours (Table).

**Assets:** one `images` volume on a Laravel `public` disk. Use Craft 6 metadata, blurred placeholders and focal points. AI alt text only if an AI provider is configured.

**Showcase extras (Craft 6 specific, later phase):**
- **Eloquent element:** e.g. `NewsletterSubscriber` or `TicketBooking` as a plain Laravel model, managed in the CP via `EloquentElement`. This shows off the Laravel ↔ Craft bridge.
- **Contact form:** one Laravel `POST /contact` route (validation + `Mail` → Mailpit) used by all four renderers. Errors come back via `errors` / `old()` (Twig and Blade), Inertia form errors, and JSON for headless.
- Publishing workflow / releases need Pro. Solo edition for now; note it as a demo option.

Content is built in the CP (or via the Craft MCP server). Schema lives in `config/craft/project/` YAML. Demo content comes from a reproducible seeder (an Artisan command) so the site can be rebuilt from scratch. Images are openly licensed Wikimedia Commons photos (CC0/PD/CC BY/CC BY-SA), with credits stored on each asset.

---

## Phases

### Phase 0 — Foundations ✅ done 2026-11-12
All five hosts respond: landing, Twig (200 home; other paths use the `errors/404` placeholder), Blade, Inertia and headless (SSR) for any path. The switcher links between them. `/api` reaches Craft GraphQL ("Missing Authorization header" until Phase 1). Working title: **Meridian** (`SHOWCASE_NAME`).
**Review (7 parallel agents, 2026-11-12):** headless Chrome confirmed all renderers render, the switcher click-through works, there are no console errors, Inertia mounts client-side, headless hydrates, and computed styles are identical in light and dark. Vite HMR across subdomains was verified. Fixed after the review:
- Blade now renders via `pageTemplate()`, so no raw lifecycle placeholders appear.
- Non-page views moved under `_` folders, so Craft no longer serves them as URLs.
- `reservedPaths()` has a proper `/`-or-end boundary, is derived from Craft config, and keeps `/up` and `/.well-known` working.
- `Showcase::host()` fails fast when a URL is missing.
- Lazy sessions mean no cookies on page views.
- The landing host 301s to Twig.
- JSON errors on `/api`.
- `trustHosts` and `trustProxies` added.
- Inertia: SSR off, root view uses v3 components, plus a fallback `<title>`.
- Headless: Nitro production build, `routeTree.gen.ts` committed, typed env, `notFoundComponent`, correct `X-Forwarded-Proto`, CP paths redirected.
- Accent contrast now passes WCAG AA, plus `color-scheme` and Tailwind `source(none)`.
- `baseCpUrl` pinned.

**Deferred to their phases:**
- Per-renderer error pages: completed in Phases 3–4.
- Live Preview / Craft page lifecycle in the Inertia root view: Phase 6.
- Inertia SSR scoped to `inertia.*` via `@inertiajs/vite`, and `config/inertia.php` with `pages.paths`: completed in Phase 4.
- `config/cors.php` for `/api`: Phase 5.
- `storage:link` before the images volume: Phase 1.
- Errors `_error.twig` / `_503.twig`: Phase 2.
- Typed Inertia shared props: completed in Phase 4.
- Optionally pin the CP to one host. The `/admin` login redirect currently stays on the request host even with `baseCpUrl` set.
- DDEV: `additional_hostnames: [twig.my-craft-project, blade.my-craft-project, inertia.my-craft-project, headless.my-craft-project]`; `ddev restart`.
- Craft site base URL = `$PRIMARY_SITE_URL` (Twig host); env vars per renderer host (`TWIG_URL`, `BLADE_URL`, …) in `config/showcase.php`.
- `routes/web.php`: landing page, domain groups, `api` → `GqlApiController`.
- Tailwind 4 design tokens + base layout. One CSS entry shared by all renderers.
- `npm install`; Vite inputs for site CSS, Inertia app and shared UI.
- **Done when:** all four hosts respond (placeholder pages) and the switcher works.

### Phase 1 — Content model + seed content ✅ done 2026-11-12
Name: **The Kiln House**, a museum of making in Stoke-on-Trent.
- Model: 8 section entry types, 9 page-builder blocks, 27 fields and an `images` volume on the Laravel `public` disk. All of it is in project config, built by `showcase:schema`.
- Seeded 40 entries plus singles via `showcase:seed`: 6 topics, 8 artists, 6 exhibitions, 8 events, 6 news articles, 6 pages, Home and Site settings.
- Images: 62 openly licensed photos from Wikimedia Commons, credited on each asset. One query ("victorian pottery") found no image.
- GraphQL: read-only "Headless" schema + token via `showcase:graphql`. Verified: `entryCount` 40, no untitled entries, page builder/table/map/asset credit data all queryable.
- Twig: placeholder section templates resolve every entry URI.
- Follow-ups:
  - Image relevance varies. Curate replacements in Phase 6, and consider a contact user-agent if more Commons fetching is needed (anonymous clients get 429s).
  - The image cache in `storage/app/showcase-seed` (19 MB) is gitignored by Laravel's storage rules, so a fresh clone re-downloads.
- Review fixes (2026-11-12): pass 2 now runs for entries created in the current run (it used to rely on a 30-minute window, which broke resuming after a crash). Singles are no longer overwritten on re-runs. PNGs keep their extension. Image misses are cached in `misses.json`, so a re-run is offline (about 2 s). The author is the first admin, not user ID 1.
- **Done when:** the CP shows a fully populated site, and GraphiQL can query every section. ✅

### Phase 2 — Twig (reference implementation) ✅ done 2026-11-12, reviewed and fixed 2026-11-13
- Every route in the parity contract renders through native Craft routing: shared layouts, cards, breadcrumbs, nested pages, related content, six-item pagination, search (empty/malformed/XSS-safe) and all nine Matrix blocks. The map progressively enhances an OpenStreetMap embed with lazily loaded Leaflet.
- Design: BYQ Supply's Culture Exchange used as **inspiration and foundation** (poster hero, programme rows, closing wordmark; Inter Tight + Playfair Display). Palette refreshed on 2026-11-13 to our own "slip and fire": bisque paper, iron-oxide ink, **terracotta** `#ad4420` actions and events band, and **pale slip** quote bands. The hero is now light (BYQ's teal, lilac and mint are gone). It will be reworked into an original identity before launch. Notes: `docs/design/art-direction.md`.
- **Review fixes (2026-11-13):**
  - Removed the vendored motion/moments libraries, whose `.btn--primary:hover` rule dropped button contrast to 1.6:1. The effects actually used are now plain CSS.
  - Removed the checker's fake meta tags and dead fonts and templates; `.taste-skill/` is gitignored.
  - Eager-loaded images and transforms against one shared transform contract. Query counts: listings 66 → 22, exhibition 122 → 47, home 61 → 36.
  - Moved home facts and the visit image into Craft fields (`heading`, `eyebrow`, `tagline`, `intro`, `visitImage`, `admission`). The asset is no longer looked up by filename.
  - Upcoming-only, date-sorted event programmes. Card dates show the year.
  - `?page=` past the end is a 404, and `/index` is gone. Canonicals use `entry.url`.
  - Links skip disabled targets. `og:image` is a 1200×630 crop. `srcset` covers 480/960/1600.
  - `_503`/`_error` render without a database (proved by a test with an unreachable DB).
  - `ddev composer test` runs the 29 tests (183 assertions) instead of skipping 27 of them.
- **Follow-up review fixes (2026-11-13):** short Home headings render once, including single-word headings; listing and programme event cutoffs both use the current timestamp; responsive images use Craft’s blurred placeholders; pagination regression data uses a frozen fixture clock and transaction-scoped event dates. Error fixtures explicitly drop the parent PHPUnit database overrides. Phase 2 checks pass: **32 tests / 187 assertions**, Pint and production build.
- Still open (Phase 6): contact form, cross-renderer screenshot parity suite, an accessibility/performance comparison, and the rest of the original visual identity (hero treatment, signature details). Done 2026-11-13: the renderer switcher moved to a sticky top bar on every page, and exhibitions gained a `permanent` flag. Also 2026-11-13: all styling moved to Tailwind 4 utilities and template partials (theme tokens in `app.css`, no component CSS), checked pixel-for-pixel against the previous build. Corners are 4px everywhere.
- **Done when:** every route in the parity contract renders and passes a manual design review. ✅

### Phase 3 — Blade ✅ complete (2026-11-13)
- Native Blade pages now cover Home, exhibitions/events/journal listings and details, artists and galleries, structure pages and children, topics, search and credits. The Phase 0 placeholder and its unused layout have been removed.
- `SiteViewData` (originally `BladeViewData`, shared with Inertia in Phase 4) prepares CMS values in PHP. Anonymous components reproduce Twig’s header/footer, cards, images, actions, prose and pagination; `<x-builder.block>` dispatches all nine Matrix block types in editorial order. Responsive images, focal points, placeholders, locale dates and metadata follow the Twig contract. Internal links stay on Blade; canonical URLs point to Twig.
- Craft integration: `pageTemplate()` and lifecycle directives inject assets; root page templates demonstrate native `@craftPaginate`; credits use Craft’s dependency-aware query cache shared with Inertia, invalidated on saves and bypassed for preview/token requests. Public Blade 404s use the full layout, while 500/503 pages render without a database. Search handles empty/no-result queries, escaped input and pagination, with `noindex` metadata.
- **Automated parity:** all 46 discovered seeded public routes are compared against Twig for content, main DOM structure, attributes/classes, links and metadata. Additional fixtures exercise all nine blocks on Home/Contact/nested Contact, search states, fixed-clock event cutoffs and pagination, private/missing routes and database-free errors. `ddev composer test`: **85 tests / 1,408 assertions passed**. Pint, production build, JavaScript syntax checks and `git diff --check` pass.
- **Browser/visual checks:** search submission and page 2 preserve the query and Blade host; the mobile menu navigates correctly; Visit upgrades its fallback map to Leaflet with no horizontal overflow or broken images. Full-page Home and Visit screenshots compared at **1440px and 390px** with reduced motion: below the renderer bar, both mobile pairs match pixel-for-pixel; each desktop pair differs by only 24 pixels at rounded image corners. The renderer bar intentionally identifies the active renderer. Cross-renderer screenshot automation for all four implementations remains Phase 6.
- **Subagent review fixes (2026-11-13):** unlabeled entry booking links keep “Book your place”; links to the bare Twig origin (including queries/fragments) stay on Blade; Home reuses its prepared lead image; error exclusions respect the configured action trigger. Added regression coverage for these links, Topic-only cards, exception privacy/debug handling, API/JSON/CP exclusions and preserved error headers.
- **Done when:** visual parity with Twig. ✅

### Phase 4 — Inertia (React) ✅ complete (2026-11-14)
- Native React pages now cover Home, all listings/details, artist galleries, structure pages and children, topics, search and credits. All nine Matrix blocks preserve editorial order and Twig markup. The original Inter Tight/Playfair pairing is retained; the foundation page is removed from Inertia.
- `SiteViewData('inertia')` prepares CMS data; `SitePageResource` serializes sanitized HTML and pagination while rejecting unresolved objects. Typed React components in `resources/js/ui/` remain reusable for the headless renderer. Internal links use Inertia navigation, external/media/mail links remain native, and canonicals point to Twig.
- The site has its own middleware/root view, React 19, Inertia v3, lazy page resolution and client/SSR builds through `@inertiajs/vite`. SSR excludes CP/other hosts. Native 404/500/503 responses use v3's exception API with explicit site middleware/root resolution; infrastructure error props require no database. Error headers and API/CP behavior are preserved.
- Search uses Inertia `<Form>` and a generated Wayfinder route helper. Generation runs before dev/build/typecheck; generated files are ignored. Shared Laravel validation errors render accessibly (verified with an isolated validator/session fixture). The real contact form remains Phase 6. Menu/poster/map effects clean up on navigation; Leaflet is lazy-loaded and disposed while retaining an iframe fallback.
- **Automated parity:** all **46 public routes** compare SSR content, main DOM structure/attributes/classes, metadata and links against Twig. Fixtures additionally cover all nine blocks on Home/Contact/nested Contact, short headings, booking and origin-link edges, search states/escaping, shared form errors, fixed-clock event pagination, native errors and SSR boundaries. The landing smoke test uses the seeded live-site environment consistently with the other renderer tests. **142 tests / 2,554 assertions pass**, plus TypeScript, Pint, client/SSR builds, JavaScript syntax checks and `git diff --check`.
- **Visual/browser parity:** full-page Home, Visit and artist-gallery screenshots compared at **1440px and 390px** with reduced motion, excluding the intentionally different renderer bar. Home matches pixel-for-pixel at both sizes; Visit and gallery match exactly on mobile and differ by only 24 rounded-image-corner pixels on desktop. Browser checks confirm client navigation, search/page 2 query preservation, menu/Escape and map teardown/remounting, with no console warnings/errors. Home has no horizontal overflow or broken images at **320/390/768/820/1024/1440px**. Four-renderer screenshot automation remains Phase 6.
- **Docs checked:** Inertia v3 [links](https://inertiajs.com/docs/v3/the-basics/links), [forms](https://inertiajs.com/docs/v3/the-basics/forms), [validation](https://inertiajs.com/docs/v3/the-basics/validation), [error handling](https://inertiajs.com/docs/v3/advanced/error-handling) and the installed adapter source. In particular, native errors use `handleExceptionsUsing()`, `withSharedData()`, `usingMiddleware()` and `rootView()` for early-middleware failures.
- **Subagent review fixes (2026-11-14):** same-origin media, CP, API and other reserved endpoints now use native anchors; navigation and PHP route exclusions share configured prefixes. Empty quotes and optional map values match Twig without rendering “null”; coordinates remain nullable in shared data to preserve Blade arithmetic. Both review agents rechecked the fixes. The full PHP suite passes **142 tests / 2,554 assertions**, plus **27 Node navigation tests**, TypeScript, Pint and both builds. Renderer-specific controller orchestration is retained intentionally; shared preparation and parity tests guard consistency.
- **Review follow-up (2026-11-16):** DDEV supervises built SSR and successful builds restart it; missing-bundle startup waits safely. Added navigation focus/status announcements, trimmed redundant image props, expanded native HTTP errors, shared listing configuration and allowed dotted editorial slugs. The original font pairing remains. Runtime/deployment guidance, measured raw/gzip payload savings and browser verification: [Inertia runtime](inertia-runtime.md). Checks: **151 PHP tests / 2,647 assertions**, **37 Node tests**, TypeScript, Pint and client/SSR builds.
- **Done when:** parity, plus client-side navigation and form errors work. ✅

### Phase 5 — Headless (TanStack Start) ✅ complete (2026-11-16)
- TanStack Start/React SSR now covers Home, all listings/details, artist galleries, structure/nested pages, topics, search, credits and full 404s. All nine Matrix blocks use shared React presentation in `resources/js/ui/`; Home/Entry/Listing/Credits presentation is also shared with Inertia. The font pairing and canonical Twig design are retained.
- Native GraphQL operations and generated TypeScript documents/types cover settings, content, responsive images, links, relationships and pagination. Server-only modules and a validated server function retain the private token. Independent queries run in parallel; API errors return a private 503. No direct CMS database or PHP view-data calls are used.
- Search is a native GET form enhanced with TanStack navigation, with standard URLSearchParams for plain text and a Unicode-aware limit. Router head metadata includes error pages. Navigation focus/status announcements run after rendered transitions; menu, poster and lazy maps clean up. Listing configuration is shared across renderers. Image URLs are static disk URLs, with transforms generated before returning them.
- DDEV manages the headless development/SSR/HMR daemon through the existing hostname proxy. The Nitro production build was also exercised. CORS is limited to `/api`, the headless origin and explicit headers, without credentials or schema overrides. Public build assets were scanned for the real server credential; no leakage. Dependency audit reports no vulnerabilities.
- **Parity/checks:** all **46 public routes** match Twig for content, main DOM/classes/attributes, URLs and metadata; header/footer and 404 parity pass separately. Native-GraphQL fixtures verify all nine blocks on Home/Contact/nested Contact without saving seeded content. Search states/escaping/pagination and edge status checks pass. Full suite: **194 tests / 3,935 assertions**; built headless/CORS: **43 tests / 1,288 assertions**; **37 root + 7 headless Node tests**, both TypeScript checks, Pint, codegen and all builds pass.
- **Browser checks:** keyboard SPA navigation, search announcements/input focus, history, mobile menu/Escape and map teardown/remount pass without JavaScript warnings/errors. At **1440px and 390px**, both fonts load with no overflow or broken images; screenshots were inspected. A production worker with invalid backend credentials returns 503, maintenance HTML and noindex metadata without diagnostics. Automated four-renderer screenshot comparisons remain Phase 6.
- **Docs checked:** TanStack Start server functions, execution model, import protection, Router head management, Nitro hosting and the installed package source. Commands, environment/deployment requirements and verification details: [Headless renderer](headless-renderer.md). Draft/preview-token support remains a stretch item.
- **Review follow-up (2026-11-16):** restored Twig’s modal body scroll lock and added a live wheel/Escape check. Per the demo-simplicity decision, internal Markdown uses portable root-relative links or native Craft URI references; all four renderers are tested without HTML rewriting or an added parser dependency. Normal GET search/pagination is the parity contract. PHP-only duplicate/bracket-array precedence is deliberately not emulated. Regression coverage includes numeric/boolean/JSON-looking search text, quoted phrases, Markdown bodies and public builder content.
- **Done when:** parity with zero calls to Laravel except `/api` and `/contact`. ✅ (`/contact` form remains Phase 6; images are static public-disk assets.)

### Phase 6 — Showcase polish ✅ complete (2026-11-16)
- **Contact demo:** native required/email validation, a dismissible politely announced toast, and no submission request, backend endpoint, mail or persistence. Disabled SSR controls prevent accidental use before handlers attach. Shared behavior covers all four renderers; browser tests cover invalid values, success, dismissal/focus, Enter/no requests and JavaScript disabled. Demo text explicitly says nothing is sent or saved.
- **Live Preview:** four native targets on all seven public sections; idempotent `showcase:preview-targets` command and project config. Native Craft middleware/placeholders handle existing, renamed, new and unpublished drafts. Explicit site scope avoids a beta query edge; non-Twig targets use the canonical URI for renamed drafts. Headless forwards temporary tokens only to its fixed GraphQL server. Ordinary requests exclude unpublished content. No custom preview controller or plugin. Details: `docs/headless-renderer.md`.
- **Eloquent extra:** a small CollectionLoan model/table and native EloquentElement wrapper demonstrate Craft's generated CP list/editor and bidirectional model synchronization. No custom CP views/controllers/API, contact data or automatically inserted demo rows. A transaction/rollback regression verifies model/element creation and updates, validation, registration and cleanup. Details: `docs/eloquent-element.md`.
- **Screenshot parity:** **122/122 browser checks pass**: 49 routes × desktop/mobile × three candidates against Twig = **294 comparisons**. Full-page dimensions match; desktop max 0 counted changed pixels, mobile max 1, within the unchanged 32-pixel tolerance. Tests also verify loaded fonts, images/posters, no overflow, menus, history, search, SPA document preservation and contact. Masks/exclusions (renderer label, external map canvas, native video controls) are explicit in `tests/browser/README.md`; real photographs, posters and copy remain compared. Fixed a React text-run split that shifted mobile card dates by 1/64px.
- **Accessibility:** axe WCAG 2.2 AA checks plus keyboard, skip/menu/focus, search, contact, reduced-motion and reflow checks. Manual inspection caught invisible light-text button focus rings; a two-color ring and forced-colors fallback now have regression coverage. Focus is not obscured by the toast. Evidence and human acceptance limits: `docs/phase6-quality.md`; this is not a claim of full WCAG conformance.
- **Comparison:** README and root landing explain all four approaches and runtime tradeoffs. The landing consumes committed built-asset local-lab metrics for TTFB, HTML/gzip payload, LCP and CLS. Reports distinguish cold browser/warm application caches, throttling and medians from field Core Web Vitals. Performance capture is serial after other tests finish. A native critical-font preload addresses the measured Inter Tight discovery delay without changing the font pairing; the final report includes the before/after recheck. Lighthouse median performance is **99 / 99 / 96 / 95** (Twig/Blade/Inertia/headless), accessibility **100 throughout**. The prior Inertia CLS outlier did not recur, but React simulated LCP increased; the report records that tradeoff rather than claiming a universal speed improvement.
- **Validation:** full PHP run **196 tests / 3,987 assertions**, followed by final preview/Eloquent regressions **3 tests / 84 assertions** including the newly added unpublished-preview case. **37 root + 8 headless Node tests**, both TypeScript checks, GraphQL codegen, client credential-boundary check, Pint and root/client/SSR/headless builds pass. The focused run covers the additional preview case added after the full run. A final **20/20 contact + Home/Contact parity smoke run** passes after the focus/font changes, using native Chrome discovery. Development/HMR is restored after the built-asset measurements.

- **Phase 6 review (2026-11-16):** independent spec/standards subagents identified audit/reporting gaps. All three audit tools now reject actual loaded development clients or missing resource evidence. The landing hides failed, partial, development, malformed or incomplete benchmark reports. Regression checks added; final PHP suite **214 tests / 4,039 assertions**, Node **46 root + 8 headless**, both TypeScript checks/builds, Pint, credential boundary, **20 contact/parity browser checks**, root desktop/mobile accessibility and real dev-rejection/production-acceptance checks pass. Curated timing results remain unchanged.

- **Laravel/Craft follow-up (2026-11-17):** trusted hosts use escaped, anchored patterns; proxy addresses load from native `trustedproxy.proxies` configuration so `config:cache` works. `SitePageData` shares Blade/Inertia route resolution while preserving native rendering and pagination. Builder relations and image transforms use Craft eager loading; regression checks assert bounded query counts as galleries, image blocks and related blocks grow. Credits use native dependency-aware query caching before the asset/film reads, replacing the content-hashed Blade fragment cache. Regression coverage checks saved credit/caption invalidation, preview/token bypass and isolation, production host rejection, forwarded headers and a separate cached-config boot.

  - Validation: **230 PHP tests / 4,084 assertions**, followed by the final trusted-host/proxy checks (**15 tests / 26 assertions**); **46 root + 8 headless Node tests**; both TypeScript checks, root client/SSR and headless builds, Pint and the client credential-boundary check pass. All **122 browser checks** pass, including **294 screenshot comparisons over 49 routes**: exact dimensions, desktop maximum **0** changed pixels and mobile maximum **1**, with existing exclusions/tolerances unchanged. Development/HMR restored after built-asset checks.

- **Follow-up subagent review (2026-11-17):** standards review found a minute-boundary race in the credits regression because Craft includes the live-status timestamp in query cache keys. The fixture now freezes/restores time with Laravel's native testing trait. Spec review found no application defects; direct saved image-block and native builder preview/isolation checks were added. A rerun exposed Vite optimizer cache contention between SSR harnesses and the managed dev server; all three harnesses now use native `optimizeDeps: { noDiscovery: true, include: [] }`. Both reviewers verified the fixes. Final checks pass: **230 PHP tests / 4,088 assertions**, **46 root + 8 headless Node tests**, both TypeScript checks, root client/SSR and headless builds, Pint, credential boundary and **122 browser checks / 294 screenshot comparisons** over 49 routes. Dimensions match exactly; desktop maximum **0** changed pixels, mobile maximum **1**. Headless development/HMR restored and checked after the built run.

### Phase 7 — Railway Hobby (code prepared; deployment not authorized)
- Target: one sleeping web service for Twig, Blade, Inertia SSR and TanStack Start, plus always-on PostgreSQL. Base domain + wildcard use Hobby's two custom-domain slots; `/app/storage` persists public files, sessions, file cache and Passport keys.
- Native IaC lives in `.railway/railway.ts`; production Docker/Caddy/Supervisor/start/release files live under `deploy/railway` and the root Dockerfile. Native Laravel `/up` checks the database and both Node workers; headless has a native internal readiness route. Craft's on-demand queue is retained; no idle poller or scheduler is provisioned for a demo with no scheduled tasks.
- Scope: prepare and validate locally only. No Railway resources, variables, DNS records, source connections, plans applied or deployments. A live plan needs an explicitly linked project. Actual hosted sleep/wake, domain verification and content setup remain rollout gates.
- Setup, limitations and serverless estimate: `docs/railway-deployment.md`. Illustrative quiet-demo budget $5–10/month including Hobby's minimum; actual usage pending an authorized deploy.
- Local validation: **237 PHP tests / 4,103 assertions**, **46 root + 8 headless JavaScript tests**, both frontend TypeScript checks, Pint, offline IaC validation and client credential boundary pass. The production image passes 16 SSR page checks, persistent media/key recreation and both Node worker readiness failure/recovery checks. All **122 browser checks / 294 screenshot comparisons** pass over 49 routes: exact dimensions, desktop maximum **0** changed pixels and mobile maximum **1**, without changing tolerances. Inertia search now preserves custom ports. Actual hosted sleep/wake remains unverified.
- **Follow-up subagent review (2026-11-17):** independent standards and spec reviews found no actionable issues; no application fixes were required. Targeted rerun passes **22 deployment/host/proxy PHP tests / 41 assertions**, **46 root + 8 headless JavaScript tests**, both frontend TypeScript checks, offline IaC validation and shell/Node syntax checks. The existing production image passes a fresh isolated boot, **16 SSR pages**, container recreation with persisted media/license/OAuth keys, both Node worker failure/recovery checks and the credential boundary (**11 public assets**). All **24 desktop/mobile contact, navigation and search browser checks** pass. The full-suite and screenshot-parity results above remain the latest full baselines; their artifacts were preserved. Temporary copied credentials, database and volumes were removed after checking. No deployment or Railway mutation occurred.

---

## Risks / watch list
- **Beta churn:** Craft 6 betas may change APIs and project config. Pin versions, re-test on each beta, don't hand-merge project config across versions.
- **Inertia front end is undocumented** for Craft. We own the middleware; native Live Preview regressions now pass, but recheck on each beta.
- **Live Preview for headless** forwards native tokens to GraphQL; explicit site scope and canonical-URI targeting work around beta query behavior. Recheck those assumptions on beta updates.
- **No core rich-text field** (CKEditor is a plugin). Long-form copy uses the Markdown field, which is itself a Craft 6 feature.
- **`headlessMode` must stay off** (Twig needs site routing). Headless is served by GraphQL only.
- **Licensing:** original copy and properly licensed images only; don't reuse Europa Museum's content or design.
