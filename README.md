# The Saggar Yard · Craft 6 showcase

A museum of ceramics and making. The fictional site shares one Craft content model across Twig, Blade, Inertia/React and TanStack Start/GraphQL. The renderer bar switches the same path and search query between hosts. The lockfiles pin the Craft 6 beta and the renderer versions used here.

**[Open the live showcase](https://saggaryard.com/)** or open the same exhibition in [Twig](https://twig.saggaryard.com/exhibitions/liquid-light), [Blade](https://blade.saggaryard.com/exhibitions/liquid-light), [Inertia](https://inertia.saggaryard.com/exhibitions/liquid-light) or [TanStack Start](https://headless.saggaryard.com/exhibitions/liquid-light). Use the bar at the top of each page to switch renderers.

## Run locally

Requires Docker and DDEV. PHP and Node commands run inside DDEV; browser checks use Node and Google Chrome on the host.

```sh
ddev start
ddev composer install
ddev npm ci
cp -n headless/.env.example headless/.env
ddev exec --dir /var/www/html/headless npm ci
```

For a fresh database, copy `.env.example` to `.env` if needed, generate the app key, and run Craft's installer (`ddev artisan key:generate`, `ddev artisan craft:install`). Then:

```sh
ddev artisan craft:up
ddev artisan migrate
ddev artisan showcase:schema
ddev artisan storage:link
ddev artisan showcase:seed
ddev artisan showcase:graphql
ddev artisan showcase:preview-targets
ddev npm run build
ddev exec supervisorctl restart webextradaemons:headless
```

`showcase:graphql` configures the private read-only schema and writes its token to the ignored `headless/.env`; never put this token in a `VITE_` variable. The schema command is idempotent. Seeding fills missing content; `--fresh` deliberately replaces seeded content and is unnecessary for normal use. Image downloads are cached locally; credits are shown on `/credits`.

### Migrating an earlier local checkout

For a database seeded for the Kiln House edition, set `APP_NAME` and `SHOWCASE_NAME` in `.env` and `VITE_SHOWCASE_NAME` in `headless/.env` to `The Saggar Yard`. Apply `ddev artisan craft:project-config:apply`, then run `ddev artisan db:seed --class=ShowcaseBrandSeeder` to update existing content in place. Restart the headless daemon to read the new name.

When moving an existing DDEV checkout to the new project name, export the database first and import it into the renamed project. Update the hostnames in the existing ignored `.env` and `headless/.env` using their respective examples, preserving the application key and GraphQL token.

### Development servers

Open [the showcase](https://saggar-yard-craft-6.ddev.site). DDEV runs the headless development server and the built Inertia SSR worker automatically. The one-time headless restart above loads its newly generated API environment (and recovers a daemon started before dependencies existed). The first build supplies the SSR bundle; subsequent root builds restart that managed worker. Run `ddev npm run dev` for Twig/Blade/Inertia HMR; headless already has HMR. Remove a stale `public/hot` after an unclean Vite shutdown.

## What each approach demonstrates

| Renderer | Content and routing | Browser behavior | Runtime |
| --- | --- | --- | --- |
| Twig | Native Craft routing and element queries | Full page navigation, small progressive JavaScript | PHP |
| Blade | Laravel controllers, Craft elements, Blade components | Full page navigation, same progressive JavaScript | PHP |
| Inertia | Laravel routes, plain props, React views | Server HTML initially, client navigation afterwards | PHP plus Node SSR |
| Headless | Native Craft GraphQL, TanStack Start routes | React SSR and client navigation | PHP API plus independent Node server |

Twig is the parity reference. Inertia and headless share presentational React components; all renderers use the same Tailwind tokens, images, typography and listing definitions. Native framework routing and URL APIs handle navigation; portable Markdown uses relative internal links. Headless keeps API credentials in server-only functions. No HTML rewriting or custom PHP query parser is required. Runtime details: [Inertia](docs/inertia-runtime.md), [headless](docs/headless-renderer.md).

The main domain redirects to Twig. The committed [lab report](docs/phase6-metrics.json) records TTFB, HTML payload, LCP and CLS. These are local synthetic results for built home pages under the documented throttle, not universal framework rankings or field Core Web Vitals. [Quality methodology and limitations](docs/phase6-quality.md) explain the timings, payload accounting and accessibility coverage.

## Contact demo

`/contact` uses required native fields and email validation. **Try demo** shows a dismissible, politely announced message: nothing was sent or saved. It makes no submission request and has no backend endpoint, email service or database writes. JavaScript must attach before fields become usable. The existing email link is separate. This deliberately follows a local demo pattern rather than implementing real contact delivery.

## Live Preview

Open an entry in Craft's control panel and choose Twig, Blade, Inertia or Headless in Preview. All seven public sections have all four targets. Native Craft tokens and placeholders substitute saved draft content; full iframe refresh is used. Headless forwards preview credentials only to the configured GraphQL server. Ordinary public requests retain canonical content. This does not add a custom preview controller or require a plugin. See [preview details and the renamed-slug beta caveat](docs/headless-renderer.md#native-live-preview).

## Eloquent bridge

The small Collection Loan model demonstrates Craft's native `EloquentElement` bridge: a normal Laravel table/model receives a generated Craft control-panel list and editor, with model/element synchronization. Run `ddev artisan migrate` to apply its Laravel migration. See [the Eloquent demo](docs/eloquent-element.md). It is separate from the public contact demo; no visitor information is collected and no example loans are inserted automatically.

## Checks

```sh
ddev composer test
ddev npm run test:ui
ddev npm run typecheck
ddev exec --dir /var/www/html/headless npm test
ddev exec --dir /var/www/html/headless npm run typecheck
ddev exec --dir /var/www/html/headless npm run check:boundary
```

The PHP suite includes seeded live-renderer parity and temporary saved-draft preview tests. It cleans up preview fixtures. Run it with the four hosts available. Root/headless builds and GraphQL code generation are also checked; `ddev exec --dir /var/www/html/headless npm run codegen` refreshes generated schema types from the configured private API.

Host browser dependencies: `npm ci`. Set `CHROME_EXECUTABLE_PATH` for a non-default Chrome path, then `npm run test:browser`. The suite discovers all seeded public routes, compares every renderer against Twig at 1440px and 390px, checks loaded images/fonts and exercises navigation, menus, search and the local contact demo. The renderer bar is hidden without changing its space; only external map canvases are masked. See [browser test details](tests/browser/README.md). Reports and screenshots are ignored build artifacts.

For fair screenshot/performance checks, build headless (`ddev exec --dir /var/www/html/headless npm run build`), stop the development daemon (`ddev exec supervisorctl stop webextradaemons:headless`), and run `ddev exec --dir /var/www/html/headless env PORT=3000 npm start` in a separate terminal. Run browser checks and `npm run audit:quality` serially. Afterwards stop that temporary server and restore development with `ddev exec supervisorctl start webextradaemons:headless`. The audit refuses development assets in its default built mode. Run `npm run audit:lighthouse` separately for the three-run mobile Lighthouse comparison; keep that run serial too.

Automated axe and keyboard/reflow checks support the accessibility review; they do not establish WCAG conformance. Screen-reader and other human acceptance limits are recorded in the quality report.

## Project notes

[Showcase plan](docs/showcase-plan.md) records phase status. [CLAUDE.md](CLAUDE.md) contains project conventions and Craft beta API findings. The museum, its programme and its booking links are fictional.

The showcase runs on Railway Hobby. The [deployment guide](docs/railway-deployment.md) documents the production image, persistent storage, readiness, CDN rules and sleep/wake checks.

## Licence and media credits

The [ISC licence](LICENSE.md) covers the showcase code, including the Craft starter files with their original copyright notice. Third-party dependencies retain their own licences.

The photographs are credited individually on [the live credits page](https://twig.saggaryard.com/credits). The original film is by [Holger Ellgaard](https://commons.wikimedia.org/wiki/File:Kosta-Boda_vinglas%2C_2018.webm). The re-encoded film and its captioned and audio-described editions are distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
