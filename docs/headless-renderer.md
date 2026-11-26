# Headless renderer — TanStack Start

The headless host renders the same Craft content through native GraphQL queries.
It never calls a Laravel page-data endpoint or reads the CMS database. Its only
application request to Laravel is `/api`; images use static URLs on the public
storage disk. The contact form remains Phase 6. Native Craft Live Preview tokens are forwarded
server-side to the fixed GraphQL endpoint.

## Run and build

DDEV supervises the Vite development server on port 3000, behind the existing
headless nginx proxy. HMR and development SSR are provided by TanStack Start/Vite.

```sh
ddev exec --dir /var/www/html/headless npm ci
ddev exec supervisorctl restart webextradaemons:headless
ddev exec --dir /var/www/html/headless npm run typecheck
ddev exec --dir /var/www/html/headless npm test
ddev exec --dir /var/www/html/headless npm run build
ddev exec --dir /var/www/html/headless npm run check:boundary
```

Copy `headless/.env.example` to `headless/.env` when creating an environment and
run `ddev artisan showcase:graphql` to write the read-only token. `GRAPHQL_URL`
must point to the backend's actual virtual hostname, not a localhost URL with an
assumed Host-header override. Inside DDEV, the Twig hostname resolves directly to
the web container. Outside DDEV, use the backend's HTTPS `/api` URL.

The `VITE_*` values are public build-time configuration. `GRAPHQL_TOKEN` and
`GRAPHQL_URL` are server-only environment variables; never prefix credentials
with `VITE_`. Scripts load an optional local `.env`, while explicitly supplied
environment variables take precedence. Restart the daemon after changing server
credentials. Do not commit `.env`.

The production artifact is `headless/.output`; run `npm start` in that workspace
under a process manager, supplying the server environment and `PORT`. Restart the
production worker after deploying a new build. Install both repository workspaces
for builds: the shared stylesheet imports the root Fontsource packages. Vite's
allowlist permits only the headless workspace, shared UI/CSS, map module and font
package directory. React and Leaflet are deduplicated for shared components.

## Queries and types

- `src/gql/queries.graphql` contains the image/card/builder/link fragments and
  Page, Settings, Collection and Credits operations.
- `npm run codegen` introspects the private read-only schema, then generates
  `src/gql/generated.ts`. Commit generated operation types/documents after schema
  or query changes. The introspection snapshot is ignored; builds use the committed
  generated file without requiring a live API or build-time credential.
- The typescript-operations 7 plugin emits its own input types; keep the two
  plugins in codegen.ts together to avoid duplicate declarations.
- `src/graphql.server.ts` enforces the server boundary, fixed upstream, trusted
  documents and a ten-second timeout. GraphQL error details never become browser
  props. `src/pages.functions.ts` validates the public page URL before resolving it;
  TanStack Start's default server-function CSRF middleware remains enabled.
- Queries for independent settings/content run in parallel. Entry relationships
  are resolved through GraphQL, including reverse relationships with
  `relatedViaField`, rather than additional PHP endpoints.
- CORS applies only to `/api`, allows the headless origin, POST/OPTIONS and explicit
  headers, and excludes credentials and `X-Craft-Gql-Schema`. The private token is
  held by Node, not browser code. CORS is not an authentication mechanism.
- A tooling-only override updates graphql-config's minimatch dependency to the
  patched 11.x release. Code generation and the dependency audit pass with it.

## Rendering contract

`resources/js/ui/pages` contains shared presentation for Home, Entry, Listing and
Credits. Inertia and headless supply their own layout/link adapters. Search uses a
native GET form enhanced with TanStack navigation. Both headless routes use SSR
loaders; search changes participate in loader dependencies. Head tags use the
router's `head` API, including not-found responses. Error handling renders a full
404 layout and a minimal, private 503 when GraphQL fails.

`src/site-data.ts` prepares the presentation contract from generated GraphQL types.
It preserves Matrix order, placeholders, focal points, dimensions, relationships,
link status, and British dates in the CMS's configured Europe/London timezone.
The router uses standard URLSearchParams for plain GET-form text; search input has a Unicode-aware length limit.
Listing copy/order is shared by all renderers in `resources/js/ui/listings.json`,
which Laravel loads through `config/showcase.php`.

TanStack anchors retain router handlers while preserving Twig's absolute hrefs,
classes and explicit aria-current values. Reserved endpoints and known file
extensions remain native anchors. The shell announces completed page renders and
focuses main without changing restored scroll positions; search input focus is
retained. Mobile menu, poster and lazy Leaflet effects clean up on navigation.

The public disk's Craft transformer generates a missing transform before returning
its URL. This avoids `/actions/assets/generate-transform` calls, request-host URLs
and different pending-image responses between renderers. A cold transform costs
server work once; warm the image cache before production traffic.

## Portable content and query scope

Use ordinary root-relative Markdown links for internal content, such as
`[Visit](/visit)`. For entry references, Craft supports
`[Visit](/{entry:ID:uri})`; the URI remains current when the entry moves. Use `/`
for Home. These work in Twig, Blade, Inertia and GraphQL HTML without an extra
HTML parser, renderer-specific rewriting or a custom Markdown flavor. Explicit
absolute URLs retain their destination, including a URL to another renderer.
Images and external links remain absolute where appropriate.

The search form sends one `q` and pagination sends one `page`. Their normal GET
behavior is compared across renderers, including text such as `123`, `false`,
`null` and quoted phrases. TanStack's documented parser/serializer configuration
uses the browser's URLSearchParams rather than interpreting this text as JSON.
PHP-specific precedence for mixed duplicate and bracket-array parameters is not
part of the demo contract; we do not add a compatibility parser to reproduce it.
The native validation, CMS data boundary and pagination range checks remain.

## Native Live Preview

Run `ddev artisan showcase:preview-targets` once on an existing install (project
config already includes these targets). It updates only preview configuration on
Home, Exhibitions, Events, News, Artists, Pages and Topics; Site Settings has no
public page. New schema installs use the same four targets. Each section exposes
Twig, Blade, Inertia and Headless, with native auto-refresh enabled. Target URL
formats use Craft's environment-variable parsing; Home maps to `/`. Twig uses
the draft's native URL. Blade, Inertia and Headless target the canonical URI so
Craft's query placeholders also substitute a draft after its slug changes (the
beta's generic URI query filters before replacing the canonical result). Canonical
URLs remain on Twig.

Craft 6 beta.1's `HandleTokenRequest` validates its temporary native route token,
then `PreviewRequestPreparer` installs the draft/revision as a placeholder. Twig,
Blade and Inertia already run this middleware and use native element queries;
no custom draft resolver is necessary. Blade/Inertia URI queries explicitly select
the current site, and the GraphQL Page operation explicitly selects this project's
`default` site. In beta.1, the draft-placeholder query condition runs before
implicit site normalization; explicit native site scope is necessary for brand-new
saved drafts without a published canonical. Draft/status scopes stay native and
ordinary requests still exclude unpublished content. The installed beta exposes these targets
and the Live Preview payload in Solo without an edition gate.

Headless reads the default `token` query parameter and forwards it as
`X-Craft-Token` on every GraphQL query for that page. The native encrypted
`x-craft-live-preview` / `x-craft-preview` marker is forwarded as
`X-Craft-Preview-Token` so Craft recognizes the preview request. Craft remains the
authority for validity, expiry and draft access; the front end never mints tokens.
If changing Craft's `tokenParam`, update `previewFromUrl` to match it.

The upstream URL stays fixed in the server environment. Fetch disables caching
and rejects redirects, preventing either credential from being forwarded to an
unexpected upstream. The permanent GraphQL bearer remains server-only. Temporary
preview credentials are intentionally present in the author's preview URL; preview
page metadata requests no indexing, and the page server function returns private
no-cache responses. Ordinary and invalid-token requests retain published content.

Use the CP's Preview button and target selector; saving the editor's draft refreshes
the selected renderer iframe using Craft's native preview workflow. The refresh
contract uses a full iframe request, including Inertia and TanStack Start. No custom
preview session, signing scheme, page-data API, or iframe-resizer is installed.

`LivePreviewTest` creates a temporary draft, checks its title and a subsequent saved
change, including a renamed draft slug, on all four actual hosts, checks ordinary/invalid-token requests and CP login
isolation, plus brand-new saved drafts and disabled unpublished canonicals. It
then removes temporary entries and route tokens in `finally`. It never
edits the canonical seeded entry. Run it inside DDEV. Node preview regressions
assert fixed-upstream forwarding, malformed-token handling and clean ordinary
requests.

## Verification

- Every one of the 46 seeded public routes is compared with Twig for visible
  content, main DOM/classes/attributes, URLs and metadata. Header/footer and full
  404 parity are checked separately.
- Fixtures send in-memory Matrix entries through Craft's actual GraphQL schema,
  then render the normalized blocks through Vite/React SSR. All nine blocks are
  compared on Home, Contact and a nested Contact page without saving content.
- Search covers results, pagination, empty input/results, numeric/boolean-looking text, quoted text, JSON-looking text and escaping. Status checks cover missing routes, excessive/invalid
  page numbers, array values, uppercase paths and trailing slashes.
- `HeadlessSiteTest` runs against the DDEV daemon. Set
  `SHOWCASE_HEADLESS_TEST_URL=http://127.0.0.1:3001` to run the same checks against a
  separately started production build.
- Browser checks cover keyboard client navigation, search announcements/input focus,
  history, mobile menu/Escape, and map teardown/remounting, with no JavaScript
  warnings/errors. At 1440 and 390 pixels both fonts load, with no overflow or broken
  images. Screenshots were inspected at both sizes; automated four-renderer screenshot
  comparisons remain Phase 6.
- A production worker with an invalid backend credential returns 503 with the
  maintenance page, a noindex tag and no upstream diagnostics. Public build assets
  are scanned for the real server token by `npm run check:boundary`.

Latest review follow-up checks (2026-11-16): **194 PHP tests / 3,935 assertions**,
**37 root + 7 headless Node tests**, and **43 production headless/CORS tests /
1,288 assertions** pass. TypeScript, Pint, the production build and credential
boundary check pass. A real-browser wheel check confirms background scrolling is
locked while the mobile dialog is open and restored after Escape.

## Primary documentation checked

- [TanStack Start server functions](https://tanstack.com/start/latest/docs/framework/react/guide/server-functions)
- [Execution model](https://tanstack.com/start/latest/docs/framework/react/guide/execution-model)
- [Server-only import protection](https://tanstack.com/start/latest/docs/framework/react/guide/import-protection)
- [Custom search serialization](https://tanstack.com/router/latest/docs/guide/custom-search-param-serialization)
- [Craft reference tags](https://craftcms.com/docs/5.x/system/reference-tags.html) (verified against installed Craft 6 and all four renderers)
- [Router head management](https://tanstack.com/router/latest/docs/guide/document-head-management)
- [Nitro hosting](https://tanstack.com/start/latest/docs/framework/react/guide/hosting)

The installed TanStack Start 1.169.5 and Router 1.170.46 source was also checked for
validator, link-adapter and onRendered behavior. Craft's installed GraphQL schema
and resolvers are the authority for the Craft 6 beta field contracts.

Preview references: [Craft decoupled previews](https://craftcms.com/docs/5.x/reference/element-types/entries.html#previewing-decoupled-front-ends) and [drafts and revisions](https://craftcms.com/docs/5.x/system/drafts-revisions.html). The installed Craft 6 beta source, including `Http/PreviewRequestPreparer.php`, `Http/Middleware/HandleTokenRequest.php`, `Http/ElementPreview.php` and `Http/ViewModels/SectionEditViewModel.php`, was checked against these contracts.
