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
- Per-renderer error pages (Blade/Inertia currently get Craft's Twig 404): Phases 3–4.
- Live Preview / Craft page lifecycle in the Inertia root view: Phase 6.
- Inertia SSR scoped to `inertia.*` via `@inertiajs/vite`, and `config/inertia.php` with `pages.paths`: Phase 4.
- `config/cors.php` for `/api`: Phase 5.
- `storage:link` before the images volume: Phase 1.
- Errors `_error.twig` / `_503.twig`: Phase 2.
- Typed Inertia shared props: Phase 4.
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
- Still open (Phase 6): contact form, cross-renderer screenshot parity suite, an accessibility/performance comparison, and the rest of the original visual identity (hero treatment, signature details). Done 2026-11-13: the renderer switcher moved to a sticky top bar on every page, and exhibitions gained a `permanent` flag. Also 2026-11-13: all styling moved to Tailwind 4 utilities and template partials (theme tokens in `app.css`, no component CSS), checked pixel-for-pixel against the previous build. Corners are 4px everywhere.
- **Done when:** every route in the parity contract renders and passes a manual design review. ✅

### Phase 3 — Blade
- Domain group + controllers, Blade components mirroring the Twig partials (`<x-builder.block :block="$block"/>`), Craft directives (`@craftHead`, `@craftCache`, `@craftPaginate`).
- **Done when:** visual parity with Twig (see Phase 6 check).

### Phase 4 — Inertia (React)
- Own `HandleInertiaRequests` (site), root view, React 19 + Inertia v3 + `@inertiajs/vite`.
- Shared UI components in `resources/js/ui/` (pure presentational, typed props). Page components in `resources/js/inertia/pages/`.
- Controllers serialise elements into typed DTO arrays. The same shapes are reused for GraphQL fragments.
- Wayfinder for typed route helpers.
- **Done when:** parity, plus client-side navigation and form errors work.

### Phase 5 — Headless (TanStack Start)
- `/headless` workspace: TanStack Start + React 19, imports `resources/js/ui/`.
- GraphQL queries with codegen types (`graphql-codegen` against the Craft schema). SSR loaders per route.
- DDEV daemon + exposed port. Draft/preview support via preview tokens (stretch).
- **Done when:** parity with zero calls to Laravel except `/api` and `/contact`.

### Phase 6 — Showcase polish
- Playwright suite that loads each route on all four hosts and compares screenshots. This is the parity proof.
- Live Preview: one preview target per renderer on each section.
- Performance panel (TTFB, payload size per renderer) and a README/landing write-up comparing the approaches.
- Eloquent element extra, contact form, accessibility pass (WCAG 2.2 AA).

### Phase 7 — Deploy (closer to GA)
- Candidates: Laravel Cloud or Forge for the Craft app (one app, three subdomains), Node host for TanStack Start, wildcard DNS on `site-name.co.uk`.
- Queue worker, scheduler cron, Passport keys, `CRAFT_RUN_QUEUE_AUTOMATICALLY=false`.

---

## Risks / watch list
- **Beta churn:** Craft 6 betas may change APIs and project config. Pin versions, re-test on each beta, don't hand-merge project config across versions.
- **Inertia front end is undocumented** for Craft. We own the middleware; Live Preview inside Inertia is unverified.
- **Live Preview for headless** needs preview tokens passed through to GraphQL.
- **No core rich-text field** (CKEditor is a plugin). Long-form copy uses the Markdown field, which is itself a Craft 6 feature.
- **`headlessMode` must stay off** (Twig needs site routing). Headless is served by GraphQL only.
- **Licensing:** original copy and properly licensed images only; don't reuse Europa Museum's content or design.
